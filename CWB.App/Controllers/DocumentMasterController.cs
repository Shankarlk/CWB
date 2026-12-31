using CWB.App.Services.Masters;
using CWB.Logging;
using CWB.CommonUtils.Common;
using CWB.App.AppUtils;
using CWB.Masters.ViewModels.DocumentMaster;
using Microsoft.AspNetCore.Hosting;
using Microsoft.AspNetCore.Mvc;
using System;
using System.Collections.Generic;
using System.Linq;
using System.Threading.Tasks;

namespace CWB.App.Controllers
{
    public class DocumentMasterController : Controller
    {
        private readonly ILoggerManager _logger;
        private readonly IDocMasterService _docMasterService;
        IHostingEnvironment _hostingEnvironment = null;

    public DocumentMasterController(ILoggerManager logger,IDocMasterService docMasterService)
        {
            _logger = logger;
            _docMasterService = docMasterService;
        }
        public IActionResult Index()
        {
            
            return View();
        }

        [HttpPost]
        public async Task<IActionResult>PostDocMaster(DocMasterVM docMasterVM)
        {
            var result = await _docMasterService.PostDocMaster(docMasterVM);
            return Ok(result);
        }

        [HttpGet]
        public async Task<IActionResult>GetDocMaster()
        {
            var result = await _docMasterService.GetDocMaster();
            return Ok(result);
        }
    }
}
