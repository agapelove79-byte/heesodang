// 신상품 슬라이드
document.addEventListener("DOMContentLoaded", function () {

    fetch("json/new.json")
        .then(response => response.json())
        .then(data => {

            const article = document.querySelector(".new_slider article");
            const prev = document.querySelector(".new_prev");
            const next = document.querySelector(".new_next");

            let currentIndex = 0;

            function showProducts() {

                article.innerHTML = "";

                for (let i = 0; i < 4; i++) {

                    const item = data[(currentIndex + i) % data.length];

                    const box = document.createElement("div");

                    box.className = "box";

                    box.innerHTML = `
                        <div>
                            <img src="img/new/${item.url}">
                        </div>
                        <h5>${item.title}</h5>
                        <p>${item.subtitle}</p>
                        <span>${item.price}</span>

                        <div class="cart_area">
                            <input type="number" value="1" min="1">
                            <button type="button">장바구니 담기</button>
                        </div>
                    `;

                    article.appendChild(box);
                }
            }

            next.addEventListener("click", function () {
                currentIndex = (currentIndex + 1) % data.length;
                showProducts();
            });

            prev.addEventListener("click", function () {
                currentIndex = (currentIndex - 1 + data.length) % data.length;
                showProducts();
            });

            showProducts();

        })
        .catch(error => console.error(error));

});

document.addEventListener("DOMContentLoaded", function () {

    fetch("json/recommend.json")
        .then(response => response.json())
        .then(data => {

            const article = document.querySelector("#recommend article");
            const prev = document.querySelector(".recommend_slider .prev_btn");
            const next = document.querySelector(".recommend_slider .next_btn");

            let currentIndex = 0;

            function showProducts() {

                article.innerHTML = "";

                for (let i = 0; i < 4; i++) {

                    const item = data[(currentIndex + i) % data.length];

                    article.innerHTML += `
                        <div class="box">
                            <div>
                                <img src="img/recommend/${item.url}">
                            </div>

                            <h5>${item.title}</h5>
                            <p>${item.subtitle}</p>
                            <span>${item.price}</span>

                            <div class="cart_area">
                                <input type="number" value="1" min="1">
                                <button type="button">장바구니 담기</button>
                            </div>
                        </div>
                    `;
                }
            }

            next.addEventListener("click", function () {
                currentIndex = (currentIndex + 1) % data.length;
                showProducts();
            });

            prev.addEventListener("click", function () {
                currentIndex = (currentIndex - 1 + data.length) % data.length;
                showProducts();
            });

            showProducts();

        })
        .catch(error => console.error(error));

});
// 왼쪽 배너 슬라이드
document.addEventListener("DOMContentLoaded", function () {

    const banner = document.querySelector(".side_banner img");
    const prev = document.querySelector(".side_prev");
    const next = document.querySelector(".side_next");

    const images = [
        "img/recommend/side_banner/side_banner02.jpg",
        "img/recommend/side_banner/side_banner01.jpg"
    ];

    let index = 0;

    function showBanner() {
        banner.src = images[index];
    }

    next.addEventListener("click", function () {
        index = (index + 1) % images.length;
        showBanner();
    });

    prev.addEventListener("click", function () {
        index = (index - 1 + images.length) % images.length;
        showBanner();
    });

});
// 메인 배너 자동 슬라이드
document.addEventListener("DOMContentLoaded", function () {

    const banner = document.querySelector(".main_visual img");
    const dots = document.querySelectorAll(".banner_dots span");

    const images = [
        "img/banner/banner01.jpg",
        "img/banner/banner02.jpg",
        "img/banner/banner03.jpg",
        "img/banner/banner04.jpg",
        "img/banner/banner05.jpg",
        "img/banner/banner06.jpg"
    ];

    let index = 2;

    function showMainBanner() {
        banner.src = images[index];

        dots.forEach(dot => {
            dot.classList.remove("active");
        });

        dots[index].classList.add("active");
    }

    // 4초마다 자동으로 이미지 변경
    setInterval(function () {
        index = (index + 1) % images.length;
        showMainBanner();
    }, 4000);

    // 하단 동그라미 클릭
    dots.forEach((dot, i) => {
        dot.style.cursor = "pointer";

        dot.addEventListener("click", function () {
            index = i;
            showMainBanner();
        });
    });

    showMainBanner();

});