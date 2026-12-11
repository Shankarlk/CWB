using Microsoft.AspNetCore.Mvc;
using System;
using System.Collections.Generic;
using System.Linq;
using System.Threading.Tasks;

namespace CWB.App.Controllers
{
    public class DocumentMasterController : Controller
    {
        public IActionResult Index()
        {
            return View();
        }
    }
}
