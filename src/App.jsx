import React from "react";
// LAYOUT
import NavigationMenu from "./components/NavigationMenu/NavigationMenu";
import Footer from "./components/Footer/Footer";
import TwoCol from "./layouts/TwoCol/TwoCol"
import TwoRow from "./layouts/TwoRow/TwoRow"

// COMPONENT
import BadgeGallery from "./components/Badges/BadgeGallery"
import BannerGallery from "./components/Banner/BannerGallery"
import Cards from "./components/Cards/Cards"
import Testimonials from "./components/Testimonials/Testimonials"

// TESTI COMPONENT ASSETS IMPORT
import desktopProfPic from "./assets/Testimonials/testi-personProfPic-dsktp.png"
import workationLogo from "./assets/Testimonials/testi-workcation-brand-logo.png"


export default function App(){
  return(
    <>
      <NavigationMenu />
      <main>

        <TwoCol 
          title="Badges"
          leftTitle="Square"
          rightTitle="Pill"
        >
          <BadgeGallery variant="square" />
          <BadgeGallery variant="pill" />
        </TwoCol>

        <TwoCol 
          title="Banners"
          leftTitle="Multi Line"
          rightTitle="Single Line"
        >
          <BannerGallery toggleDesc={true} />
          <BannerGallery toggleDesc={false} />
        </TwoCol>

        <TwoCol 
          title="Card"
          leftTitle="Multi Line"
          rightTitle="Single Line"
        >
          <Cards isHovered={false}/>
          <Cards isHovered={true}/>
        </TwoCol>

        <TwoRow 
          title="Testimonials"
          upTitle="With Picture"
          downTitle="Without Picture"
        >
          <Testimonials
            profilePicture = {desktopProfPic} />
          <Testimonials
            brandLogo = {workationLogo} />
        </TwoRow>

      </main>
      <Footer />
    </>
  )
}