import { io } from "socket.io-client";
import { store } from "../store/store.js";
import { setElements, updateElement } from "../whiteboard/whiteboardSlice.js";
import { updateCursorPosition, removeCursorPosition } from "../cursorOverlay/cursorSlice.js";

let socket;
export const connectWithSocket = () => {
    socket = io("http://localhost:3000");
    socket.on("connect", () => {
        console.log("Connected to socket server");
    });

    socket.on("whiteboard-state", (elements) => {
        store.dispatch(setElements(elements));
    });

    socket.on("element-update", (elementData) => {
        store.dispatch(updateElement(elementData));
    });

    socket.on("whiteboard-clear", () => {
        store.dispatch(setElements([]));
    });

    socket.on("cursor-position", (cursorData) => {
        store.dispatch(updateCursorPosition(cursorData));
    });

    socket.on("user-disconnected", (disconnectedUserId) => {
        store.dispatch(removeCursorPosition(disconnectedUserId));
    });
};

export const emitElementUpdate = (elementData) => {
    socket.emit("element-update", elementData);
};

export const emitClearWhiteboard = () => {
    socket.emit("whiteboard-clear");
};

export const emitCursorPosition = (cursorData) => {
    socket.emit("cursor-position", cursorData);
};