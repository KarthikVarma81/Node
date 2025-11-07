const http = require("http");

const server = http.createServer((req, res) => {
    res.writeHead(200);
    res.write("Response from Node server..")
    res.end()
})

server.listen(3000, () => {
    console.log("Server Started!")
})