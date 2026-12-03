 

const express = require('express');
const rc = require('./config/RecurringEvents');

const eventsRouter = require('./routes/eventi');
 
const cors = require('cors');

const { startEventiConsumer } =
    require('./consumers/eventi.consumer');
 
startEventiConsumer();

var app = express();

app.use(cors());
 

app.use(express.json());

app.use('/api/eventi', eventsRouter)

app.get("/api/compleanni",(req,res) => {
    let birthdays = [...rc.events];
    birthdays = birthdays.filter((birthday)=>{
            return birthday.eventType == 1
    })
    res.status(200).json(birthdays);
});

app.get("/api/onomastici",(req,res) => {
    let namedays = [...rc.events];
    namedays = namedays.filter((namedays)=>{
            return namedays.eventType == 2
    })
    res.status(200).json(namedays);
});

 
app.listen(3002);