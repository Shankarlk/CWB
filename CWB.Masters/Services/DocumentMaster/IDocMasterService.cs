using CWB.Masters.ViewModels.DocumentMaster;
using CWB.Masters.ViewModels.ItemMaster;
using System.Collections.Generic;
using System.Runtime.CompilerServices;
using System.Threading.Tasks;

namespace CWB.Masters.Services.DocumentMaster
{
    public interface IDocMasterService
    {
        Task<DocMasterVM> DocMaster(DocMasterVM docMasterVM);
        Task<IEnumerable<DocMasterVM>> GetDocMaster(long TenantId);


    }
}
