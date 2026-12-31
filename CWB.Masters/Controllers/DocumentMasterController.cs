using CWB.CommonUtils.Common;
using CWB.Constants.UserIdentity;
using CWB.Logging;
using CWB.Masters.MastersUtils;
using CWB.Masters.Services.DocumentMaster;
using CWB.Masters.ViewModels.DocumentMaster;
using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Http;
using Microsoft.AspNetCore.Mvc;
using System;
using System.Collections.Generic;
using System.Linq;
using System.Threading.Tasks;

namespace CWB.Masters.Controllers
{
    
    [ApiController]
    [Authorize(Roles = Roles.ADMIN)]
    public class DocumentMasterController : ControllerBase
    {
        private readonly ILoggerManager _logger;
        private readonly IDocMasterService _docMasterService;

        public DocumentMasterController(ILoggerManager loggerDoc,IDocMasterService docMasterService)
        {
            _logger = loggerDoc;
            _docMasterService = docMasterService;
        }

        [HttpPost]
        [Route(ApiRoutes.DocumentMaster.PostDocumentMaster)]
        [Produces(AppContentTypes.ContentType, Type = typeof(DocMasterVM))]
        public async Task<IActionResult> PostDocumentMaster([FromBody] DocMasterVM DocMasterVM)
        {
            var result = await _docMasterService.DocMaster(DocMasterVM);
            return Ok(result);
        }

        [HttpGet]
        [Route(ApiRoutes.DocumentMaster.GetDocMaster)]
        [Produces(AppContentTypes.ContentType, Type = typeof(List<DocMasterVM>))]
        public async Task<IActionResult> GetDocMaster( long tenantId)
        {
            var companies = await _docMasterService.GetDocMaster(tenantId);
            return Ok(companies);
        }

    }
}
