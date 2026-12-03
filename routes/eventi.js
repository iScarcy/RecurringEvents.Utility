const express = require("express")
 
const router  = express.Router()

const rc = require('../config/RecurringEvents');
const formatDate = require('../functions/formatDate');

const formatEventDate = (event) => ({
    ...event,
    dateEvent: formatDate(event.dateEvent)
});

router.get("/",(req,res) => {
    
    let eventi = [...rc.events];
    let allEvents = eventi;
    res.status(200).json(allEvents.sort((a,b) => {
        var dateA = new Date(a.dateEvent);
        var dateB = new Date(b.dateEvent);
        return dateA.getDate() - dateB.getDate();
    }).map(formatEventDate));
    
});

router.get("/today",(req,res) => {
    
    let eventi = [...rc.events];
    let allEvents = eventi;
    var oggiDT = new Date();
    var mese = oggiDT.getMonth()+1;
    var day = oggiDT.getDate();
    var search = false
    console.log(oggiDT)
   
    eventi = eventi.filter((evento) => {
    
    var dateDT = new Date(evento.dateEvent);
    var evento_mese     = dateDT.getMonth()+1;
    var evento_giorno = dateDT.getDate();
    if(evento_giorno == day && evento_mese == mese)
    {
        return evento.data;
    } 
        
    });
    
    res.status(200).json(eventi.sort((a,b) => {
        var dateA = new Date(a.dateEvent);
        var dateB = new Date(b.dateEvent);
        return dateA.getDate() - dateB.getDate();
    }).map(formatEventDate));
    
});

router.get("/today/:date",(req,res) => {
    
    const {date} = req.params;
    

    let eventi = [...rc.events];
   
    var todayDT = new Date(date);
    var mese = todayDT.getMonth()+1;
    var day = todayDT.getDate();
    
    eventi = eventi.filter((evento) => {
    
        var dateDT = new Date(evento.dateEvent);
        
        var evento_mese     = dateDT.getMonth()+1;
        var evento_giorno = dateDT.getDate();
        if(evento_giorno == day && evento_mese == mese)
        {
            
            return evento.dateEvent;
        } 
        
    });
     
    res.status(200).json(eventi.sort((a,b) => {
        var dateA = new Date(a.dateEvent);
        var dateB = new Date(b.dateEvent);
        return dateA.getDate() - dateB.getDate();
    }).map(formatEventDate));
    
});

router.get("/month/:date",(req,res) => {
    
    const {date} = req.params;
    console.log("date:"+date) ;

    let eventi = [...rc.events];
   
    var todayDT = new Date(date);
    var mese = todayDT.getMonth()+1;
    
    eventi = eventi.filter((evento) => {
    
    var dateDT = new Date(evento.dateEvent);
    var evento_mese     = dateDT.getMonth()+1;
    if(evento_mese == mese)
    {
        return evento.dateEvent;
    } 
        
    });
     
    res.status(200).json(eventi.sort((a,b) => {
        var dateA = new Date(a.dateEvent);
        var dateB = new Date(b.dateEvent);
        return dateA.getDate() - dateB.getDate();
    }).map(formatEventDate));
    
});

/*
router.get("/fetch",(req,res) => {
    var request = require ('request')
    var fs = require('fs');

    request ({
        url: 'http://192.168.1.83:5071/api/event/',
        json: true
    }, (error, response, body) => {
        if(!error && response.statusCode === 200){
            var events = new Array();
            for (const key in body) {
                  events.push(new RecurringEvent(body[key]["type"],body[key]["date"],body[key]["description"]));
            }
            var jsonArray = JSON.parse(JSON.stringify(events))

            fs.writeFile("RecurringEventSource.js", JSON.stringify(events), function(err) {
                if (err) {
                    console.log(err);
                }
            });

             res.status(200).json(jsonArray)
            }
        })
});

*/

module.exports = router