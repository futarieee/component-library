import React from "react";
import "./Testimonials.css"
import TestiWithPic from "./TestiWithPic"
import Card from "../Cards/Cards";
import TestiWithoutPic from "./TestiWithoutPic"

export default function Testimonials({profilePicture, brandLogo}){
    const TestiCard = profilePicture ? TestiWithPic : TestiWithoutPic

    return (
        <div className="testimonials-container" id="testimonials">
            <TestiCard
                profilePicture={profilePicture}
                brandLogo={brandLogo}
            />
        </div>
    )
}

