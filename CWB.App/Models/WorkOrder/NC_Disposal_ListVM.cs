using System;
using System.Collections.Generic;
using System.Linq;
using System.Threading.Tasks;

namespace CWB.App.Models.WorkOrder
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

        public string LocationName { get; set; } = string.Empty;
        public string Inw_Recpt_Part_No_Name { get; set; } = string.Empty;
        public string PartType { get; set; } = string.Empty;
        public string Balloon_No_Dir { get; set; }
        public string Balloon_No { get; set; }
        public string Feature_Descrip { get; set; }
        public string NC_Descrip { get; set; }
        public DateTime NcDate { get; set; }
        public string NcDateStr { get; set; } = string.Empty;
        public string decisionname { get; set; }
        public string Unit { get; set; }
        public string suppliername { get; set; }
        public long NoOfDays { get; set; }
        public long TenantId { get; set; }





    }
}
