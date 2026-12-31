using AutoMapper;
using CWB.Logging;
using CWB.Masters.Infrastructure;
using CWB.Masters.Repositories.ItemMaster;
using CWB.Masters.ViewModels.ItemMaster;
using CWB.Masters.Domain.ItemMaster;

using System;
using System.Collections.Generic;
using System.Linq;
using System.Threading.Tasks;

namespace CWB.Masters.Services.ItemMaster
{
    public class ItemMasterDataChangeLogService : IItemMasterDataChangeLogService
    {
        private readonly ILoggerManager _logger;
        private readonly IMapper _mapper;
        private readonly IUnitOfWork _unitOfWork;
        private readonly IItemMasterDataChangeLogRepository _itemmasterDataChangeLogRepository;


        public async Task<ItemMasterDataChangeLogVM> ItemMasterDataChangeLog(ItemMasterDataChangeLogVM itemMasterDataChangeLogVM)
        {
            var ItemMasterDataChangeLog = _mapper.Map<ItemMasterDataChangeLog>(itemMasterDataChangeLogVM);
            if (ItemMasterDataChangeLog.Id == 0)
            {
                await _itemmasterDataChangeLogRepository.AddAsync(ItemMasterDataChangeLog);
            }
            else
            {
                ItemMasterDataChangeLog = await _itemmasterDataChangeLogRepository.UpdateAsync(ItemMasterDataChangeLog.Id, ItemMasterDataChangeLog);
            }
            await _unitOfWork.CommitAsync();
            itemMasterDataChangeLogVM.ItemMasterDataChangeLogId = ItemMasterDataChangeLog.Id;
            return itemMasterDataChangeLogVM;


        }
    }
}
