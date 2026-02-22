import IconButton from "./IconButton.jsx";
import rectangleIcon from "../resources/icons/rectangle.svg";
import lineIcon from "../resources/icons/line.svg";
import eraserIcon from "../resources/icons/eraser.svg";
import pencilIcon from "../resources/icons/pencil.svg";
import textIcon from "../resources/icons/text.svg";
import selectionIcon from "../resources/icons/selection.svg";
import { toolTypes } from "../constants";

const Menu = () => {
    return (
        <div className="menu_container">
            <IconButton src={rectangleIcon} type={toolTypes.RECTANGLE} />
            <IconButton src={lineIcon} type={toolTypes.LINE} />
            <IconButton src={eraserIcon} isEraser />
            <IconButton src={pencilIcon} type={toolTypes.PENCIL} />
            <IconButton src={textIcon} type={toolTypes.TEXT} />
            <IconButton src={selectionIcon} type={toolTypes.SELECTION} />
        </div>
    );
}

export default Menu