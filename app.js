// const {createReadStream} = require('fs')

// const stream = createReadStream('./content/big.txt', {highWaterMark: 90000})

// stream.on('data', (result) => {
//     console.log(result)
// })

var http = require('http')
var fs = require('fs')

http
    .createServer(function (req, res) {
        const text = fs.readFileSync('./content/big.txt', 'utf8')
        res.end(text)
    })
    .listen(5000)