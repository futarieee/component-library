import React from "react";
import "./NavigationMenu.css"
import { Icon } from "@iconify/react"

export default function NavigationMenu(){
    const [showHeader, setShowHeader] = React.useState(true);
    
    // Header micro-interaction
    React.useEffect(() => {
        let lastScrollY = window.scrollY;

        function handleScroll() {
        const currentScrollY = window.scrollY;

        if (currentScrollY > lastScrollY) {
            // scrolling down
            setShowHeader(false);
        } else {
            // scrolling up
            setShowHeader(true);
        }

        lastScrollY = currentScrollY;
        }

        window.addEventListener("scroll", handleScroll);

    return () => {
      window.removeEventListener("scroll", handleScroll);
    };
    }, []);

    // Window Width Listener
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
        <header className={showHeader ? "show" : "hide"}>
            <div className="header-container">
                <div className="web-logo">
                    <Icon className="logo-icon" icon="fluent:library-24-filled" width={24} />
                    <h1>Component Library</h1>
                </div>
                <nav>
                    <ul>
                        <li><a href="#badges">Badges</a></li>
                        <li><a href="#banners">Banners</a></li>
                        <li><a href="#cards">Cards</a></li>
                        <li><a href="#testimonials">Testimonials</a></li>
                        <li><a href="#tooltip">Tooltip</a></li>
                        <li><a href="#toast">Toast</a></li>
                    </ul>
                </nav>
                <div className="button-group">
                    <a className="button" href="https://github.com/futarieee" target="_blank" rel="noopener noreferrer">
                        {isMobile ? "GitHub" : "GitHub Profile"}
                        <Icon icon="eva:diagonal-arrow-right-up-fill" width={18}/>
                    </a>
                    <a className="button" href="#footer">About</a>
                </div>
            </div>
        </header>
    )
}

