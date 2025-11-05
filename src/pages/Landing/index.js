import React from 'react';
import Header from "../../components/header/Header";
import Greeting from "../../containers/greeting/Greeting";
import TopButton from "../../components/topButton/TopButton";
import { chosenTheme } from "../../theme";
import NavBar from "../../components/navbar";
import "./index.css";

export default function Landing() {
    return(
        <div>
            <h1>Welcome</h1>
            <NavBar />
        </div>
    );
}