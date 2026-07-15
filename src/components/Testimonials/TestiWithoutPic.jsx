import React from "react";
import divider from "../../assets/Testimonials/testi-divider-ico.png"
import dottedPattern from "../../assets/Testimonials/testi-dotted-pattern.png"


export default function TestiWithoutPic({brandLogo}){
    
    return(
        <div className="testimonials without-profpic">
            <div className="testi-wrapper">
                <div className="testi-content">
                    <img src={brandLogo} className="brand-logo" />
                    <img src={dottedPattern} className="dotted-pattern" />
                    <div className="text-container">
                        <p className="person-quote">“Lorem ipsum dolor sit amet consectetur adipisicing elit. Nemo expedita voluptas culpa sapiente alias molestiae. Numquam corrupti in laborum sed rerum et corporis.”</p>
                        <div className="person-info">
                            <p className="person-name">Mary Andersons</p>
                            <img src={divider} className="divider" />
                            <p className="person-title">Workcation, CTO</p>
                    </div>
                    </div>
                </div>
            </div>
        </div>
    )
}