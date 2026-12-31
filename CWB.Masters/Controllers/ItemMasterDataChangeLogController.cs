using Microsoft.AspNetCore.Http;
using Microsoft.AspNetCore.Mvc;
using System;
using System.Collections.Generic;
using System.Linq;
using System.Threading.Tasks;

using CWB.Masters.ViewModels.ItemMaster;
using CWB.Logging;
using CWB.Masters.MastersUtils;
using CWB.CommonUtils.Common;

namespace CWB.Masters.Controllers
{
    [Route("api/[controller]")]
    [ApiController]
    public class ItemMasterDataChangeLogController : ControllerBase
    {
        private readonly ILoggerManager _logger;
        private readonly IItemMasterDataChangeLogService _itemMasterDataChangeLogservice;
        
        public ItemMasterDataChangeLogController(ILoggerManager logger,IItemMasterDataChangeLogService itemMasterDataChangeLogService)
        {
            _logger = logger;
            _itemMasterDataChangeLogservice = itemMasterDataChangeLogService;
        }

        [HttpPost]
        [Route(ApiRoutes.ItemMasterDataChangeLog.PostItemMasterDataChangeLog)]
        [Produces(AppContentTypes.ContentType, Type=typeof(ItemMasterDataChangeLogVM))]
        public async Task<IActionResult> PostItemMasterDataChangeLog([FromBody] ItemMasterDataChangeLogVM ItemMasterDataChangeLogVM)
        {
            var result = await _itemMasterDataChangeLogservice.ItemMasterDataChangeLog(ItemMasterDataChangeLogVM);
            return Ok(result);
        }


    }
}
