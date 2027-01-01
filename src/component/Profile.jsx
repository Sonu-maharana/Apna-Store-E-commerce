import React, { useState } from 'react'
import { CgProfile } from "react-icons/cg";
import { Link } from 'react-router-dom';
import { MdOutlineDensityMedium } from "react-icons/md";

const Profile = () => {

    let [btnBackgroung, setBtnBackgroung] = useState(false);

    let profileLogoCss = {
        fontSize: "25px"
    }

    let lodinCss = {
        padding: "10px",
        borderRadius: "20px",
        color: "#ffffff",
        background: btnBackgroung ? "#1369f4" : "#0b05c8",
        fontWeight: "bold"
    }

    return (
        <ul>
            <li>
                <Link to = "/product/login"  style={lodinCss} onMouseEnter={()=> setBtnBackgroung(true)} onMouseLeave={()=> setBtnBackgroung(false)}>LogIn</Link>

            </li>
            <li>
                <Link to = "/product/profiledata"><CgProfile style={profileLogoCss} /></Link>
            </li>
            <li>
                <Link to = "/product/manuToggle" ><MdOutlineDensityMedium /></Link>
            </li>
        </ul>
    )
}

export default Profile