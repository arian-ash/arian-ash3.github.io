//Define and Save Sidebar button

//Define and Save Sidebar button
let sideBarButton = document.querySelector(".sidebar-icon");
let sidebarUl = document.querySelector(".sidebar-menu");
let closeBtn = document.querySelector(".closeBtn");
let body = document.querySelector(".body");

sideBarButton.addEventListener("click",function(){
    sidebarUl.classList.toggle("hidden");
    body.style.backgroundColor = "#DBDBDB";
});

closeBtn.addEventListener("click",function(){
    sidebarUl.classList.toggle("hidden");
    body.style.backgroundColor = "#FFFFFF";
});

