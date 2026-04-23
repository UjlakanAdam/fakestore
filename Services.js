export default class Services{
    constructor(){

    }
getAdat(vegpont, callback){
    /* asszinkron* hivás*/
    fetch(vegpont)
    /*szinkron hívás esetén használunk callback fvényt. */
    .then(response => response.json())
    .then(data => 
    {console.log(data);
        /*itt érkeznek meg az adatok? h */
        callback(data)
    })
  .catch(error=>console.log(error));
    }
}