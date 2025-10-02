

const resolvePromise = () => {
    return new Promise((resolve, reject) => {
        setTimeout(() => {
            resolve({message: 'delayed successfully'})
        }, 500)
    })
}

const rejectPromise = () => {
    return new Promise((resolve, reject) => {
        setTimeout(() =>{
            reject({error:'delayed exception'})
        },500)
    })
}

resolvePromise()
.then(result => console.log(result))
.catch(error => console.log(error))
rejectPromise()
.then(result => console.log(result))
.catch(error => console.log(error))