let Product=async()=>{
let pro="";
let data=await fetch("http://localhost:3000/product")
let res= await data.json()

pro=res.map((elem)=>{

    return`

    <div class="box">
        <h1>${elem.title}</h1>
        <div class="grid">
          <div class="item">
            <img src="${elem.image}" alt="${elem.alt}">
            <span>${elem.price}</span>
          </div>
          <div class="item">
            <img src="${elem.image1}" alt="${elem.alt1}">
            <span>${elem.price1}</span>
          </div>
          <div class="item">
            <img src="${elem.image2}" alt="${elem.alt2}">
            <span>${elem.price2}</span>
          </div>
          <div class="item">
            <img src="${elem.image3}" alt="${elem.alt3}">
            <span>${elem.price3}</span>
          </div>
        </div>
      </div>
    
    
    
    `
})
const parent = document.querySelector(".Product");
  parent.insertAdjacentHTML("beforeend", pro.join(""));

}
export default Product