let Menu=async()=>{
    let menu="";
    try{
let data=await fetch("http://localhost:3000/Menu")
let res=await data.json()
menu=res.map((elem)=>{
    return`
    
     <div><a href="">${elem.title}</a></div>

    
    `
})

document.querySelector(".Menu nav").insertAdjacentHTML("afterbegin", menu.join(" "))

    }catch (error){
console.log(error.massage);

    }
}
export default Menu