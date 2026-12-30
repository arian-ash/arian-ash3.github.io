//Header...
//Define and Save Right Sidebar button...
let sideBarButton = document.querySelector(".sidebar-icon");
let sidebarUl = document.querySelector(".sidebar-menu");
let closeBtn = document.querySelector(".closeBtn");
let body = document.querySelector(".body");

sideBarButton.addEventListener("click", function () {
  sidebarUl.classList.toggle("hidden");
  body.style.backgroundColor = "#666161";
});

closeBtn.addEventListener("click", function () {
  sidebarUl.classList.toggle("hidden");
  body.style.backgroundColor = "#FFFFFF";
});

//Define and Save left Sidebar Button (Shopping Sidebar)
let leftSideBarCloseBtn = document.querySelector(".leftSideBarCloseBtn");
let shoppingIcon = document.querySelector(".shoppingDiv");
let leftSidebarMenu = document.querySelector(".leftSidebarMenu");
function closeLeftSideBar() {
  leftSidebarMenu.classList.remove("hidden");
  body.style.backgroundColor = "#666161";
}
function openLeftSideBar() {
  leftSidebarMenu.classList.add("hidden");
  body.style.backgroundColor = "#FFFFFF";
}

shoppingIcon.addEventListener("click", function () {
  closeLeftSideBar();
});

leftSideBarCloseBtn.addEventListener("click", function () {
  openLeftSideBar();
});

document.addEventListener("keydown", function (event) {
  if (event.key === "Escape") {
    sidebarUl.classList.add("hidden");
    leftSidebarMenu.classList.add("hidden");
    body.style.backgroundColor = "#FFFFFF";
  }
});
//End Of The Header...
//Start of Main Section...

//Auto Slider
let sliderContainer = document.querySelector(".slider-container");
let prevBtn = document.querySelector(".prevBtn");
let nextBtn = document.querySelector(".nextBtn");
let image = document.querySelector("image-slider-1");
let activeImage = 0;
let imageArray = document.querySelector(
  "image-slider-1",
  "image-slider-2",
  "image-slider-3",
);
