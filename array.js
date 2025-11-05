// let fruits=[];
// fruits.push('apple')
// fruits.push('banana')
// fruits.push('cherry')
// console.log(fruits)
// // fruits.pop()
// // console.log(fruits)
// fruits.shift()
// console.log(fruits)

let cars=['bmw','alto','balano','mg hector']
cars.forEach((car)=>{
    console.log(car)
})
cars.map((car,index)=>{ ///with index
    console.log(car+" "+index)
    if(car=='alto'){
        cars[index]='ferrari'
    }
})
cars=cars.filter((car,index)=>{
    return car!='balano'
})
console.log(cars)
console.log(cars.indexOf('mg hector'))

