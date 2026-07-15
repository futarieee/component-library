import React from "react";
import "./TwoCol.css"

export default function TwoCol({children, title, leftTitle, rightTitle}){
    return (
        <section className="two-col-section">
            <h2 className="section-title">{title}</h2>
            <div className="components-container">
                <div className="col-left">
                    <div className="column-header">{leftTitle}</div>
                    <div className="column-content">{children[0]}</div>
                </div>
                <div className="col-right">
                    <div className="column-header">{rightTitle}</div>
                    <div className="column-content">{children[1]}</div>
                </div>
            </div>
        </section>
    )
}