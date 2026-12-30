import { Link } from "react-router-dom";
import style from "./navbar.module.css"
import Profile from "./Profile";
import Cart from "./Cart";
import Logo from "./Logo";

const Navbar = () => {
    return (
        <div className={style.navbar}>
            <div>
                <ul>
                    <li>
                        <Link to="/">Home</Link>
                    </li>
                    <li>
                        <Link to="/aboutUs">About Us</Link>
                    </li>
                    <li>
                        <Link to="/contactUs">Contact Us</Link>
                    </li>
                    <li>
                        <Link to="/product">Products</Link>
                    </li>
                </ul>
            </div>
            <div>
                <Cart />
            </div>
            <div>
                <Profile />
            </div>

        </div>
    )
}

export default Navbar;