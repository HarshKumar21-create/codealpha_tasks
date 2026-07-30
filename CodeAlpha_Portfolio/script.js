const scrollTopBtn = document.getElementById("scrollTopBtn");
window.addEventListener("scroll",  () => {
    if (window.scrollY > 300) {
        scrollTopBtn.style.display = "block";
    } else {
        scrollTopBtnBtn.style.display = "none";
    }
});

scrollTopBtn.addEventListener("click", 
    () => {
        window.scrollTo({
            top: 0,
            behavior: "smooth"
        });
    });