import * as React from "react";
import Svg, {
    SvgProps,
    Path,
    G,
    Defs,
    ClipPath,
    Circle,
    Rect,
    Pattern,
    Use,
    Image,
    Mask,
    ForeignObject,
    LinearGradient,
    Stop,
    Ellipse,
    Line
} from "react-native-svg";
import { colors } from "../../constant";


const BackArrowIcon = (props) => {
    const fill = props.active ? props.active : "#1E9BFC";
    return (
        <Svg
            width={24}
            height={24}
            viewBox="0 0 24 24"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
            {...props}
        >
            <Path
                fillRule="evenodd"
                clipRule="evenodd"
                d="M15.466.571L4 12.04 15.182 23.22l2.82-2.819-8.365-8.363 8.649-8.649-2.82-2.819z"
                fill="#3C3C3C"
            />
        </Svg>
    );
};



const CartIcon = (props) => {
    const fill = props.active ? props.active : "#1E9BFC";
    return (
      <Svg width="25px" height="25px" viewBox="0 0 24 24" fill="#ffffff" >
<Path d="M2.08416 2.7512C2.22155 2.36044 2.6497 2.15503 3.04047 2.29242L3.34187 2.39838C3.95839 2.61511 4.48203 2.79919 4.89411 3.00139C5.33474 3.21759 5.71259 3.48393 5.99677 3.89979C6.27875 4.31243 6.39517 4.76515 6.4489 5.26153C6.47295 5.48373 6.48564 5.72967 6.49233 6H17.1305C18.8155 6 20.3323 6 20.7762 6.57708C21.2202 7.15417 21.0466 8.02369 20.6995 9.76275L20.1997 12.1875C19.8846 13.7164 19.727 14.4808 19.1753 14.9304C18.6236 15.38 17.8431 15.38 16.2821 15.38H10.9792C8.19028 15.38 6.79583 15.38 5.92943 14.4662C5.06302 13.5523 4.99979 12.5816 4.99979 9.64L4.99979 7.03832C4.99979 6.29837 4.99877 5.80316 4.95761 5.42295C4.91828 5.0596 4.84858 4.87818 4.75832 4.74609C4.67026 4.61723 4.53659 4.4968 4.23336 4.34802C3.91052 4.18961 3.47177 4.03406 2.80416 3.79934L2.54295 3.7075C2.15218 3.57012 1.94678 3.14197 2.08416 2.7512Z" fill="#ffffff"/>
<Path d="M7.5 18C8.32843 18 9 18.6716 9 19.5C9 20.3284 8.32843 21 7.5 21C6.67157 21 6 20.3284 6 19.5C6 18.6716 6.67157 18 7.5 18Z" fill="#ffffff"/>
<Path d="M16.5 18.0001C17.3284 18.0001 18 18.6716 18 19.5001C18 20.3285 17.3284 21.0001 16.5 21.0001C15.6716 21.0001 15 20.3285 15 19.5001C15 18.6716 15.6716 18.0001 16.5 18.0001Z" fill="#ffffff"/>
</Svg>
    );
};


const PlusIcon = (props) => {
    const fill = props.active ? props.active : "#1E9BFC";
    return (
  <Svg width="25px" height="25px" viewBox="0 0 24 24" fill="none" >
<Rect width="24" height="24" fill="white"/>
<Path fill-rule="evenodd" clip-rule="evenodd" d="M12 5C11.4477 5 11 5.44772 11 6V11H6C5.44772 11 5 11.4477 5 12C5 12.5523 5.44772 13 6 13H11V18C11 18.5523 11.4477 19 12 19C12.5523 19 13 18.5523 13 18V13H18C18.5523 13 19 12.5523 19 12C19 11.4477 18.5523 11 18 11H13V6C13 5.44772 12.5523 5 12 5Z" fill="#323232"/>
</Svg>
    );
};


const MinusIcon = (props) => {
    const fill = props.active ? props.active : "#1E9BFC";
    return (
 <Svg width="25px" height="25px" viewBox="0 0 24 24" fill="none" >
<Rect width="24" height="24" fill="white"/>
<Path fill-rule="evenodd" clip-rule="evenodd" d="M8 11C7.44772 11 7 11.4477 7 12C7 12.5523 7.44772 13 8 13H16C16.5523 13 17 12.5523 17 12C17 11.4477 16.5523 11 16 11H8Z" fill="#323232"/>
</Svg>
    );
};

const DeleteIcon = (props) => {
    const fill = props.active ? "#1E9BFC" : "none";
    return (
        <Svg width="30px" height="30px" viewBox="0 0 24 24" fill="#ffffff" {...props}>
            <Path d="M17 9L11 15M11 9L17 15M2.72 12.96L7.04 18.72C7.392 19.1893 7.568 19.424 7.79105 19.5932C7.9886 19.7432 8.21232 19.855 8.45077 19.9231C8.72 20 9.01334 20 9.6 20H17.2C18.8802 20 19.7202 20 20.362 19.673C20.9265 19.3854 21.3854 18.9265 21.673 18.362C22 17.7202 22 16.8802 22 15.2V8.8C22 7.11984 22 6.27976 21.673 5.63803C21.3854 5.07354 20.9265 4.6146 20.362 4.32698C19.7202 4 18.8802 4 17.2 4H9.6C9.01334 4 8.72 4 8.45077 4.07689C8.21232 4.14499 7.9886 4.25685 7.79105 4.40675C7.568 4.576 7.392 4.81067 7.04 5.28L2.72 11.04C2.46181 11.3843 2.33271 11.5564 2.28294 11.7454C2.23902 11.9123 2.23902 12.0877 2.28294 12.2546C2.33271 12.4436 2.46181 12.6157 2.72 12.96Z" stroke="#000000" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" />
        </Svg>

    );
};






export {
   
    BackArrowIcon,
    CartIcon,
    MinusIcon,
    PlusIcon,
    DeleteIcon
    
   
};
