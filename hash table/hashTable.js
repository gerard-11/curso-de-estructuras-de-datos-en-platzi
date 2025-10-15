class HashTable{
    constructor(size){
        this.data= new Array(size);
    }
    hashMethod(key){
        let hash= 0;
        for (let i= 0; i < key.length; i++){
            hash= (hash + key.charCodeAt(i) * i) % this.data.length;
        }
        return hash;
    }
    set(key, value){
        const adress = this.hashMethod(key)
        if (!this.data[adress]){
            this.data[adress]= []
        }

        this.data[adress].push([key, value]);
        return this.data
    }
    get(key){
        const adress=this.hashMethod(key);
        const currentBucket= this.data[adress];
        if(currentBucket){
            for (let i = 0; i < currentBucket.length; i++){
                if (currentBucket[i][0] === key){
                    return currentBucket[i][1]
                }
            }
        }
        return undefined
    }
    delete(key){
        const adress=this.hashMethod(key);
        const currentBucket= this.data[adress];
        if(currentBucket){ // si exite algo en currentbucket entonces haz lo sig:
            for (let i=0; i < currentBucket.length; i++){
                if (currentBucket [i][0] === key){ // itera sobre currentBucket si encuentras alguna key que coincida en la iteracion, del valor de i en el indice 0 entonces haces un splice y retorna true sino retornas false
                    currentBucket.splice(i, 1);
                    return true
                }
            }
        }
        return false;
    }
    getAllKeys(){
      return this.data.flatMap((item)=>{
          if(item){
              return item.map(i=> i[0])
          }
         return  [];
      })

    }
};

const myHashTable= new HashTable(50)

myHashTable.set('color:', 'Rojo')
myHashTable.set('color:', 'Verde')
myHashTable.set('color:', 'Azul')
myHashTable.set('color:', 'Rojo')

console.log(myHashTable)
