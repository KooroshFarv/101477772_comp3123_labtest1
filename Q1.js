

lowerCaseWords = (arr) => {
    return new Promise((resolve, reject) => {
        if(!Array.isArray(arr)) {
            reject("put an array in the input")
        } else {
            const filterArr = arr.filter(item => typeof item === 'string')
            .map(word => word.toLowerCase())
            if(filterArr.length > 0){
                resolve(filterArr)
            }else {
                reject('not valid')
            }
        }
    })
}
const mixedArr = ['sth', 232, false, 'hello', 110]
lowerCaseWords(mixedArr)
.then((result) => {
 console.log(result)   
}).catch((err) => {
    console.log(err)
});