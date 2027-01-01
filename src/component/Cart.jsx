import React, { useContext } from 'react'
import { BsCart4 } from "react-icons/bs";
import { cartContect } from '../context/CartContextProvider';
import { Link } from 'react-router-dom';

const Cart = () => {

    let {cartData} = useContext(cartContect);

    let cartCss = {
        color: "#ffff",
        cursor: "pointer",
        fontSize: "23px",
    }

    let cartSup = {
        color: "#ff2a2a",
        padding: "2px 4px",
        fontWaight: "bold",
        fontSize: "15px",
        fontFamily: "Arial",    
        backgroundColor: "#ffff",
        borderRadius: "30%",
    }
  return (
    <div >
        <ul>
            <li>
                <Link to="/node_modulescart/display"><BsCart4 style={cartCss}/><sup style={cartSup}>{cartData.length}</sup></Link>
            </li>
        </ul>
    </div>
  )
}

export default Cart