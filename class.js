// const products=[
//     {id:1,name:'lenevo',price:87900},
//     {id:2,name:'Samsung',price:97900},
//     {id:3,name:'Asus',price:49900},
//     {id:4,name:'Iphone',price:149900},
// ]
class Vehicle{
    constructor(name,price){
        this.name=name;
        this.price=price;
    }
    sleep(){
        console.log(`Sleep Now ${this.name}`)
    }
    pricee(){
        console.log(`price is ${this.price}`)
    }
     
}
const Vehi=new Vehicle('raju',76997)
console.log(Vehi)
Vehi.sleep()
Vehi.pricee()