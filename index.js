
document.addEventListener("DOMContentLoaded", function () {

  const items = document.querySelectorAll(".menu-item");
  const image = document.getElementById("menuImage");

  function activateMenu(item) {

    items.forEach(btn => btn.classList.remove("active"));
    item.classList.add("active");

    image.src = item.dataset.image;

    document.querySelectorAll(".submenu")
      .forEach(menu => menu.classList.remove("active"));

    document
      .getElementById(item.dataset.target)
      .classList.add("active");
  }

  items.forEach(item => {

    // hover
    item.addEventListener("mouseenter", () => {
      activateMenu(item);
    });

    // click
    item.addEventListener("click", () => {
      activateMenu(item);
    });

  });

});
