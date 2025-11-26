var http = require ('http');

 http.createServer(function (req, res) {
    res.write('This is the output of the code');
    res.end();
}).listen(8080);