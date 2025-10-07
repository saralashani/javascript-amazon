
import Menu from "./Menu/Menu.js"
import Slider from "./Slider/Slider.js"
import Product from "./Product/Product.js";

async function init(){
        var swiper = new Swiper(".mySwiper", {
      spaceBetween: 30,
      centeredSlides: true,
      autoplay: {
        delay: 2500,
        disableOnInteraction: false,
      },
      pagination: {
        el: ".swiper-pagination",
        clickable: true,
      },
      navigation: {
        nextEl: ".swiper-button-next",
        prevEl: ".swiper-button-prev",
      },
    });
}

async function allscript(){

await Slider()
  await Menu()
  await Product()
        init()
  
}

allscript()

