class myArray{
    constructor(){
        this.length = 0;
        this.data={} // este es solo para el ejemplo de como construir un array manualmente si se ponene los [] pues sus metodos ya viene por defecto
    }
    get(index){
        return this.data[index];// se entiende que es el indice o key porque antes se declaro con corchetes o llaves [],{}
    }
    push(item){
        this.data[this.length]= item; // [] se usan para acceder o asignar un valor a una key o indice dentro de um array u objeto, el tiem se asigana al numero en el que vaya length
        this.length++;
        return this.data
    }
    pop(){
        const lastItem=this.data[this.length-1]; /*Guardamos el último valor en lastItem para poder retornarlo después. guarda el ultimo valor no el objeto completo
            Lo eliminamos del objeto para que ya no esté en el array.
            Reducimos la longitud → para mantener this.length correcto.
            Retornamos lastItem → así podemos usar el valor eliminado si lo necesitamos.*/
        delete this.data[this.length-1]; //aqui si borramos la propiedad completa
        this.length--;
        return lastItem;
    }
    delete(index){
        const item= this.data[index]
         this.shiftIndex(index);

         return item
    }
    shiftIndex(index){
        for(let i= index; i< this.length-1; i++){
            this.data[i]=this.data[i + 1]; // se sobre escribe el valor en cada iteracion al final se duplica el ultimo elemento y con delete se borra el ultimo que es el que esta duplicado
            // al final la intencia del bucle for solo es cambiar el valor de cada item a partin de un numero dado como argumento por el de su derecha esto hace que el ultimo se duplique
        }
        delete this.data[this.length-1]; // este es el que borra el ultimo valor del array
        this.length--;
    }
    unshift(item){
        if(!item){
            return ('numero de items:'+ this.length )
        }else if (this.length !== 0){
            for (let i= this.length-1; i >= 0; i--){ // aqui se recorre de atras hacia el inicio,
                this.data[i + 1] = this.data[i] // aqui se cambian los valores para dejar el indice 0 'libre' se recorre de tras hacia el principio por ejemplo: el ultimo valor toma el valor del penultimo y asi hasta llegar al primer valor y este quede duplicado para no mover los demas valores de su secuencia original
            }
        }
        this.data[0]=item; // aqui se asigna o sobreescribe  el valor al indice 0
        this.length++
        return this.length
    }
    shift(){
        if(!this.length ) return undefined
        const firstItem=this.data[0];
        for (let i= 0; i < this.length -1 ; i++){ // aqui la claves entender que en realidad el bucle for lo unico que hacee es sobreescribir el valor de, mas no eliminar algo, lo que elimina es el delete. que en este caso va eliminar  el ultimo elemento del array
            this.data[i]= this.data[i + 1]; // esto recorre los elementos hacia la derecha
        }
        /*
        0	data[0] = data[1]	[B, B, C, D]
        1	data[1] = data[2]	[B, C, C, D]
        2	data[2] = data[3]	[B, C, D, D]
        esto es lo que hace la iteration*/
        delete this.data[this.length-1];// elimina de data lo que tenga la position de length -1 (3)
        this.length--;
        return firstItem;
    }
};

const array = new myArray();
/*array.push('numeros')
array.push('holaaa')
array.push('holaaa crayola')

console.log(array.get(0))
array.unshift('nuevo valor')
array.unshift('nuevo valor 2')
array.unshift('nuevo valor 3')*/
console.log(array.unshift())
console.log('sin el shift', array)
console.log(array.shift())
console.log(array)


