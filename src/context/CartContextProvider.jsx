import { createContext, useState } from "react";
import { Base_url } from "../Uitilies";




export let cartContect = createContext();

const CartContextProvider = ({ children }) => {

    let [cartData, setCartData] = useState([]);
    let [totalAmount, setTotaAmount] = useState(0);

    let cartHandle = (data) => {
        let sumOfTotal = totalAmount + data.price;
        setTotaAmount(sumOfTotal)
        setCartData((previousCart) => [...previousCart, data]);
        alert(`${data.title} is added to your cart`);
        console.log(`${data.title} is added to your cart`);
    }

    let filterCart = (data) => {
        let subOfTotal = totalAmount - data.price;
        setTotaAmount(subOfTotal)
        let cartFilter = cartData.filter((product) => product.id != data.id);
        setCartData(cartFilter);
        alert(`Arr you sure you want to remove the ${data.title} from your cart`)
        console.log(`${data.title} is removed from your cart`);
    }

    let [details, setDetails] = useState({
        status: null,
        products: null,
        message: null
    });

    let { status, products, message } = details;

    let addProduct = async (productData) => {
        try {
            let response = await fetch(`${Base_url}/products`, {
                method: "POST",
                headers: {
                    "content-type": "application/json"
                },
                body: JSON.stringify(productData),
            });
            console.log(response);
            setDetails({ ...details, status: response.status, message: "Product Added successfuly" });
        }
        catch (error) {
            console.log(error.message);
            setDetails({ ...details, message: error.message });
        }
    }

    let fetchProduct = async () => {
        try {
            let response = await fetch(`${Base_url}/products`);
            let responceData = await response.json();
            setDetails({ ...details, products: responceData });
        }
        catch (error) {
            setDetails({ ...details, message: error.message });
        }
    }

    let deleteProduct = async (id) => {
        try {
            let responce = await fetch(`${Base_url}/products/${id}`, {
                method: "DELETE",
            });
            console.log(responce);
            setDetails({ ...details, status: responce.status });
        }
        catch (error) {
            setDetails({ ...details, message: error.message });
        }
    }

    let handleStatusAndMessage = () => {
        setDetails({ ...details, status: null, message: null });
    }

    let editProduct = async (productData) => {
        try {
            let response = await fetch(`${Base_url}/products${id}`, {
                method: "PUT",
                headers: {
                    "content-type": "application/json"
                },
                body: JSON.stringify(productData),
            });
            console.log(response);
            setDetails({ ...details, status: response.status, message: "Product edited successfuly" });
        }
        catch (error) {
            console.log(error.message);
            setDetails({ ...details, message: error.message });
        }
    }

    let addUserMessage = async (userMessage) => {
        try {
            let response = await fetch(`${Base_url}/userMessage`, {
                method: "POST",
                headers: {
                    "content-type": "application/json"
                },
                body: JSON.stringify(userMessage),
            });
            console.log(response);
            setDetails({ ...details, status: response.status, message: "Product Added successfuly" });
        }
        catch (error) {
            console.log(error.message);
            setDetails({ ...details, message: error.message });
        }
    }

    return (
        <cartContect.Provider value={{
            cartData,
            cartHandle,
            filterCart,
            totalAmount,
            addProduct,
            handleStatusAndMessage,
            status,
            products,
            message,
            fetchProduct,
            deleteProduct,
            editProduct,
            addUserMessage
        }}>
            {children}
        </cartContect.Provider>
    )
}

export default CartContextProvider;