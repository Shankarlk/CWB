using CWB.Masters.ViewModels.DocumentMaster;
using System;
using System.Collections.Generic;
using System.Linq;
using System.Threading.Tasks;

namespace CWB.App.Services.Masters
{
    public interface IDocMasterService
    {
        Task<DocMasterVM> PostDocMaster(DocMasterVM docMasterVM);

        Task<IEnumerable<DocMasterVM>> GetDocMaster();
    }
}
