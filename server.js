const express = require('express');
const http = require('http');
const { Server } = require('socket.io');

const app = express();
const server = http.createServer(app);
const io = new Server(server);

app.use(express.static('public'));

io.on('connection', (socket) => {
    console.log('A ghost entered the chat...');

    socket.on('chat message', (data) => {
        // Broadcast the message to everyone
        io.emit('chat message', data);

        // Send the count to everyone when someone joins or leaves
io.emit('user count', io.engine.clientsCount);

socket.on('disconnect', () => {
    io.emit('user count', io.engine.clientsCount);
});

        // The Self-Destruct Logic:
        // Tell all clients to delete this specific message after 60 seconds
        setTimeout(() => {
            io.emit('delete message', data.id);
        }, 60000); 
    });

    socket.on('disconnect', () => {
        console.log('A ghost vanished.');
    });
});

const PORT = 3000;
server.listen(PORT, () => {
    console.log(`Ghost Server haunted at http://localhost:${PORT}`);
});