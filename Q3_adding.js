
const path = require('path')

const fs = require('fs')

const dirLogs = path.join(__dirname, 'logs')

if(!fs.existsSync(dirLogs)){
    fs.mkdirSync(dirLogs)
}

process.chdir(dirLogs)

for(let i = 0; i<10; i++){
    const nameOFFile = `log${i}.txt`
    fs.writeFileSync(nameOFFile,`this logs file ${i}`)
    console.log(nameOFFile)
}


