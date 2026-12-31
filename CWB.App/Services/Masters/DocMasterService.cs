using CWB.App.AppUtils;
using CWB.CommonUtils.Common;
using CWB.Logging;
using CWB.Masters.ViewModels.DocumentMaster;
using Microsoft.AspNetCore.Http;

using System;
using System.Collections.Generic;
using System.Linq;
using System.Threading.Tasks;

namespace CWB.App.Services.Masters
{
    public class DocMasterService: IDocMasterService
    {
        private readonly ILoggerManager _logger;
        private readonly ApiUrls _apiUrls;
        private readonly IHttpContextAccessor _httpContextAccessor;
        private readonly long tenantId;
        
    public DocMasterService(ILoggerManager logger,ApiUrls apiUrls,IHttpContextAccessor httpContectAccessor)
        {
            _logger = logger;
            _apiUrls = apiUrls;
            _httpContextAccessor = httpContectAccessor;
            tenantId = long.Parse(AppUtil.GetTenantId(_httpContextAccessor.HttpContext.User));
        }

    public async Task<DocMasterVM> PostDocMaster(DocMasterVM docMasterVM)
        {
            var uri = new Uri(_apiUrls.Gateway + $"/cwbms/postdocmaster");
            var headers = await AppUtil.GetAuthToken(_httpContextAccessor.HttpContext);
            docMasterVM.TenantId = tenantId;
            return await RestHelper<DocMasterVM>.PostAsync(uri, docMasterVM, headers);
        }

        public async Task<IEnumerable<DocMasterVM>> GetDocMaster()
        {
            var uri = new Uri(_apiUrls.Gateway + $"/cwbms/getdocmaster/{tenantId}");
            var headers = await AppUtil.GetAuthToken(_httpContextAccessor.HttpContext);
            return await RestHelper<List<DocMasterVM>>.GetAsync(uri, headers);
        }
    }
}
