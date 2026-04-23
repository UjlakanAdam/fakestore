import Termek from "./Termek.js";

export default class Termekek{
    #lista=[]
    constructor(lista, szuloElem){
    this.#lista=lista;
    this.szuloElem=szuloElem;
    this.megjeleneit()
    }
    megjeleneit(){
        this.#lista.forEach((termek)=>{
            new Termek(termek, this.szuloElem)
        })
    }
}