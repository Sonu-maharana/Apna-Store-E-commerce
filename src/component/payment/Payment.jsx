
import React, { useContext, useState } from 'react';
import { cartContect } from '../../context/CartContextProvider';

const Payment = () => {


    let {totalAmount} = useContext(cartContect);
    const [paymentMethod, setPaymentMethod] = useState("UPI");
    const [paymentDetails, setPaymentDetails] = useState({
        upi: "",
        cardNumber: "",
        cardName: "",
        expiry: "",
        cvv: "",
        bank: "",
        wallet: "",
        emi: ""
    });

    const handleChange = (e) => {
        setPaymentDetails({
            ...paymentDetails,
            [e.target.name]: e.target.value
        });
    };

    const handlePayment = () => {
        if (paymentMethod === "COD") {
            alert("Order placed with Cash on Delivery!");
            return;
        }

        alert(`Selected Payment Method: ${paymentMethod}\nAmount: ₹${totalAmount}\nDemo only - No actual payment processed.`);
    };

    // Main container
    const mainCss = {
        minHeight: "85vh",
        background: "#f0f3f9",
        padding: "40px 20px",
        display: "flex",
        justifyContent: "center",
        alignItems: "flex-start",
        fontFamily: "Arial, sans-serif"
    };

    // Payment card
    const cardCss = {
        width: "100%",
        maxWidth: "750px",
        background: "#ffffff",
        borderRadius: "15px",
        padding: "30px",
        boxShadow: "0 5px 20px rgba(0,0,0,0.08)"
    };

    const headingCss = {
        color: "#192957",
        fontSize: "26px",
        marginBottom: "10px"
    };

    const amountCss = {
        background: "#f0f3f9",
        padding: "18px",
        borderRadius: "10px",
        display: "flex",
        justifyContent: "space-between",
        alignItems: "center",
        marginBottom: "25px",
        fontSize: "20px",
        fontWeight: "bold"
    };

    const sectionCss = {
        display: "flex",
        gap: "12px",
        flexDirection: "column",
        marginBottom: "20px"
    };

    const optionContainerCss = {
        display: "grid",
        gridTemplateColumns: "repeat(auto-fit, minmax(180px, 1fr))",
        gap: "12px"
    };

    const optionCss = (method) => ({
        padding: "15px",
        border: paymentMethod === method
            ? "2px solid #243c83"
            : "1px solid #ddd",
        background: paymentMethod === method
            ? "#edf1ff"
            : "#ffffff",
        borderRadius: "8px",
        cursor: "pointer",
        fontSize: "15px",
        fontWeight: "bold",
        color: "#192957",
        textAlign: "left"
    });

    const inputCss = {
        width: "100%",
        padding: "13px",
        border: "1px solid #ccc",
        borderRadius: "7px",
        fontSize: "15px",
        boxSizing: "border-box",
        outline: "none"
    };

    const payButtonCss = {
        width: "100%",
        padding: "15px",
        background: "#16a34a",
        color: "#ffffff",
        border: "none",
        borderRadius: "8px",
        fontSize: "18px",
        fontWeight: "bold",
        cursor: "pointer",
        marginTop: "20px"
    };

    return (
        <div style={mainCss}>

            <div style={cardCss}>

                <h2 style={headingCss}>
                    Secure Payment
                </h2>

                <p style={{ color: "#777" }}>
                    Choose your preferred payment method.
                </p>

                {/* Total Amount */}

                <div style={amountCss}>
                    <span>Total Amount</span>
                    <span style={{ color: "#16a34a" }}>
                        ₹{totalAmount}
                    </span>
                </div>

                {/* Payment Options */}

                <div style={sectionCss}>

                    <h3>Select Payment Method</h3>

                    <div style={optionContainerCss}>

                        {[
                            ["UPI", "📱 UPI Payment"],
                            ["CARD", "💳 Credit / Debit Card"],
                            ["NETBANKING", "🏦 Net Banking"],
                            ["WALLET", "👛 Wallet"],
                            ["COD", "💵 Cash on Delivery"],
                            ["EMI", "📅 EMI"]
                        ].map(([method, label]) => (

                            <button
                                key={method}
                                type="button"
                                style={optionCss(method)}
                                onClick={() => setPaymentMethod(method)}
                            >
                                {label}
                                {paymentMethod === method && " ✓"}
                            </button>

                        ))}

                    </div>

                </div>

                {/* UPI Details */}

                {paymentMethod === "UPI" && (

                    <div style={sectionCss}>

                        <h3>UPI Payment Details</h3>

                        <input
                            style={inputCss}
                            type="text"
                            name="upi"
                            placeholder="Enter UPI ID (example@upi)"
                            value={paymentDetails.upi}
                            onChange={handleChange}
                        />

                    </div>

                )}

                {/* Card Details */}

                {paymentMethod === "CARD" && (

                    <div style={sectionCss}>

                        <h3>Card Details</h3>

                        <input
                            style={inputCss}
                            name="cardNumber"
                            placeholder="Card Number"
                            value={paymentDetails.cardNumber}
                            onChange={handleChange}
                        />

                        <input
                            style={inputCss}
                            name="cardName"
                            placeholder="Card Holder Name"
                            value={paymentDetails.cardName}
                            onChange={handleChange}
                        />

                        <div style={{
                            display: "flex",
                            gap: "12px"
                        }}>

                            <input
                                style={inputCss}
                                name="expiry"
                                placeholder="MM/YY"
                                value={paymentDetails.expiry}
                                onChange={handleChange}
                            />

                            <input
                                style={inputCss}
                                name="cvv"
                                type="password"
                                placeholder="CVV"
                                value={paymentDetails.cvv}
                                onChange={handleChange}
                            />

                        </div>

                    </div>

                )}

                {/* Net Banking */}

                {paymentMethod === "NETBANKING" && (

                    <div style={sectionCss}>

                        <h3>Select Your Bank</h3>

                        <select
                            style={inputCss}
                            name="bank"
                            value={paymentDetails.bank}
                            onChange={handleChange}
                        >
                            <option value="">Choose Bank</option>
                            <option value="SBI">State Bank of India</option>
                            <option value="HDFC">HDFC Bank</option>
                            <option value="ICICI">ICICI Bank</option>
                            <option value="AXIS">Axis Bank</option>
                            <option value="PNB">Punjab National Bank</option>
                            <option value="BOB">Bank of Baroda</option>
                        </select>

                    </div>

                )}

                {/* Wallet */}

                {paymentMethod === "WALLET" && (

                    <div style={sectionCss}>

                        <h3>Select Wallet</h3>

                        <select
                            style={inputCss}
                            name="wallet"
                            value={paymentDetails.wallet}
                            onChange={handleChange}
                        >
                            <option value="">Choose Wallet</option>
                            <option value="Paytm">Paytm</option>
                            <option value="Amazon Pay">Amazon Pay</option>
                            <option value="Mobikwik">Mobikwik</option>
                        </select>

                    </div>

                )}

                {/* EMI */}

                {paymentMethod === "EMI" && (

                    <div style={sectionCss}>

                        <h3>Choose EMI Plan</h3>

                        <select
                            style={inputCss}
                            name="emi"
                            value={paymentDetails.emi}
                            onChange={handleChange}
                        >
                            <option value="">Select EMI Duration</option>
                            <option value="3 Months">3 Months</option>
                            <option value="6 Months">6 Months</option>
                            <option value="9 Months">9 Months</option>
                            <option value="12 Months">12 Months</option>
                        </select>

                    </div>

                )}

                {/* COD */}

                {paymentMethod === "COD" && (

                    <div style={{
                        background: "#ecfdf5",
                        color: "#15803d",
                        padding: "15px",
                        borderRadius: "8px"
                    }}>
                        You can pay cash when your product
                        is delivered to your address.
                    </div>

                )}

                {/* Pay Button */}

                <button
                    style={payButtonCss}
                    onClick={handlePayment}
                >
                    {paymentMethod === "COD"
                        ? "Place Order"
                        : `Pay ₹${totalAmount}`}
                </button>

                <p style={{
                    textAlign: "center",
                    color: "#777",
                    fontSize: "13px",
                    marginTop: "15px"
                }}>
                    🔒 Your payment information should be
                    processed securely by a payment gateway.
                </p>

            </div>

        </div>
    );
};

export default Payment;
