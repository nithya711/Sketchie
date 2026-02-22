import express from "express";
import http from "http";
import cors from "cors";
import { Server } from "socket.io";

const app = express();
const server = http.createServer(app);

app.use(cors());

let elements = [];

const io = new Server(server, {
    cors: {
        origin: "*",
        methods: ["GET", "POST"],
    },
});

io.on("connection", (socket) => {
    console.log("A user connected");
    io.to(socket.id).emit("whiteboard-state", elements); 
    
    socket.on("element-update", (elementData) => {
        updateElementInElements(elementData);
        socket.broadcast.emit("element-update", elementData);
    });

    socket.on("whiteboard-clear", () => {
        elements = [];
        socket.broadcast.emit("whiteboard-clear");
    });

    socket.on("cursor-position", (cursorData) => {
        socket.broadcast.emit("cursor-position", { ...cursorData, userId: socket.id });        
    });

    socket.on("disconnect", () => {
        socket.boradcast.emit("user-disconnected", socket.id);
    });
});

app.get("/", (req, res) => {
    res.send("Hello from the server");
});

const PORT = process.env.PORT || 3000;

server.listen(PORT, () => {
    console.log("Server running on port : ", PORT);
});

const updateElementInElements = (elementData) => {
    const index = elements.findIndex((element) => element.id === elementData.id);
    if(index === -1) return elements.push(elementData);
    elements[index] = elementData;
};
