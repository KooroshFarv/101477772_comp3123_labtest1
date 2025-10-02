
const path = require('path')
const fs = require('fs')


const dirLogs = path.join(__dirname, 'logs')

if(fs.existsSync(dirLogs)) {
    const files = fs.readdirSync(dirLogs)
   for(let i = 0; i<files.length; i++){
    fs.unlinkSync(path.join(dirLogs, files[i]))
   }

    fs.rmdirSync(dirLogs)
    console.log('logs dir removed')
}else{
    console.log('logs dir isnt exist')
}

// i also did this one with forEach ( i prefer that)

// if(fs.existsSync(dirLogs)) {
//     const files = fs.readdirSync(dirLogs)
//     files.forEach(file => {
//         fs.unlinkSync(path.join(dirLogs, file))
//     })
// }