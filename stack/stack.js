class Node{
    constructor(value){
        this.value = value;
        this.next=null;
    }
};

class Stack{
    constructor(){
        this.top=null;
        this.bottom=null;
        this.length=0;
    }
    peek(){
        return this.top;
    }
    push(value){
        const newNode= new Node(value);
        if(value === undefined){
            return console.log('ingresa un valor real')
        };
        if(this.length === 0){
            this.top = newNode;
            this.bottom=newNode;
        }else{// lo que se hace en este caso es cambiar referencias no valores, es importante comprender y doferenciar que en estructuras como objetos, arrays, funciones se guarda una referencia ne meroia no un valor
            const holdingPointer= this.top; // se guarda la referencia en memoria porque objetos, arrays, nodos funciones hacen eso, guardan refrencias en memoria, no copian su valor
            this.top=newNode; //aqui this.top ya no apunta al ultimo nodo sino al nuevo nodo
            this.top.next=holdingPointer; // next apunta al nodo de abajo,( next en las stacks es abajo)
        }
        this.length++;

        return this
    }
    pop(){
       /* this.top=null;
        this.length--;
        return  this;*/
        if(!this.length) return null;

        const holdingPointer=this.top; // se guarda la referencia solo si quires retornarlo
        this.top=this.top.next; // aqui se desconecta el valor que tenia top, y el garbage collector lo elimina al ver que ya no tiene referencia// se deja de apuntar al top actual y empieza a apuntar al tpop.next. ojo no sobreescribe nada solo deja de apuntar a ese objeto, lo que se reasigna es la referencia
        this.length--// esto no elimina nada, solo actualiza la longitud

        if(this.length === 0) this.bottom=null;

        return holdingPointer;
       /* Por eso en estructuras de datos en JS nunca usas delete para eliminar nodos, porque la “eliminación real” es simplemente quitar las referencias, y el recolector se encarga del resto.*/

    }

}

const myStack=new Stack();


