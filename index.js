require('dotenv').config()
const express = require('express')
const morgan = require('morgan')
const cors = require('cors')
const Person = require('./models/person')

const app = express()

app.use(express.json())
app.use(cors())
app.use(express.static('dist'))

morgan.token('body', function (req, res) { return JSON.stringify(req.body) })

app.use(morgan(':method :url :status :response-time ms - :res[content-length] :body'))

// app.get('/', (request, response) => {
//   response.send('<h1>Hello World!</h1>')
// })

// app.get('/info', (request, response) => {
//   let number = persons.length
//   let fecha = new Date(Date.now())
//   response.send(`<p>Phonebook has info for ${number} persons</p><p>${fecha}</p>`)
// })

app.get('/api/persons', (request, response) => {
  Person.find({}).then(persons => {
    console.log(persons)
    response.json(persons)
  })
})

app.get('/api/persons/:id', (request, response) => {
  Person.findById(request.params.id).then(person => {
    console.log(person)
    response.json(person)
  })
})

app.post('/api/persons', (request, response) => {
  const body = request.body
  // console.log('TIPO:', typeof body)
  // console.log('BODY:', body)
  // console.log('STRINGIFY:', JSON.stringify(body))
  // const names = persons.map(person => person.name)

  if (!body.name) {
    return response.status(400).json({
      error: 'Name missing'
    })
  }
  if (!body.number) {
    return response.status(400).json({
      error: 'Number missing'
    })
  }
  // if (names.includes(body.name)) {
  //   return response.status(400).json({
  //     error: 'Name must be unique'
  //   })
  // }

  const person = new Person({
    name: body.name,
    number: body.number,
  })

  person.save().then(savedPerson => {
    response.json(savedPerson)
  })
})

const PORT = process.env.PORT || 3001
app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`)
})