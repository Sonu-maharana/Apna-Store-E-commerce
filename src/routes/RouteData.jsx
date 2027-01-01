import { createBrowserRouter } from "react-router-dom";
import App from "../App";
import Home from "../pages/Home";
import AboutUs from "../pages/AboutUs";
import ContactUs from "../pages/ContactUs";
import Products from "../pages/Products";
import WomenProduct from "../pages/product/WomenProduct";
import KidesProducts from "../pages/product/KidesProducts";
import MansProducts from "../pages/product/MansProducts";
import LogIn from "../component/LogIn";
import ProfileData from "../component/ProfileData";
import Footer from "../component/Footer";
import PrivacyPolicy from "../component/turmAndPolocy/PrivacyPolicy";
import CartDisplay from "../component/cartDisplay/CartDisplay";
import SingleProduct from "../pages/product/SingleProduct";
import Payment from "../component/payment/Payment";
import UpdateCartData from "../component/updateCartData/UpdateCartData";
import ManuToggle from "../component/manuToggle/ManuToggle";
import Wishlist from "../component/manuToggle/manuPages/Wishlist";



const RouteData = createBrowserRouter([
    {
        element: <App />,
        path: "/",
        children: [
            {
                index: true,
                element: <Home />
            },
            {
                element: <AboutUs />,
                path: "/aboutUs"
            },
            {
                element: <ContactUs />,
                path: "/contactUs"
            },
            {
                element: <Products />,
                path: "/product",
                children: [
                    {
                        index: true,
                        element: <WomenProduct />
                    },
                    {
                        element: <KidesProducts />,
                        path: "/product/kides",
                        children: [
                            {
                                element: <UpdateCartData />,
                                path: "/product/kides/updataCartData/:id"
                            }
                        ]
                    },
                    {
                        index: true,
                        element: <MansProducts />,
                        path: "/product/man"
                    },
                    {
                        element: <LogIn />,
                        path: "/product/login"
                    },
                    {
                        element: <ProfileData />,
                        path: "/product/profiledata"
                    },
                    {
                        element: <ManuToggle />,
                        path: "/product/manuToggle",
                    },
                    {
                        element: <Wishlist />,
                        path: "/product/manuToggle/wishList"
                    }
                ]
            },
            {
                element: <CartDisplay />,
                path: "/node_modulescart/display",
                children: [
                    {
                        element: <Payment />,
                        path: "/node_modulescart/display/payment"
                    }
                ]
            },
            {
                element: <Footer />,
                path: "/footer",
            },
            {
                element: <PrivacyPolicy />,
                path: "/footer/privacyPolocy"
            },
            {
                element: <SingleProduct />,
                path: "/singleProduct/:id"
            }
        ]
    }
])

export default RouteData;