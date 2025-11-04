const EventEmitter = require('events')

const customEmitter = new EventEmitter()


customEmitter.on('response', (name, id) => {
    console.log(`data recieved ${name} ${id}`)
})

customEmitter.on('response', (name) => {
    console.log(`Somrthing other logic here ${name}`)
})

customEmitter.emit('response', 'prash', 21) 
