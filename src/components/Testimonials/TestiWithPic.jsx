import React from "react";

import quoteIco from "../../assets/Testimonials/testi-quote-ico.png"

export default function TestiWithPic({profilePicture}){
    return(
        <div className="testimonials with-profpic">
            <div className="testi-content">
                <img src={profilePicture} className="person-profpic" />
                <div className="text-container">
                    <img src={quoteIco} className="quote-icon" />
                    <p className="person-quote">Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed urna nulla vitae laoreet augue. Amet feugiat est integer dolor auctor adipiscing nunc urna, sit. </p>
                    <div className="person-info">
                        <p className="person-name">Mary Andersons</p>
                        <p className="person-title">Workcation, CTO</p>
                    </div>
                </div>
            </div>
        </div>
    )
}