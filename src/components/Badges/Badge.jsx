import React from "react";

export default function Badge({children, color, variant}){
    return(
        <span className={`badge badge-${color} badge-${variant}`}>
            {children}
        </span>
    )
}