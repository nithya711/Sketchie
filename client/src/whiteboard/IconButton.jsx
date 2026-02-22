import { useDispatch, useSelector } from "react-redux";

import { setToolType, setElements } from "./whiteboardSlice";
import { emitClearWhiteboard } from "../socket/socket.js";

const IconButton = ({ src, type, isEraser }) => {
    const dispatch = useDispatch();

    const selectedToolType = useSelector( (state) => state.whiteboard.tool );
    
    const handleToolChange = () => {
        dispatch(setToolType(type));
    };

    const handleClearCanvas = () => {
        dispatch(setElements([]));
        emitClearWhiteboard();
    };

    return (
        //  onClick={isEraser ? handleClearCanvas : handleToolChange}
        //  className={ selectedToolType === type ? "menu_button_active" : "menu_button" } >
        // <button className="menu_button">
        //     <img width="80%" height="80%" src={ src }/>
        // </button>
        <button
            onClick={isEraser ? handleClearCanvas : handleToolChange}
            className={ selectedToolType === type ? "menu_button_active" : "menu_button" }>
            <img width="80%" height="80%" src={ src }/>
        </button>
    );
};

export default IconButton