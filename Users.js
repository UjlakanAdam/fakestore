import User from "./User.js";

export default class Users{
    #lista=[]
    constructor(lista, szuloElem){
    this.#lista=lista;
    this.szuloElem=szuloElem;
    this.megjeleneit()
    }
    megjeleneit(){
        this.#lista.forEach((termek)=>{
            new User(termek, this.szuloElem)
        })
    }
}