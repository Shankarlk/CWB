using System;
using System.Collections.Generic;
using System.Linq;
using System.Threading.Tasks;

namespace CWB.Masters.ViewModels.ItemMaster
{
   public interface IItemMasterDataChangeLogService
    {
        Task<ItemMasterDataChangeLogVM> ItemMasterDataChangeLog(ItemMasterDataChangeLogVM itemMasterDataChangeLogVM);
    }
}
