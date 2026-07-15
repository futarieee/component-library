import React from "react";
import "./Cards.css"
import BrandIcon from "../../assets/CardIcon/card-brand-icon.png"

export default function Card({isHovered}){
    // const [isHovered, setIsHovered] = React.useState(false)

    return(
        <div
            className="card-container" id="cards"
            // onMouseEnter={()=> setIsHovered(true)}
            // onMouseLeave={()=> setIsHovered(false)}
        >
            <div className="card" >
                <div className= {`card-content ${isHovered && "hover"}`}>
                    <img src={BrandIcon} />
                    <div className="text-container">
                        <h3>Easy Deployment</h3>
                        <p>Ac tincidunt sapien vehicula erat auctor pellentesque rhoncus. Et magna sit morbi lobortis.</p>
                    </div>
                </div>
            </div>
        </div>
    )
}