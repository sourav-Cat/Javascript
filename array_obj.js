const product=[
    {id:1,name:'lenevo',price:87900},
    {id:2,name:'Samsung',price:97900},
    {id:3,name:'Asus',price:49900},
    {id:4,name:'Iphone',price:149900},
]
const result=product.map(idea => idea.price)
const res=product.map(idea => idea.name)
console.log(result,res)
// ForEach 
const foreach=product.forEach(prod => console.log(prod.id))
const filter = product.filter(pro =>pro.price<100000)
console.log(filter)
const find = product.find(fnd =>fnd.price>100000)
console.log(find)