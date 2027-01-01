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

//Auto Slider With Btns
let sliderContainer = document.querySelector(".slider-container");
let prevBtn = document.querySelector(".prevBtn");
let nextBtn = document.querySelector(".nextBtn");

function nextImg(){
  let images = sliderContainer.querySelectorAll("img");
  sliderContainer.insertBefore(images[0], prevBtn);
}

function prevImg(){
  let images = sliderContainer.querySelectorAll("img");
  sliderContainer.prepend(images[images.length-1]);
}

let sliderTimer = setInterval(nextImg, 4000);

function resetTimer(){
  clearInterval(sliderTimer);
  sliderTimer = setInterval(nextImg, 4000);
}

prevBtn.addEventListener("click",() => {
  prevImg();
  resetTimer();
});

nextBtn.addEventListener("click",function(){
  nextImg();
  resetTimer();
});
