 class Node{
        constructor(value){
            this.value = value;
            this.next=null
        }
    };

    class MySinglyLinkedList{
        constructor(value){/* Al iniciar la lista, normalmente el primer nodo no tiene siguiente nodo, porque es el único nodo que existe en ese momento. Por eso, next se inicializa con null. Luego, cuando agregas más nodos, sí se modifica next para enlazarlos.*/
            this.head={
                value: value, // se guarda el valor del nodo
                next:null, //indica que no hay un siguiente nodo
            }
            this.tail=this.head; /*tail se usa para apuntar al último nodo de la lista.
                Como en este momento la lista solo tiene un nodo, el tail es el mismo que el head. No hace falta pasarlo como parámetro al constructor porque siempre empieza igual: el primer nodo es también el último.*/
            this.length= 1;/* length representa la cantidad de nodos en la lista Al crear la lista, siempre hay un nodo inicial, por eso length empieza en 1.No tiene sentido pasarlo como parámetro, porque la lista siempre empieza con un nodo si tu constructor requiere un valor inicial.*/
            }
            append(value){
            const newNode= new Node(value);

            this.tail.next = newNode; // aqui se sutituye el valor de next por el del new node que es un valor mas el null por defecto de next
            this.tail=newNode;// recordar que este metod mete el value al final de la lista!! aqui sustituimos el valor entero de tail
            this.length ++
            return newNode;
            }
            prepend(value){
            const newNode= new Node(value);

            newNode.next=this.head; // *-null null= *-null
            this.head=newNode; //
            this.length ++
                return this
            }
            insert(index,value){
            if(index >= this.length){
                return this.append(value);
            }
            const newNode= new Node(value);
            const firstPointer = this.getTheIndex(index - 1);
            const holdingPointer= firstPointer.next; // aqui se guarda la referencia de el siguiente nodo para no perderla
            firstPointer.next=newNode; // aqui se inserta el nuevo nodo
            newNode.next= holdingPointer; // aqui se conecta el nuevo nodo con el nodo que antes estaba en esa posicion y se restaura la cadena completa
    // es importante entender que no se va areemplazar ningun valor sino que se tiene que conectar nodo con nodo, el next con el nuevo nodo
            this.length ++;
            return this //Al devolver this, estás permitiendo encadenar métodos (method chaining).
            }
            getTheIndex(index){
            let counter= 0;
            let currentNode = this.head; //head es el primer nodo alque se tiene referencia en este caso es 0

            while(counter !== index){
                currentNode = currentNode.next;

                counter++;
            }
            return currentNode
            }
            delete(index){
            if (index < 0 || index >= this.length){
            console.warn('Indice fuera de rango')
            return undefined
             }
            if (index === 0){
                const deleteNode = this.head;
                this.head= this.head.next;
                this.length --;
                if (this.length === 0){
                    this.tail= null
                }
                return deleteNode;
            }

            const previousNode =this.getTheIndex(index - 1);
            const nodeToDelete = previousNode.next;

            previousNode.next=nodeToDelete.next;
            if (index === this.length -1 ){
                this.tail =previousNode;
            }
            this.length --;
            return nodeToDelete;
            }
        };

        let myLinkedList =new MySinglyLinkedList(1);