import { useEffect } from "react";

import { connectWithSocket } from "./socket/socket.js";

import Whiteboard from "./whiteboard/Whiteboard.jsx";
import CursorOverlay from "./cursorOverlay/CursorOverlay.jsx";

function App() {
  useEffect(() => {
    connectWithSocket();
  }, []);

  return (
    <div>
      <Whiteboard/>
      <CursorOverlay/>
    </div>
  );
}

export default App
