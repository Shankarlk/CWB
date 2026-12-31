using CWB.App.Models.ItemMaster;
using System;
using System.Collections.Generic;
using System.Linq;
using System.Threading.Tasks;

namespace CWB.App.Services.Masters
{
    interface IItemMasterDataChangeLog
    {
        Task<ItemMasterDataChangeLogVM> PostItemMasterDataChangeLog(ItemMasterDataChangeLogVM itemMasterDataChangeLogVM);
    }
}
