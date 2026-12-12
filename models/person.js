require('dotenv').config()
const mongoose = require('mongoose')

mongoose.set('strictQuery', false)

const url = process.env.MONGODB_URI

mongoose.connect(url, { family: 4 })
    .then(result => {
        console.log('connected to MongoDB')
    })
    .catch(error => {
        console.log('error connecting to MongoDB:', error.message)
    })

const personSchema = new mongoose.Schema({
    name: String,
    number: String,
})

const Person = mongoose.model('Person', personSchema)

personSchema.set('toJSON', {
    transform: (document, returnedObjet) => {
        returnedObjet.id = returnedObjet._id.toString()
        delete returnedObjet._id
        delete returnedObjet.__v
    }
})

module.exports = mongoose.model('Person', personSchema)

// if (process.argv.length === 3) {
//     Person.find({}).then(result => {
//         console.log('phonebook')
//         result.forEach(person => {
//             console.log(person.name, person.number)
//         })
//         mongoose.connection.close()
//     })
// }

// const person = new Person({})

// if (process.argv.length === 5) {
//     person.name = process.argv[3],
//         person.number = process.argv[4],
//         person.save().then(result => {
//             console.log(`added ${person.name} number ${person.number} to phonebook`)
//             mongoose.connection.close()
//         })
// }