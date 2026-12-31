using System;
using System.Collections.Generic;
using System.Linq;
using System.Threading.Tasks;

namespace CWB.ProductionPlanWO.ViewModels
{
    public class NC_Disposal_ListVM
    {
        public long NC_Disposal_List_Id { get; set; }
        public long NC_Log_Id { get; set; }
        public decimal NC_Qnty { get; set; }

        public char NC_Disp_Complete { get; set; }

        public long Mc_Wait_List_Id { get; set; }

        public long NC_Decision { get; set; }

        public decimal Scrap_Qnty { get; set; }
        public decimal Rwk_Qnty_Completed { get; set; }
        public DateTime CompletionDate { get; set; }

        public string Scrap_Comment { get; set; }

        public string Rework_Comment { get; set; }
        public long TenantId { get; set; }
    }
}
