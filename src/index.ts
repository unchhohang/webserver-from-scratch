import * as net from "net";
import { newConn } from "./connection.js";


let server = net.createServer();

server.on('connection', newConn);
server.on('error', (err: Error) => { throw err; });

server.listen({host: '127.0.0.1', port: 1234});


