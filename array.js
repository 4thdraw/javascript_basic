// 다중 array
const mymenu = [
    ["네이버","naver.com"],
    ["구글","google.com"],
    ["다음","daum.net"]
]
// object
고양이 = {
    이름: "보미",
    나이: 3,
}

// 복합 데이터타입
const gnb = {
    cls: "d-flex  justify-content-center  align-items-center",
    menu: [
        {
            text: "회사소개",
            href: "/company"
        },
        {
            text: "Product Introduction",
            href: "/products"
        },
        {
            text: "Customer Center",
            href: "/support"
        }
    ]
};

//object 데이트 접근법
const mytag = document.querySelector("#target");
mytag.innerHTML = 고양이["이름"];


// array 데이트 접근법
const myp = document.querySelector("p");
myp.innerHTML = mymenu[1][0];


const myh2 = document.querySelector("h2.title");
myh2.innerHTML = mymenu[0][0];

const mygnbLi3 = document.querySelector("#gnb li:nth-child(3)");
mygnbLi3.innerHTML = mymenu[2][0];