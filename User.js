
export default class User{
    #obj={};
    constructor(obj, szuloElem){
        this.#obj=obj
        this.szuloElem=szuloElem;
        this.megjeleneit()
    }
    megjeleneit(){
        let kod = `
            <div class="card">
                <h2>${this.#obj.username}</h2>
                <p>${this.#obj.email}</p>
                <p>${this.#obj.password}</p>
                <p>${this.#obj.phone}</p>
            </div>
        `;
        this.szuloElem.insertAdjacentHTML("beforeend", kod);           
        }    
    }
