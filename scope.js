function add(a,b){
    const total =a+b;
    console.log(total)
    if(total>10){
        const add=total*2
        console.log("Values Are:",add)
    }
    else{
        console.log('No values given')
    }
}
add(5,2)