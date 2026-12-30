import { createRoot } from "react-dom/client";
import { RouterProvider } from "react-router-dom";
import RouteData from "./routes/RouteData";
import App from "./App";
import CartContextProvider from "./context/CartContextProvider";


createRoot(document.getElementById("root")).render(
    <CartContextProvider>
        <RouterProvider router={RouteData}>
        <App />
    </RouterProvider>
    </CartContextProvider>
)