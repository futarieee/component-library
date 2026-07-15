import React from "react";
import "./TwoRow.css"

export default function TwoRow({children, title, upTitle, downTitle}){
    return (
        <section className="two-row-section">
            <h2 className="section-title">{title}</h2>
            <div className="components-container">
                <div className="row-up">
                    <div className="row-header">{upTitle}</div>
                    <div className="row-content">{children[0]}</div>
                </div>
                <div className="row-down">
                    <div className="row-header">{downTitle}</div>
                    <div className="row-content">{children[1]}</div>
                </div>
            </div>
        </section>
    )
}