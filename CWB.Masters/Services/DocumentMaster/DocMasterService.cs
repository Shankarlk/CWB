using AutoMapper;
using CWB.Logging;
using CWB.Masters.Infrastructure;
using CWB.Masters.Repositories.DocumentMaster;
using CWB.Masters.ViewModels.DocumentMaster;
using CWB.Masters.Domain.DocumentMaster;

using System;
using System.Collections.Generic;
using System.Linq;
using System.Threading.Tasks;

namespace CWB.Masters.Services.DocumentMaster
{
    public class DocMasterService : IDocMasterService
    {
        private readonly ILoggerManager _logger;
        private readonly IMapper _mapper;
        private readonly IUnitOfWork _unitOfWork;
        //private  IDocMasterRepository _docmasterrepository;
        private readonly IDocMasterRepository _docMasterRepository;

        public DocMasterService(ILoggerManager logger,IMapper mapper,IUnitOfWork unitOfWork,IDocMasterRepository docMasterRepository)
        {
            _logger = logger;
            _mapper = mapper;
            _unitOfWork = unitOfWork;
            _docMasterRepository = docMasterRepository;
        }

        public async Task<DocMasterVM> DocMaster(DocMasterVM docMasterVM)
        {
            var DocMaster = _mapper.Map<DocMaster>(docMasterVM);
            if (DocMaster.Id == 0)
            {
                await _docMasterRepository.AddAsync(DocMaster);
            }
            else
            {
                DocMaster = await _docMasterRepository.UpdateAsync(DocMaster.Id, DocMaster);
            }
            await _unitOfWork.CommitAsync();
            docMasterVM.DocMasterId = DocMaster.Id;
            return docMasterVM;
        }

        public async Task<IEnumerable<DocMasterVM>>GetDocMaster(long TenantId)
        {
            var DocMaster = _docMasterRepository.GetRangeAsync(m => m.TenantId == TenantId);
            return _mapper.Map<IEnumerable<DocMasterVM>>(DocMaster);


        }
    }
}
