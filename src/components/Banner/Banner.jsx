import React from "react";
import { Icon } from "@iconify/react"

export default function Banner({children, icon, color, title, description}){
    return(
        <div className={`banner banner-${color}`}>
            <img src={icon} />
            <div className="text-container">
                <p className="ban-title">
                    {title}
                </p>
                {description && (
                    <p className="ban-desc">
                        {description}
                    </p>
                )}
            </div>
        </div>
    )
}