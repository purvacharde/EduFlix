// Enhanced Carousel Functionality
const arrows = document.querySelectorAll(".arrow");
const movieLists = document.querySelectorAll(".movie-list");

arrows.forEach((arrow, i) => {
  const movieList = movieLists[i];
  let clickCounter = 0;

  arrow.addEventListener("click", () => {
    const itemWidth = 300; // Match your movie-list-item width + margin
    const visibleItems = Math.floor(movieList.offsetWidth / itemWidth);
    const totalItems = movieList.querySelectorAll(".movie-list-item").length;

    clickCounter++;
    const maxClicks = Math.ceil(totalItems / visibleItems) - 1;

    if (clickCounter <= maxClicks) {
      const translateX = -(clickCounter * visibleItems * itemWidth);
      movieList.style.transform = `translateX(${translateX}px)`;
    } else {
      movieList.style.transform = "translateX(0)";
      clickCounter = 0;
    }
  });
});

// Improved Dark Mode Toggle
const ball = document.querySelector(".toggle-ball");
const toggleElements = document.querySelectorAll(
  ".container, .movie-list-title, .navbar-container, " +
    ".sidebar, .left-menu-icon, .toggle, .video-controls"
);

ball.addEventListener("click", () => {
  toggleElements.forEach((element) => {
    element.classList.toggle("active");
  });
  ball.classList.toggle("active");

  // Persist theme preference
  const isDark = document.body.classList.toggle("dark-theme");
  localStorage.setItem("theme", isDark ? "dark" : "light");
});

// Initialize theme from storage
document.addEventListener("DOMContentLoaded", () => {
  const savedTheme = localStorage.getItem("theme") || "light";
  if (savedTheme === "dark") {
    document.body.classList.add("dark-theme");
    toggleElements.forEach((el) => el.classList.add("active"));
    ball.classList.add("active");
  }
});

// Responsive Carousel Reset
window.addEventListener("resize", () => {
  movieLists.forEach((movieList) => {
    movieList.style.transform = "translateX(0)";
  });
  arrows.forEach((arrow) => {
    arrow
      .closest(".movie-list-wrapper")
      .querySelector(".movie-list").style.transform = "translateX(0)";
  });
});
