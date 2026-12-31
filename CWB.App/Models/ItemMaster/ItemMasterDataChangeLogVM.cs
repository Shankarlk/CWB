using System;
using System.Collections.Generic;
using System.Linq;
using System.Threading.Tasks;

namespace CWB.App.Models.ItemMaster
{
    public class ItemMasterDataChangeLogVM
    {
        public long ItemMasterDataChangeLogId { get; set; }
        public long PartId { get; set; }
        public string Changed_by { get; set; }
        public DateTime ChangedDate { get; set; }
        public string FieldName { get; set; }
        public string PreviousValues { get; set; }
        public string ReasonForChange { get; set; }
        public string Approved_by { get; set; }
        public DateTime Approved_date { get; set; }
        public string ApproverComment { get; set; }
        public char FirstTimeEntry { get; set; }
        public long TenantId { get; set; }
    }
}
