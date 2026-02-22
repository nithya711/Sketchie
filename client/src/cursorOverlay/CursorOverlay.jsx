import { useSelector } from "react-redux";
import cursorIcon from "../resources/icons/selection.svg";

const CursorOverlay = () => {
    const cursors = useSelector((state) => state.cursor.cursors);
    
    return (
       <>
         { cursors.map((cursor) => 
                    (<img src={cursorIcon}
                          key={cursor.userId} 
                          className="cursor" 
                          style={{ position: "absolute", left: cursor.x, top: cursor.y, width: "30px" }} 
                          />)) }
       </>
    )
};

export default CursorOverlay