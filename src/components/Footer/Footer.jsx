import React from "react";
import "./Footer.css"
import { Icon } from "@iconify/react"

export default function Footer(){
    const [windowWidth, setWindowWidth] = React.useState(window.innerWidth)
    const isMobile = windowWidth <= 767

    React.useEffect( ()=> {
        function handleResize() {
            setWindowWidth(window.innerWidth);
        }

        window.addEventListener("resize", handleResize);

        return () => {
            window.removeEventListener("resize", handleResize);
        };
    }, [] )

    return(
        <footer id="footer">
            <div className="footer-container">
                <div className="text-container">
                    <div className="title-group">
                        <Icon icon="fluent:library-24-filled" width={24} />
                        <h2>Component Library</h2>
                    </div>
                    <p>A Solo Project done to demonstrate React Component skill. Landing Page design & Web development by FelikaAU -- A UI/UX Designer curious about Front-End Development</p>
                    <p>@2026 - Dev by <span><a href="https://www.linkedin.com/in/felika-audesya-utari/" target="_blank" rel="noopener noreferrer">Felika A Utari</a></span>
                    </p>
                </div>
                {isMobile && <hr />}
                <div className="button-group">
                    <a className="button" href="https://www.linkedin.com/in/felika-audesya-utari/" target="_blank" rel="noopener noreferrer" >
                        <span>{isMobile ? "LinkedIn" : "Connect on LinkedIn"}</span>
                        <Icon icon="eva:diagonal-arrow-right-up-fill" width={18}/>
                    </a>
                    <a className="button" href="https://www.behance.net/felikaaudesyautari" target="_blank" rel="noopener noreferrer" >
                        <span>{isMobile ? "Behance" : "Connect on Behance"}</span>
                        <Icon icon="eva:diagonal-arrow-right-up-fill" width={18}/>
                    </a>
                </div>
            </div>
        </footer>
    )
}