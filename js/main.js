const visual_list = new Swiper(".visual_list",{
    navigation: { //슬라이드 방향 버튼
        nextEl: ".swiper-button-next", //다음 슬라이드
        prevEl: ".swiper-button-prev", //이전 슬라이드
    },
    pagination: {
        el: ".swiper-pagination",
        type: "fraction", // 버튼 종류 설정 'bullets'/ 'fraction' / 'profressbar' 
        clickable: true, // 버튼 클릭 여부 
    },
    loop: true, //슬라이드 반복
});

const system_list = new Swuoer(".system_list",{
    slidesPerView: 2,
    spaceBetween: 30,
    breakpoints:{
        autoplay: {
            delay:3000,/* 슬라이드가 넘어가는 시간 5000=5s */
            disableOnInteraction:false,/*  */
        }
         0: {
            slidesPerView: 1,/* 한줄에 보이는 슬라이드 갯수 */
        }
        880: {
            slidesPerView: 2,
        }
        1280: {
            slidesPerView: 3,
        }
    }
})