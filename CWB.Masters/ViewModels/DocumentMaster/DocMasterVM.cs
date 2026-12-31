using System;
using System.Collections.Generic;
using System.Linq;
using System.Threading.Tasks;

namespace CWB.Masters.ViewModels.DocumentMaster
{
    public class DocMasterVM
    {
        public long DocMasterId { get; set; }

        public string IM_Global_Upload { get; set; }
        public string IM_Global_Approval { get; set; }
        public string Rout_Global_Upload { get; set; }
        public string Rout_Global_Approval { get; set; }
        public long TenantId { get; set; }
    }
}
