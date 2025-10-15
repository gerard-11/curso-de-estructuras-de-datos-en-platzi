class Node{
    constructor(value){
        this.value = value;
        this.next=null;
    }
};

class Queue {
    constructor() {
        this.first = null;
        this.last = null;
        this.length = 0;
    }

    peek() {
        return this.first;
    }
    enqueue(value) {
        const newNode= new Node(value);
        if(this.length === 0){
            this.first = newNode;
            this.last = newNode;
        } else{
            this.last.next = newNode; // se reemplaza el null de next por la referencia al nuevo nodo pero el nodo last aun no se reemplaza
            this.last = newNode;//aqui ya el ultimo nodo cambio completamente su referencia que tenia hacia el nodo anterior

        }
        this.length++;
        return this

    }
    dequeue(){
        const removedNode= this.first;
        if(this.length === 0){
            this.last=null
            return console.log('Empty Queue');
        }
        this.first = this.first.next;
        this.length--
        return removedNode.value;
    }
}

const myQueue= new Queue();
myQueue.enqueue(1)
myQueue.enqueue(2)
myQueue.enqueue(3)
myQueue.enqueue(4)
myQueue.enqueue(5)
myQueue.enqueue(6)
myQueue.enqueue(7)
myQueue.enqueue(8)
console.log(myQueue);

myQueue.dequeue()
myQueue.dequeue()
myQueue.dequeue()
console.log(myQueue);


