var fs = require('fs');

fs.appendFile('Text.txt', ' This is another message from the Node fILE', function (err) {if (err) throw err; console.log('Saved!');

});

