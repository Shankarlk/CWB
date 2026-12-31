using CWB.App.AppUtils;
using CWB.App.Models.ItemMaster;
using CWB.CommonUtils.Common;
using CWB.Logging;
using Microsoft.AspNetCore.Http;
using System;
using System.Collections.Generic;
using System.Linq;
using System.Threading.Tasks;

namespace CWB.App.Services.Masters
{
    public class ItemMasterDataChangeLog:IItemMasterDataChangeLog
    {
        private readonly ILoggerManager _logger;
        private readonly ApiUrls _apiUrls;
        private readonly IHttpContextAccessor _httpContextAccessor;
        private readonly long tenantId;

        public ItemMasterDataChangeLog(ILoggerManager logger, ApiUrls apiurls, IHttpContextAccessor httpContextAccessor)
        {
            _logger = logger;
            _apiUrls = apiurls;
            _httpContextAccessor = httpContextAccessor;
            tenantId = long.Parse(AppUtil.GetTenantId(_httpContextAccessor.HttpContext.User));
        }

        public async Task<ItemMasterDataChangeLogVM> PostItemMasterDataChangeLog(ItemMasterDataChangeLogVM itemMasterDataChangeLogVM)
        {
            var uri = new Uri(_apiUrls.Gateway + $"/cwbs/postitemmasterdatachangelog");
            var headers = await AppUtil.GetAuthToken(_httpContextAccessor.HttpContext);
            itemMasterDataChangeLogVM.TenantId = tenantId;
            return await RestHelper<ItemMasterDataChangeLogVM>.PostAsync(uri, itemMasterDataChangeLogVM, headers);

        }
    }
}
