// 오른쪽 고정 퀵메뉴
const quickToggle = document.querySelector(".quick_toggle");
const quickMenu = document.querySelector(".quick_menu");
const quickPanel = document.querySelector("#quick_panel");

quickToggle.addEventListener("click", function () {
    quickMenu.classList.toggle("active");
    quickPanel.classList.toggle("active");
});

// 맨 위로 이동
document.querySelector(".quick_up").addEventListener("click", function () {
    window.scrollTo({
        top: 0,
        behavior: "smooth"
    });
});

// 맨 아래로 이동
document.querySelector(".quick_down").addEventListener("click", function () {
    window.scrollTo({
        top: document.body.scrollHeight,
        behavior: "smooth"
    });
});