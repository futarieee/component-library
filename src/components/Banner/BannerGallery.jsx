import React from "react";
import Banner from "./Banner"
import "./BannerStyle.css"
import { Icon } from "@iconify/react"

import IcoGreen from "../../assets/BannersIcon/green.png"
import IcoYellow from "../../assets/BannersIcon/yellow.png"
import IcoRed from "../../assets/BannersIcon/red.png"
import IcoBlue from "../../assets/BannersIcon/blue.png"


const bannerElements = [
    {
        icon: IcoGreen,
        color: "green",
        title: "Congratulations!",
        description: "Lorem ipsum dolor sit amet consectetur adipisicing elit. Aliquid pariatur, ipsum similique veniam."
    },
    {
        icon: IcoYellow,
        color: "yellow",
        title: "Attention",
        description: "Lorem ipsum dolor sit amet consectetur adipisicing elit. Aliquid pariatur, ipsum similique veniam quo totam eius aperiam dolorum."
    },
    {
        icon: IcoRed,
        color: "red",
        title: "There is a problem with your application",
        description: "Lorem ipsum dolor sit amet consectetur adipisicing elit. Aliquid pariatur, ipsum similique veniam quo totam eius aperiam dolorum."
    },
    {
        icon: IcoBlue,
        color: "blue",
        title: "Update available",
        description: "Lorem ipsum dolor sit amet consectetur adipisicing elit. Aliquid pariatur, ipsum similique veniam."
    },
];

export default function BannerGallery({toggleDesc}){

    return(
        <div className="banner-container" id="banners">
            {bannerElements.map( ({icon, color, title, description}) => (
                <Banner
                    key={color}
                    icon={icon}
                    color={color}
                    title={title}
                    description={toggleDesc && description}
                />
            ))}
        </div>
    )
}
