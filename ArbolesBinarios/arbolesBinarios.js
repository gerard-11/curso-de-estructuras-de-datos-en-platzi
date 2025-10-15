 class Node{
    constructor(value){
        this.value = value;
        this.rigth=null;
        this.left=null;
    }
 }

 class BinarySearchTree{
    constructor(){
        this.root=null;
    }
    insert(value){
        const newNode= new Node(value);
        if(this.root === null){
            this.root = newNode;
        }else{
            let currentNode =this.root
            while(true){
                if(currentNode.value === value){
                return console.log('no se pueden agregar un numero repetido')
                }
                if(value < currentNode.value){
                    if(!currentNode.left){
                        currentNode.left=newNode;
                        return this;
                    }
                    currentNode=currentNode.left;//si el 2do if no entra se crea esta variable!
                }else{
                    if(!currentNode.rigth){
                        currentNode.rigth=newNode;
                        return this
                    }
                    currentNode=currentNode.rigth
                }
            }
        }
    }
    search(value){
        if(!this.root){ // si la raiz esta vacia retorna null
            console.log('Empty')
            return null
        }
        let currentNode= this.root; // creamos la variable nodo actual para que apunte a  this.root

        while(currentNode){ // mientras currentNode exista el ciclo verifica que:
            if(value === currentNode.value){ // el ciclo siempre esta subiendo para hacer esta validacion, si es veradera se detiene con el return y devuelve el valor encontrado
                return currentNode.value;
            }

            if(value < currentNode.value){ // si el valor dado es menor que el valor del nodo actual; ndo actual toma el valor del siguiente nodo hacia abajo ala izquierda y se vuelve a hacer la comparacion
                currentNode= currentNode.left;

            }else{
                currentNode = currentNode.rigth; // sino se cumple el if se vuelve a bajar al nodo derecho y se regresa al primer para validar y compara los 2 valores. tanto del nodoactual como del valor buscadi
            }
        }
        console.log('No hay datos para mostrar')
         return null// si hya nodos pero el valor buscado no existe devuelve null
    }
 }

 const tree= new BinarySearchTree()