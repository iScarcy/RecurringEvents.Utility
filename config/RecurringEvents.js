var fs = require('fs');
var events = JSON.parse(fs.readFileSync('EventSource.json', 'utf8'));

module.exports = {events}
