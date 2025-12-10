const express = require('express')
const cors = require('cors')
const routes = require('./routes')

const app = express()
app.use(cors())
app.use('/', routes)

let server = app.listen(process.env.PORT || 3000, () => {
  console.log("Express server running on port", server.address().port)
})
