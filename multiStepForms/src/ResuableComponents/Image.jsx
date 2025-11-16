import React from "react";
import { useState } from "react";

function Image({
    src, 
    alt="image",
    onClick,
    width,
    height,
    className,
    fallbacksrc,
   

})
{
    const [imgSrc,setImgSrc]=useState(false);

    const handleError=()=>{
        if(fallback){ setImgSrc(fallbacksrc)} 
        else
        {console.error("image failled to load",src); }
    };

    return(
        <img
        src={imgSrc || src}
        alt={alt}
        onClick={onClick}
        width={width}
        height={height}
        className={className}
        onError={handleError}
        />
    );
}
export default Image;






    
