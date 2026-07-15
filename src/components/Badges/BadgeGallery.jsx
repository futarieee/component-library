import React from "react";
import Badge from "./Badge"
import "./BadgeStyle.css"

const colors = [
    "gray",
    "red",
    "yellow",
    "green",
    "blue",
    "violet",
    "purple",
    "pink",
];

export default function BadgeGallery({variant}){
    return(
        <div className="badge-container" id="badges">
            {colors.map( color => (
                <Badge key={color} color={color} variant={variant}>
                    Badge
                </Badge>
            ))}
        </div>
    )
}