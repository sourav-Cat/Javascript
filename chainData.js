const data =[{id:2,name:'maktum',address:'Teroil Kamdia'},{id:20,name:'maktum',address:'Kamdia'}];
console.log(data)
console.log(data[0].address,data[1].id)    

const Obj ={count:5000,
    data:[{id:2,name:'maktum',address:'Teroil Kamdia'},{id:20,name:'sadat',address:'Kamdia'}],
    city:'dhaka'
}
console.log(Obj)
console.log(Obj.data)
console.log(Obj.city)
console.log(Obj.data[1].name)

const user={
    id:504,
    name:'sorna',
    adress:{
        village:'Teroil',
        house:65,
    }
}
console.log(user)
console.log(user.id)
console.log(user.name)
console.log(user.adress)
console.log(user.adress?.village)