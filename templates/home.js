const menu_open = document.getElementById("menu_open");
const menu_close = document.getElementById("menu_close");
const options = document.getElementById("options");

menu_open.addEventListener("click", () => {
    options.classList.remove("close");


    options.classList.add("open");
    menu_open.classList.add("open");
});

menu_close.addEventListener("click", () => {
    options.classList.remove("open");
    menu_open.classList.remove("open");

    options.classList.add("close");

});



window.addEventListener("resize", () => {
    if (window.innerWidth > 1130) {

        options.classList.remove("open");
        options.classList.remove("close");
        menu_open.classList.remove("open");

       
        options.style.display = "flex";
    }

   

});
