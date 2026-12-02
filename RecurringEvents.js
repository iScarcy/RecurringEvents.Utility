var fs = require('fs');
var events = JSON.parse(fs.readFileSync('EventSource.js', 'utf8'));

module.exports = {events}
