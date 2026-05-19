using Microsoft.AspNetCore.Mvc;

namespace Daily.Controllers
{
    public class HomeController : Controller
    {
        public IActionResult Index()
        {
            return View();
        }
    }
}
