// function kitchen(){
//     let roast=0;
//     return  function(){
//         roast++
//         return roast;
//     };
// }
// const firstServer=kitchen();
// console.log(firstServer)
function StopWatch(){
    let count =0;
    return function(){
        count++;
        return count;
    }
}
console.log(StopWatch())
console.log(StopWatch())
console.log(StopWatch())
console.log(StopWatch())