import Services from "./Services.js";
import Termekek from "./Termekek.js";
import Users from "./Users.js";
import Felhasznalok from "./Users.js";

const termekELEM=document.querySelector("#termekek");
const taroloELEM=document.querySelector(".tartalom")
const felhasznalokELEM=document.querySelector("#felhasznalok")

let lista=[]

const services=new Services()


termekELEM.addEventListener("click", ()=>{
    services.getAdat("https://fakestoreapi.com/products", termekMegjelenit)
})

felhasznalokELEM.addEventListener("click", ()=>{
    services.getAdat('https://fakestoreapi.com/users', userMegjelenit)

});





//services.getAdat('https://fakestoreapi.com/products', termekMegjelenit)
console.log(lista)

function termekMegjelenit(data){
    console.log(data);
    lista=data;
    console.log(lista);
    new Termekek(data, taroloELEM)

}
function userMegjelenit(data){
    console.log(data);
    lista=data;
    console.log(lista);
    new Users(data, felhasznalokELEM)
}




/*console.log(lista)
  taroloELEM.addEventListener("click",fveny)

  function fveny(){
    console.log(fveby)
  }*/


  