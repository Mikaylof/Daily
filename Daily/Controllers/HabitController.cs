using Daily.Models;
using Daily.Repositories;
using Microsoft.AspNetCore.Mvc;

namespace Daily.Controllers
{
    public class HabitController : Controller
    {
        private IHabitRepository _habitRepository;

        public HabitController(IHabitRepository habitRepository)
        {
            _habitRepository = habitRepository;
        }

        public IActionResult Display(Guid id)
        {
            return View(_habitRepository.GetHabit(id));
        }

        [HttpGet]
        public IActionResult All()
        {
            return View(_habitRepository.GetHabits().ToList());
        }

        [HttpGet]
        public IActionResult Create()
        {
            return View();
        }

        [HttpPost]
        public IActionResult Create(Habit habit)
        {
            _habitRepository.CreateHabit(habit);
            return RedirectToAction("All");
        }

        [HttpGet]
        public IActionResult Update(Guid id)
        {
            return View(_habitRepository.GetHabit(id));
        }

        [HttpPost, ActionName("Update")]
        public IActionResult UpdatePost(Habit habit)
        {
            _habitRepository.UpdateHabit(habit);
            return RedirectToAction("All");
        }

        [HttpGet]
        public IActionResult Delete (Guid id)
        {
            return View(_habitRepository.GetHabit(id));
        }

        [HttpPost, ActionName("Delete")]
        public IActionResult DeletePost(Habit habit)
        {
            _habitRepository.DeleteHabit(habit.Id);
            return RedirectToAction("All");
        }
    }
}
