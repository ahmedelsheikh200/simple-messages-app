const express = require('express')
const app = express()
const port = 3000 ;
const path = require('path')
const bodyParser = require('body-parser');


const mainRouter = require ('./routes/index')
const newRouter = require ('./routes/new')

app.set('view engine', 'ejs')
app.set('views', 'views')


app.use(express.static(path.join(__dirname, 'public')));
 app.use(bodyParser.urlencoded({ extended: true }));


app.use(mainRouter);
app.use('/new',newRouter);





app.listen(port , ()=>{
    console.log ( `The app running on server ${port}`)
})
