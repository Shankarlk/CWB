using CWB.CommonUtils.Common;
using System.Collections.Generic;
using System;

using System.Linq;
using System.Threading.Tasks;

namespace CWB.Masters.Domain.DocumentMaster
{
    public class DocMaster:BaseEntity
    {
        public string IM_Global_Upload{ get; set; }
        public string IM_Global_Approval { get; set; }
        public string Rout_Global_Upload { get; set; }
        public string Rout_Global_Approval { get; set; }
        public long TenantId { get; set; }

    }
}
