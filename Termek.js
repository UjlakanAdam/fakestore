
export default class Termek{
    #obj={};
    constructor(obj, szuloElem){
        this.#obj=obj
        this.szuloElem=szuloElem;
        this.megjeleneit()
    }
    megjeleneit(){
        let kod = `
            <div class="card">
                <img src="${this.#obj.image}" alt="${this.#obj.title}">
                <h2>${this.#obj.title}</h2>
                <p>${this.#obj.caregory}</p>
                <p>${this.#obj.price}</p>
                <p>${this.#obj.description}</p>
                <p><span>${this.#obj.rating.rate}</p></span><span>${this.#obj.rating.count}</span>
            </div>
        `;
        this.szuloElem.insertAdjacentHTML("beforeend", kod);           
        }    
    }
