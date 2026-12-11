using AutoMapper;
using CWB.Logging;
using System;
using System.Collections.Generic;
using System.Linq;
using System.Threading.Tasks;
using System.ComponentModel;
using CWB.BusinessAquisition.Repositories;
using CWB.BusinessAquisition.Infrastructure;
using CWB.BusinessAquisition.ViewModels;
using CWB.BusinessAquisition.Domain;

namespace CWB.BusinessAquisition.Services
{
    public class BAService : IBAService
    {
        enum OrdStatus
        {
            [Description("Not Planned")]
            NOTPlanned = 1,
            [Description("Planned")]
            Planned,
            [Description(" Matl Recd")]
            MatlRecd,
            [Description("WIP")]
            WIP,
            [Description("Complete")]
            Complete,
            [Description("On Hold")]
            OnHold,
            [Description("Deleted")]
            Deleted
        }

        public String GetStatus(int status)
        {
            if (status == (int)OrdStatus.NOTPlanned) return ""+OrdStatus.NOTPlanned;
            else if (status == (int)OrdStatus.Planned) return "" + OrdStatus.Planned;
            else if (status == (int)OrdStatus.MatlRecd) return "" + OrdStatus.MatlRecd;
            else if (status == (int)OrdStatus.WIP) return "" + OrdStatus.WIP;
            else if (status == (int)OrdStatus.Complete) return "" + OrdStatus.Complete;
            else if (status == (int)OrdStatus.OnHold) return "" + OrdStatus.OnHold;
            else  return "" + OrdStatus.Deleted;
        }


        private readonly ILoggerManager _logger;
        private readonly IMapper _mapper;
        private readonly IUnitOfWork _unitOfWork;
        private readonly IPOLogRepository _pOLogRepository;
        private readonly ICustomerOrderRepository _customerOrderRepository;
        private readonly ISalesOrderRepository _salesOrderRepository;
        private readonly ISOAggregateRepository _sOAggregateRepository;
        private readonly IDeliveryScheduleRepository _deliveryScheduleRepository;
        private readonly IBAStatusRepository _baStatusRepository;
        private readonly ISO_Alloc_ListRepository _SO_AllocationRepository;
        private readonly ICust_Disp_ListRepository _Cust_Disp_ListRepository;
        private readonly IInvoice_Disp_ListRepository _IInvoice_Disp_ListRepository;
        public BAService(ILoggerManager logger, IMapper mapper, IUnitOfWork unitOfWork
            ,IPOLogRepository pOLogRepository
            ,ICustomerOrderRepository customerOderRepository
            ,ISalesOrderRepository salesOrderRepository
            ,ISOAggregateRepository sOAggregateRepository
            ,IBAStatusRepository bAStatusRepository
            , IDeliveryScheduleRepository deliveryScheduleRepository
            , ISO_Alloc_ListRepository SO_AllocationRepository, ICust_Disp_ListRepository Cust_Disp_ListRepository
            ,IInvoice_Disp_ListRepository IInvoice_Disp_ListRepository)
        {
            _logger = logger;
            _mapper = mapper;
            _unitOfWork = unitOfWork;
            _pOLogRepository = pOLogRepository;
            _customerOrderRepository = customerOderRepository;
            _salesOrderRepository = salesOrderRepository;
            _sOAggregateRepository = sOAggregateRepository;
            _baStatusRepository = bAStatusRepository;
            _deliveryScheduleRepository = deliveryScheduleRepository;
            _SO_AllocationRepository = SO_AllocationRepository;
            _Cust_Disp_ListRepository = Cust_Disp_ListRepository;
            _IInvoice_Disp_ListRepository = IInvoice_Disp_ListRepository;
        }

        public async Task<CustomerOrderVM> CustomerOrder(CustomerOrderVM customerOrderVM)
        {
            try
            {

                var customerOrder = _mapper.Map<CustomerOrder>(customerOrderVM);
                if (customerOrder.Id == 0)
                {
                    customerOrder.Plan = 0;
                    customerOrder.Matl = 0;
                    customerOrder.Hold = false;
                    customerOrder.Done = false;
                    customerOrder.Status = (int)OrdStatus.NOTPlanned;
                    customerOrder.LineNo = "";
                    if (customerOrder.DirectEntryDetails == null)
                    {
                        customerOrder.DirectEntryDetails = " ";
                    }
                    if (customerOrder.PONumber == null)
                    {
                        customerOrder.PONumber = " ";
                    }

                    await _customerOrderRepository.AddAsync(customerOrder);
                    await _unitOfWork.CommitAsync();
                    customerOrderVM.CustomerOrderId = customerOrder.Id;
                    await POLog(LogPOEntry(customerOrder));
                }
                else
                {
                    customerOrder = await _customerOrderRepository.SingleOrDefaultAsync(x => x.Id == customerOrder.Id);
                    if (customerOrder == null) { return customerOrderVM; }

                    customerOrder.PONumber = customerOrderVM.PONumber;
                    customerOrder.PODate = customerOrderVM.PODate;
                    customerOrder.DirectEntryDetails = customerOrderVM.DirectEntryDetails;
                    customerOrder.POAddress = customerOrderVM.POAddress;
                    customerOrder.POPIN = customerOrderVM.POPIN;
                    customerOrder.POCity = customerOrderVM.POCity;
                    customerOrder.POCountry = customerOrderVM.POCountry;
                    customerOrder.Comment = customerOrderVM.Comment;
                    customerOrder.OrderType = customerOrderVM.OrderType;
                    if (customerOrder.DirectEntryDetails == null)
                    {
                        customerOrder.DirectEntryDetails = " ";
                    }
                    if (customerOrder.PONumber == null)
                    {
                        customerOrder.PONumber = " ";
                    }
                    customerOrder = await _customerOrderRepository.UpdateAsync(customerOrder.Id, customerOrder);
                    await _unitOfWork.CommitAsync();
                    customerOrderVM.CustomerOrderId = customerOrder.Id;
                    await POLog(LogPOEdit(customerOrder));
                }
                return customerOrderVM;
            }
            catch (Exception ex)
            {

                return customerOrderVM;
            }
        }

        public async Task<bool> AddSalesOrders(long tenantId,long customerOrderId)
        {
            try
            {
                var salesOrders = GetSalesOrders(tenantId, customerOrderId).Result.ToList();
                var deliverySchedules = _deliveryScheduleRepository.GetRangeAsync(m => m.TenantId == tenantId && m.CustomerOrderId == customerOrderId);
                foreach (var delSchedule in deliverySchedules)
                {
                    bool alreadyAdded = false;
                    foreach(SalesOrderVM ord in salesOrders)
                    {
                        //if(ord.ScheduleId == delSchedule.Id)
                        {
                            alreadyAdded = true;
                            break;
                        }
                    }
                    if(alreadyAdded)
                    {
                        continue;
                    }
                    var salesOrder = _mapper.Map<SalesOrder>(delSchedule);
                    salesOrder.CustomerOrderId = customerOrderId;
                    //salesOrder.ScheduleId = delSchedule.Id;
                    salesOrder.Done = false;
                    salesOrder.Hold = false;
                    salesOrder.Plan = 0;
                    salesOrder.Matl = 0;
                    salesOrder.Status = (int)OrdStatus.NOTPlanned;//Scheduled
                    salesOrder.WorkOrderNo = "";
                    salesOrder.WorkOrderId = 0;
                    salesOrder.SODate = DateTime.Now;
                    salesOrder.SONumber = "SO_" + salesOrder.SODate.Value.ToString("yyyyMMddHHmmss");


                    await _salesOrderRepository.AddAsync(salesOrder);
                    //await POLog(LogSOEntry(salesOrder));
                }
                await _unitOfWork.CommitAsync();
                
                return true;
            }catch(Exception ex)
            {
                return false;
            }
        }

        public async Task<DeliveryScheduleVM> DeliverySchedule(DeliveryScheduleVM deliveryScheduleVM)
        {
            var salesOrder = _mapper.Map<SalesOrder>(deliveryScheduleVM);
            if (salesOrder.Id == 0)
            {
                salesOrder.Done = false;
                salesOrder.Hold = false;
                salesOrder.Plan = 0;
                salesOrder.Matl = 0;
                salesOrder.Status = (int)OrdStatus.NOTPlanned;//Scheduled
                salesOrder.WorkOrderNo = "";
                salesOrder.WorkOrderId = 0;
                salesOrder.ActQuantity = 0;
                salesOrder.SODate = DateTime.Now;
                salesOrder.SONumber = "SO_"+salesOrder.SODate.Value.ToString("yyyyMMddHHmmss");
                try
                {
                    await _salesOrderRepository.AddAsync(salesOrder);
                    await POLog(LogSOEntry(salesOrder));
                }
                catch(Exception ex)
                {
                    Exception exa = ex.InnerException;
                    string msg = ex.Message;
                }
            }
            else
            {
                salesOrder = null;
                salesOrder = await _salesOrderRepository.SingleOrDefaultAsync(m=>m.Id == deliveryScheduleVM.ScheduleId);
                if (salesOrder != null)
                {
                    salesOrder.RequiredByDate = deliveryScheduleVM.RequiredByDate;
                    salesOrder.RequiredQuantity = deliveryScheduleVM.RequiredQuantity;
                    salesOrder.Comment = deliveryScheduleVM.Comment;
                    salesOrder = await _salesOrderRepository.UpdateAsync(salesOrder.Id, salesOrder);
                    await POLog(LogSOEdit(salesOrder));
                }
                //await _deliveryScheduleRepository.UpdateAsync(delSchedule.Id, delSchedule);
            }
            try
            {
                await _unitOfWork.CommitAsync();
            }
            catch (Exception ex)
            {
                Exception exa = ex.InnerException;
                string msg = ex.Message;
            }
            deliveryScheduleVM.ScheduleId = salesOrder.Id;
            return deliveryScheduleVM;
        }

        public async Task<IEnumerable<CustomerOrderVM>> GetCustomerOrders(long tenantId)
        {
            var custOrders = _customerOrderRepository.GetRangeAsync(d => d.TenantId == tenantId);
           /* var salesOrders = _salesOrderRepository.GetRangeAsync(d => d.TenantId == tenantId);

            foreach (var customerOrder in custOrders)
            {
                foreach (var sos in salesOrders)
                {
                   if(customerOrder.Id == sos.CustomerOrderId)
                    {
                        customerOrder.Plan += sos.RequiredQuantity;
                    }
                }
            }*/
            return _mapper.Map<IEnumerable<CustomerOrderVM>>(custOrders);
        }
        public async Task<IEnumerable<SOAggregateVM>> GetSOAggregates(long tenantId)
        {
            var agregates = _sOAggregateRepository.GetRangeAsync(d => d.TenantId == tenantId);
            return _mapper.Map<IEnumerable<SOAggregateVM>>(agregates);
        }

        public async Task<IEnumerable<POLogVM>> GetPOLogs(long tenantId,long customerOrderId)
        {
            var poLogs = _pOLogRepository.GetAllAsync().Result.ToList(); //d => d.TenantId == tenantId && d.CustomerOrderId == customerOrderId);
            var salesOrders = _salesOrderRepository.GetRangeAsync(d => d.TenantId == tenantId && d.CustomerOrderId == customerOrderId);
            List<POLog> pvLogList = new List<POLog>();
            foreach(POLog polog in poLogs)
            {
                if (polog.CustomerOrderId != customerOrderId)
                    continue;
                pvLogList.Add(polog);
            }
            pvLogList.Reverse();
            return _mapper.Map<IEnumerable<POLogVM>>(pvLogList);
        }

        public async Task<IEnumerable<SalesOrderVM>> GetSalesOrders(long tenantId,long customerOrderId)
        {
            var salesOrders = _salesOrderRepository.GetRangeAsync(d => d.TenantId == tenantId && d.CustomerOrderId == customerOrderId);
            return _mapper.Map<IEnumerable<SalesOrderVM>>(salesOrders);
        }

        public async Task<SalesOrderVM> GetSingleSalesOrder(long tenantId, long salesOrderId)
        {
            var salesOrders =await _salesOrderRepository.SingleOrDefaultAsync(d => d.Id == salesOrderId);
            if (salesOrders != null)
            {
            return _mapper.Map<SalesOrderVM>(salesOrders);
            }
            return new SalesOrderVM { SalesOrderId = -1 };
        }
        public async Task<IEnumerable<SalesOrderVM>> AllSalesOrders(long tenantId)
        {
            var salesOrders = _salesOrderRepository.GetRangeAsync(d => d.TenantId == tenantId);
            return _mapper.Map<IEnumerable<SalesOrderVM>>(salesOrders);
        }
        public async Task<List<SalesOrderVM>> GetAllSalesOrders(long tenantId)
        {
            var salesOrders = _salesOrderRepository.GetRangeAsync(d => d.TenantId == tenantId);
            return _mapper.Map<List<SalesOrderVM>>(salesOrders);
        }

        public async Task<IEnumerable<DeliveryScheduleVM>> GetSchedules(long tenantId,long customerOrderId)
        {
            try
            {
                // var delSchedules = _deliveryScheduleRepository.GetRangeAsync(d => d.TenantId == tenantId && d.CustomerOrderId == customerOrderId);
                var delSchedules = _salesOrderRepository.GetRangeAsync(d => d.TenantId == tenantId && d.CustomerOrderId == customerOrderId);
                return _mapper.Map<IEnumerable<DeliveryScheduleVM>>(delSchedules);
            }catch(Exception ex)
            {
                Exception exa = ex.InnerException;
                string msg = ex.Message;
            }
            return new List<DeliveryScheduleVM>();
        }
        public async Task<IEnumerable<SO_Alloc_ListVM>> GetSoAllocationListbypartid(long tenantId, long Partid)
        {
            try
            {
                // var delSchedules = _deliveryScheduleRepository.GetRangeAsync(d => d.TenantId == tenantId && d.CustomerOrderId == customerOrderId);
                var soalloclist = _SO_AllocationRepository.GetRangeAsync(d => d.TenantId == tenantId && d.PartId == Partid);
                return _mapper.Map<IEnumerable<SO_Alloc_ListVM>>(soalloclist);
            }
            catch (Exception ex)
            {
                Exception exa = ex.InnerException;
                string msg = ex.Message;
            }
            return new List<SO_Alloc_ListVM>();
        }
        public async Task<IEnumerable<SO_Alloc_ListVM>> GetAllSoAllocation (long tenantId )
        {
            try
            {
                 
                var soalloclist = _SO_AllocationRepository.GetRangeAsync(d => d.TenantId == tenantId  );
                return _mapper.Map<IEnumerable<SO_Alloc_ListVM>>(soalloclist);
            }
            catch (Exception ex)
            {
                Exception exa = ex.InnerException;
                string msg = ex.Message;
            }
            return new List<SO_Alloc_ListVM>();
        }

        public async Task<SO_Alloc_ListVM> PostSOAllocation(SO_Alloc_ListVM soallocationVM)
        {
            try
            {
                var soallocation = _mapper.Map<SO_Alloc_List>(soallocationVM);
                if(soallocation.Id==0)
                {
                    soallocation.Allocation_Date = DateTime.Now;
                    soallocation.Final_Dispatch_Qnty = 0;
                    soallocation.Dispatch_Complete = 'N';
                    await _SO_AllocationRepository.AddAsync(soallocation);
                    await _unitOfWork.CommitAsync();
                    soallocationVM.SO_Alloc_List_Id = soallocation.Id;
                }
               
                else
                {
                    //update logic remaining
                    var existingAllocation =  await _SO_AllocationRepository.SingleOrDefaultAsync( x => x.Id == soallocation.Id);

                    if (existingAllocation == null)
                    {
                        return soallocationVM;
                    }

                    // Copy updated values from VM/entity to existing DB entity
                    
                    existingAllocation.Allocated_Qnty = soallocation.Allocated_Qnty;
                    existingAllocation.Final_Dispatch_Qnty = soallocation.Final_Dispatch_Qnty;
                    existingAllocation.Dispatch_Complete = soallocation.Dispatch_Complete;
                    existingAllocation.Full_Qnty_Dispatched = soallocation.Full_Qnty_Dispatched;
                    existingAllocation.Ready_for_Dispatch = soallocation.Ready_for_Dispatch;
                   

                    await _SO_AllocationRepository.UpdateAsync(
                        existingAllocation.Id,
                        existingAllocation);

                    await _unitOfWork.CommitAsync();
                    soallocationVM.SO_Alloc_List_Id = soallocation.Id;
                  
                }
                return soallocationVM;
            }
            catch (Exception ex)
            {

                return soallocationVM;
            }
        }
        public string HelloWorld()
        {
            return "Hello World";
        }

        public Task<OrderStatusVM> OrderStatus(OrderStatusVM customerOrderStatusVM)
        {
            throw new NotImplementedException();
        }

        public async Task<POLogVM> SOLog(POLogVM poLogVm)
        {
            try
            {
                var poLog = _mapper.Map<POLog>(poLogVm);
                if (poLog.Id == 0)
                {
                    var salesOrder = await _salesOrderRepository.SingleOrDefaultAsync(m => m.Id == poLog.SalesOrderId);
                    if (salesOrder != null)
                    {
                        poLog.SalesOrderId = salesOrder.Id;
                        if (poLog.Event.Equals("Delete"))
                        {
                            if (RemoveSalesOrder(poLog.TenantId,salesOrder.Id).Result)
                            {
                                poLog.OldValue = GetStatus(salesOrder.Status);
                                poLog.NewValue = GetStatus((int)OrdStatus.Deleted);
                            }
                        }
                        if (poLog.Event.Equals("HoldResume"))
                        {
                            poLog.OldValue = GetStatus(salesOrder.Status);
                            if (salesOrder.Hold)
                            {
                                salesOrder.Status = (int)OrdStatus.NOTPlanned;
                                poLog.NewValue = GetStatus((int)OrdStatus.NOTPlanned);
                            }
                            else
                            {
                                salesOrder.Status = (int)OrdStatus.OnHold;
                                poLog.NewValue = GetStatus(salesOrder.Status);
                            }
                            salesOrder.Hold = !salesOrder.Hold;

                            await _salesOrderRepository.UpdateAsync(salesOrder.Id, salesOrder);
                        }
                        poLog.PartId = salesOrder.PartId;
                        await _pOLogRepository.AddAsync(poLog);
                    }

                }
                else
                {
                    poLog = await _pOLogRepository.UpdateAsync(poLog.Id, poLog);
                }
                await _unitOfWork.CommitAsync();
                poLogVm.CustomerOrderId = poLog.Id;

            }
            catch (Exception ex)
            {
                Exception exa = ex.InnerException;
                string message = exa.Message;
            }
            return poLogVm;
        }


        private void CascadeDownPoLog(long tenantId, long customerOrderId)
        {
            var salesOrders = GetSalesOrders(tenantId, customerOrderId).Result.ToList();
            foreach(SalesOrderVM som in salesOrders)
            {

            }
        }
        

        public async Task<POLogVM> POLog(POLogVM poLogVm)
        {
            try {

                var poLog = _mapper.Map<POLog>(poLogVm);
                poLog.User = "-";
                if (poLog.Id == 0)
                {
                   // if(poLog.SalesOrderId>0)
                    {
                     //   return await SOLog(poLogVm);
                    }
                    //else
                    { 
                        var customerOrder = await _customerOrderRepository.SingleOrDefaultAsync(m => m.Id == poLog.CustomerOrderId);
                        if (customerOrder != null)
                        {
                            if (poLog.Event.Equals("Delete"))
                            {
                                _customerOrderRepository.Remove(customerOrder);
                                poLog.OldValue = GetStatus(customerOrder.Status);
                                poLog.NewValue = GetStatus((int)OrdStatus.Deleted);

                            }
                            if (poLog.Event.Equals("HoldResume"))
                            {
                                poLog.OldValue = GetStatus(customerOrder.Status);
                                if (customerOrder.Hold)
                                {
                                    customerOrder.Status = (int)OrdStatus.NOTPlanned;
                                    poLog.NewValue = GetStatus((int)OrdStatus.NOTPlanned);
                                }
                                else
                                {
                                    customerOrder.Status = (int)OrdStatus.OnHold;
                                    poLog.NewValue = GetStatus(customerOrder.Status);
                                }
                                customerOrder.Hold = !customerOrder.Hold;

                                await _customerOrderRepository.UpdateAsync(customerOrder.Id, customerOrder);
                            }
                            await _pOLogRepository.AddAsync(poLog);
                        }
                    }

                }
                else
                {
                    poLog = await _pOLogRepository.UpdateAsync(poLog.Id, poLog);
                }
                await _unitOfWork.CommitAsync();
                poLogVm.POLogId = poLog.Id;

            } catch(Exception ex)
            {
                Exception exa =ex.InnerException;
                string message = exa.Message;
            }
            
            return poLogVm;
        }

        public async Task<bool> RemoveCustomerOder(long tenantId, long customerOrderId)
        {
            var salesOrders = _salesOrderRepository.GetRangeAsync(m => m.CustomerOrderId == customerOrderId);
            var customerOrder = await _customerOrderRepository.SingleOrDefaultAsync(m=>m.Id == customerOrderId);
            foreach(var salesOrder in salesOrders)
            {
                await RemoveSalesOrder(tenantId, salesOrder.Id);
            }

            if(customerOrder != null)
            {
                _customerOrderRepository.Remove(customerOrder);
                await _unitOfWork.CommitAsync();
                await POLog(LogPODelete(customerOrder));
                return true;
            }

            return false;
        }

        private POLogVM LogPOEdit(CustomerOrder order)
        {
            POLogVM poLog = new POLogVM();
            poLog.CustomerOrderId = order.Id;
            poLog.OldValue = GetStatus(order.Status);
            poLog.NewValue = GetStatus((int)OrdStatus.NOTPlanned);
            poLog.Event = "POEdit";
            poLog.User = "-";
            poLog.Comment = order.CustomerName + "/" + order.Comment + "/" + order.OrderType + "/" + order.DirectEntryDetails + "/" + order.PONumber+"/"+order.PODate;
            return poLog;
        }
        private POLogVM LogPOEntry(CustomerOrder order)
        {
            POLogVM poLog = new POLogVM();
            poLog.CustomerOrderId = order.Id;
            poLog.OldValue = GetStatus(order.Status);
            poLog.NewValue = GetStatus((int)OrdStatus.NOTPlanned);
            poLog.Event = "POEntry";
            poLog.User = "-";
            poLog.Comment = order.CustomerName + "/" + order.Comment + "/" + order.OrderType + "/" + order.DirectEntryDetails + "/" + order.PONumber + "/" + order.PODate;
            return poLog;
        }

        private POLogVM LogSOEntry(SalesOrder order)
        {
            POLogVM poLog = new POLogVM();
            poLog.CustomerOrderId = order.CustomerOrderId;
            poLog.SalesOrderId = order.Id;
            poLog.PartId = order.PartId;
            poLog.OldValue = GetStatus(order.Status);
            poLog.NewValue = GetStatus((int)OrdStatus.NOTPlanned);
            poLog.Event = "POEntry/SalesOrder";
            poLog.User = "-";
            poLog.Comment = order.SONumber + "/" + order.Comment + "/" + order.RequiredQuantity + "/" + order.RequiredByDate + "/" + order.SODate;
            return poLog;
        }
        private POLogVM LogSOEdit(SalesOrder order)
        {
            POLogVM poLog = new POLogVM();
            poLog.CustomerOrderId = order.CustomerOrderId;
            poLog.SalesOrderId = order.Id;
            poLog.PartId = order.PartId;
            poLog.OldValue = GetStatus(order.Status);
            poLog.NewValue = GetStatus((int)OrdStatus.NOTPlanned);
            poLog.Event = "POEdit/SalesOrder";
            poLog.User = "-";
            poLog.Comment = order.SONumber + "/" + order.Comment + "/" + order.RequiredQuantity + "/" + order.RequiredByDate + "/" + order.SODate;
            return poLog;
        }

        private POLogVM LogSODelete(SalesOrder order)
        {
            POLogVM poLog = new POLogVM();
            poLog.CustomerOrderId = order.CustomerOrderId;
            poLog.SalesOrderId = order.Id;
            poLog.PartId = order.PartId;
            poLog.OldValue = GetStatus(order.Status);
            poLog.NewValue = GetStatus((int)OrdStatus.Deleted);
            poLog.Event = "Deleted/SO";
            poLog.User = "Admin";
            poLog.Comment = order.SONumber + "/" + order.Comment + "/" + order.RequiredQuantity + "/" + order.RequiredByDate + "/" + order.SODate;
            return poLog;
        }
        private POLogVM LogPODelete(CustomerOrder order)
        {
            POLogVM poLog = new POLogVM();
            poLog.CustomerOrderId = order.Id;
            poLog.OldValue = GetStatus(order.Status);
            poLog.NewValue = GetStatus((int)OrdStatus.Deleted);
            poLog.Event = "Deleted";
            poLog.User = "-";
            poLog.Comment = order.CustomerName + "/" + order.Comment + "/" + order.OrderType + "/" + order.DirectEntryDetails + "/" + order.PONumber + "/" + order.PODate;
            return poLog;
        }

        public async Task<bool> RemoveDeliverySchedule(long tenantId, long scheduleId)
        {
            var delSchedule = await _deliveryScheduleRepository.SingleOrDefaultAsync(m => m.Id == scheduleId);
            var salesOrder = await _salesOrderRepository.SingleOrDefaultAsync(m => m.Id == scheduleId);
            if(salesOrder != null)
            {
                try
                {
                    _salesOrderRepository.Remove(salesOrder);
                    await _unitOfWork.CommitAsync();
                    /*if (delSchedule != null)
                    {
                        _deliveryScheduleRepository.Remove(delSchedule);
                        await _unitOfWork.CommitAsync();
                        return true;
                    }*/
                }
                catch (Exception ex)
                {
                    Exception exa = ex.InnerException;
                    string message = exa.Message;
                }

            }
            return false;
        }

        public async Task<bool> RemoveOrderStatus(long tenantId, object orderStatusId)
        {
            throw new NotImplementedException();
        }

        public async Task<bool> RemoveSalesOrder(long tenantId, long salesOrderId)
        {
            var salesOrder = await _salesOrderRepository.SingleOrDefaultAsync(m => m.Id == salesOrderId);

            if (salesOrder != null)
            {
                _salesOrderRepository.Remove(salesOrder);
                await _unitOfWork.CommitAsync();
                await POLog(LogSODelete(salesOrder));
                return true;
              /*  var delSchedule = await _deliveryScheduleRepository.SingleOrDefaultAsync(m => m.Id ==salesOrder.ScheduleId);
                if (delSchedule != null)
                {
                    _deliveryScheduleRepository.Remove(delSchedule);
                    await _unitOfWork.CommitAsync();
                    return true;
                }*/
            }
            return false;
        }

        public async Task<SalesOrderVM> SalesOrder(SalesOrderVM salesOrderVm)
        {
            var salesOrder = _mapper.Map<SalesOrder>(salesOrderVm);
            if (salesOrder.Id == 0)
            {
                salesOrder.Done = false;
                salesOrder.Hold = false;
                salesOrder.Plan = 0;
                salesOrder.Matl = 0;
                salesOrder.Status = (int)OrdStatus.NOTPlanned;//Scheduled
                salesOrder.WorkOrderNo = "";
                salesOrder.WorkOrderId = 0;
                salesOrder.ActQuantity = 0;
                salesOrder.SODate = DateTime.UtcNow.AddHours(5).AddMinutes(30);
                salesOrder.SONumber = "SO_" + salesOrder.SODate.Value.ToString("yyyyMMddHHmmss");
                await _salesOrderRepository.AddAsync(salesOrder);
            }
            else
            {
                var so = await _salesOrderRepository.SingleOrDefaultAsync(x => x.Id == salesOrder.Id);
                if (so == null)
                {
                    return salesOrderVm;
                }
                so.WorkOrderId = salesOrder.WorkOrderId;
                so.WorkOrderNo = salesOrder.WorkOrderNo;
                so.BalanceSOQty = salesOrder.BalanceSOQty;
                so.SuggestedDispQnty = salesOrder.SuggestedDispQnty;
                so.FinalDispQnty = salesOrder.FinalDispQnty;
                so.Status = salesOrder.Status;
                so.ActQuantity = salesOrder.ActQuantity;
                so.ActCompletedDate = DateTime.UtcNow.AddHours(5).AddMinutes(30); 
                salesOrder = await _salesOrderRepository.UpdateAsync(salesOrder.Id, so);
            }
            try
            {
            await _unitOfWork.CommitAsync();
            }
            catch (Exception ex)
            {

            }
            salesOrderVm.CustomerOrderId = salesOrder.Id;
            return salesOrderVm;
        }

        public async Task<SOAggregateVM> SOAggregate(SOAggregateVM aggregateVM)
        {
            var aggregate = _mapper.Map<SOAggregate>(aggregateVM);
            if (aggregate.Id == 0)
            {
                await _sOAggregateRepository.AddAsync(aggregate);
            }
            else
            {
                aggregate = await _sOAggregateRepository.UpdateAsync(aggregate.Id, aggregate);
            }
            await _unitOfWork.CommitAsync();
            aggregateVM.SOAggregateId = aggregate.Id;
            return aggregateVM;
        }

        public async Task<SOAggregateVM> GetSOAggregate(long tenantId, long customerOrderId)
        {
            var aggregate = _sOAggregateRepository.GetRangeAsync(m=>m.TenantId == tenantId && m.CustomerOrderId == customerOrderId).OrderBy(m=>m.CreationDate).LastOrDefault();

            if(aggregate == null)
            {
                return new SOAggregateVM { SOAggregateId=-1,CustomerOrderId=customerOrderId,Comment=""};
            }
            return  _mapper.Map<SOAggregateVM>(aggregate);
        }

        public bool CheckPartNo(long partId)
        {
            var manufPs = _salesOrderRepository.GetRangeAsync(c => c.PartId == partId);
            if (!manufPs.Any())
            {
                return false;
            }
            return true;
        }

        public async Task<BAStatusVM> GetBAStatus(long Id)
        {
            var bastatus = await _baStatusRepository.SingleOrDefaultAsync(d => d.Id == Id);
            if (bastatus != null)
            {
                return _mapper.Map<BAStatusVM>(bastatus);
            }
            return new BAStatusVM { StatusId = -1 };
        }
        public async Task<IEnumerable<BAStatusVM>> GetBAAllStatus()
        {
            var bastatus = await _baStatusRepository.GetAllAsync();
            return _mapper.Map<IEnumerable<BAStatusVM>>(bastatus);
            //if (bastatus != null)
            //{
            //    
            //}
            //return new BAStatusVM { StatusId = -1 };
        }
        public async Task<IEnumerable<Cust_Disp_ListVM>> GetAllCustDispList(long tenantId)
        {
            try
            {
                var custDispList =  _Cust_Disp_ListRepository.GetRangeAsync(x => x.TenantId == tenantId);
                return _mapper.Map<IEnumerable<Cust_Disp_ListVM>>(custDispList);
            }
            catch (Exception ex)
            {
                string msg = ex.Message;

                return new List<Cust_Disp_ListVM>();
            }
        }
        public async Task<Cust_Disp_ListVM> PostCustDispList(  Cust_Disp_ListVM custDispListVM)
        {
            try
            {
                var custDispList = _mapper.Map<Cust_Disp_List>(custDispListVM);

                // INSERT
                if (custDispList.Id == 0)
                {
                    
                    await _Cust_Disp_ListRepository.AddAsync(custDispList);
                     await _unitOfWork.CommitAsync();

                    custDispListVM.Cust_Disp_List_ID = custDispList.Id;
                }
                else
                {
                    // UPDATE
                    var existingCustDispList =
                        await _Cust_Disp_ListRepository.SingleOrDefaultAsync(
                            x => x.Id == custDispList.Id);

                    if (existingCustDispList == null)
                    {
                        return custDispListVM;
                    }

                    // Copy fields that are allowed to be updated.
                    // Replace/add properties according to your actual table.
                    existingCustDispList.Dispatch_Complete =       custDispList.Dispatch_Complete;
                    existingCustDispList.Invoice_Details_Entered =      custDispList.Invoice_Details_Entered;
                    existingCustDispList.Data_Confirmed =      custDispList.Data_Confirmed;

                    await _Cust_Disp_ListRepository.UpdateAsync( existingCustDispList.Id,existingCustDispList);

                    await _unitOfWork.CommitAsync();

                    custDispListVM.Cust_Disp_List_ID =  existingCustDispList.Id;
                }

                return custDispListVM;
            }
            catch (Exception ex)
            {
                string msg = ex.Message;

                return custDispListVM;
            }
        }


        public async Task<IEnumerable<Cust_Disp_ListVM>> PostCustDispListMultiple( List<Cust_Disp_ListVM> custDispListVMs)
        {
            try
            {
                var result = new List<Cust_Disp_ListVM>();

                foreach (var item in custDispListVMs)
                {
                    var custDispList = _mapper.Map<Cust_Disp_List>(item);

                    // INSERT
                    if (custDispList.Id == 0)
                    {
                      

                        await _Cust_Disp_ListRepository.AddAsync(custDispList);

                        result.Add(item);
                    }
                    else
                    {
                        // UPDATE
                        var existingCustDispList =
                            await _Cust_Disp_ListRepository.SingleOrDefaultAsync(
                                x => x.Id == custDispList.Id);

                        if (existingCustDispList == null)
                        {
                            continue;
                        }

                        existingCustDispList.Dispatch_Complete = custDispList.Dispatch_Complete;
                        existingCustDispList.Invoice_Details_Entered = custDispList.Invoice_Details_Entered;
                        existingCustDispList.Data_Confirmed = custDispList.Data_Confirmed;

                        await _Cust_Disp_ListRepository.UpdateAsync(existingCustDispList.Id, existingCustDispList);

                        result.Add(item);
                    }
                }

                await _unitOfWork.CommitAsync();

                return result;
            }
            catch (Exception ex)
            {
                string msg = ex.Message;

                return new List<Cust_Disp_ListVM>();
            }
        }
        public async Task<bool> RemoveCustDispList(long tenantId, long custDispListId)
        {
            var custDispList =
                await _Cust_Disp_ListRepository.SingleOrDefaultAsync(
                    x => x.Id == custDispListId
                         && x.TenantId == tenantId);

            if (custDispList != null)
            {
                _Cust_Disp_ListRepository.Remove(custDispList);

                await _unitOfWork.CommitAsync();

                return true;
            }

            return false;
        }

        public async Task<IEnumerable<Invoice_Disp_ListVM>> GetAllInvoiceDispatchList(long tenantId)
        {
            try
            {
                var custDispList = _IInvoice_Disp_ListRepository.GetRangeAsync(x => x.TenantId == tenantId);
                return _mapper.Map<IEnumerable<Invoice_Disp_ListVM>>(custDispList);
            }
            catch (Exception ex)
            {
                string msg = ex.Message;

                return new List<Invoice_Disp_ListVM>();
            }
        }
        public async Task<Invoice_Disp_ListVM> PostInvoiceDispList(Invoice_Disp_ListVM custDispListVM)
        {
            try
            {
                var custDispList = _mapper.Map<Invoice_Disp_List>(custDispListVM);

                // INSERT
                if (custDispList.Id == 0)
                {

                    await _IInvoice_Disp_ListRepository.AddAsync(custDispList);
                    await _unitOfWork.CommitAsync();

                    custDispListVM.Invoice_Disp_List_Id = custDispList.Id;
                }
                else
                {
                    // UPDATE
                    var existingCustDispList =
                        await _IInvoice_Disp_ListRepository.SingleOrDefaultAsync(
                            x => x.Id == custDispList.Id);

                    if (existingCustDispList == null)
                    {
                        return custDispListVM;
                    }

                    // Copy fields that are allowed to be updated.
                    // Replace/add properties according to your actual table.
                    existingCustDispList.Dispatch_Detail_Id = custDispList.Dispatch_Detail_Id;
                    existingCustDispList.Cust_Disp_List_Id = custDispList.Cust_Disp_List_Id;
                    

                    await _IInvoice_Disp_ListRepository.UpdateAsync(existingCustDispList.Id, existingCustDispList);

                    await _unitOfWork.CommitAsync();

                    custDispListVM.Invoice_Disp_List_Id = existingCustDispList.Id;
                }

                return custDispListVM;
            }
            catch (Exception ex)
            {
                string msg = ex.Message;

                return custDispListVM;
            }
        }
        public async Task<bool> RemoveInvoiceDispList(long tenantId, long custDispListId)
        {
            var custDispList =
                await _IInvoice_Disp_ListRepository.SingleOrDefaultAsync(
                    x => x.Id == custDispListId
                         && x.TenantId == tenantId);

            if (custDispList != null)
            {
                _IInvoice_Disp_ListRepository.Remove(custDispList);

                await _unitOfWork.CommitAsync();

                return true;
            }

            return false;
        }
        public async Task<bool> RemoveSOallocation(long tenantId, long soallocid)
        {
            var custDispList =
                await _SO_AllocationRepository.SingleOrDefaultAsync(
                    x => x.Id == soallocid
                         && x.TenantId == tenantId);

            if (custDispList != null)
            {
                _SO_AllocationRepository.Remove(custDispList);

                await _unitOfWork.CommitAsync();

                return true;
            }

            return false;
        }





    }
}
