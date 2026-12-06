
import React, { useContext, useState } from 'react';
import CartContext from './CartContext';
import type { cartType } from './productsInterfaces';
import axios from 'axios';

const API_URL = import.meta.env.VITE_API_URL;

const username = localStorage.getItem("username") as string
const password = localStorage.getItem("password") as string
const CartPage = () => {
    const context = useContext(CartContext);
    const [openDialog,setOpenDialog] = useState(false);
    const [name,setName] = useState("")
    const [email,setEmail] = useState("")

    if (!context) {
        throw new Error("CartPage must be inside CartProvider");
    }

    const { cart, setCart } = context;
    const handleSaveOrders = async () => {
    try {
        const response = await axios.post(`${API_URL}/api/orders/save`, {
            name: name,
            email: email,
            itemsList: cart.map((item) => ({
                productId: item.Id,
                quantity: item.quantity
            })),
            
        },{
            auth: {
         username,
         password
       }
        });

        if (response.status === 200) {
            alert('Saved Successfully');

            setCart([]); // Empty cart
            setOpenDialog(false);
        }
    } catch (error) {
        console.error(error);
        alert("Failed to save order");
    }
};
    // Increase quantity
    const handleIncrease = (item: cartType) => {
        setCart(prev =>
            prev.map(c =>
                c.Id === item.Id &&
                c.quantity < c.prod.stockQuantity
                    ? { ...c, quantity: c.quantity + 1 }
                    : c
            )
        );
    };

    // Decrease quantity
    const handleDecrease = (item: cartType) => {
        setCart(prev =>
            prev
                .map(c =>
                    c.Id === item.Id
                        ? { ...c, quantity: c.quantity - 1 }
                        : c
                )
                .filter(c => c.quantity > 0)
        );
    };

    // Total cart price
    const totalPrice = cart.reduce(
        (total, item) =>
            total + item.prod.price * item.quantity,
        0
    );

    return (
        <div className="min-h-screen  p-8 text-white">

            <h1 className="mb-8 text-3xl font-bold">
                My Shopping Cart ({cart.length})
            </h1>

            {cart.length === 0 ? (
                <p className="text-gray-400">
                    Your cart is empty.
                </p>
            ) : (
                <>
                    <div className="space-y-5">

                        {cart.map((c: cartType) => (
                            <div
                                key={c.Id}
                                className="flex flex-col justify-between gap-5 rounded-xl border border-white/10 bg-white/5 p-5 sm:flex-row sm:items-center"
                            >

                                {/* Product details */}
                                <div className="flex items-center gap-5">

                                    <img
                                        src={`${API_URL}${c.prod.image}`}
                                        alt={c.prod.name}
                                        className="h-24 w-24 rounded-lg object-cover"
                                    />

                                    <div>
                                        <h2 className="text-xl font-semibold">
                                            {c.prod.name}
                                        </h2>

                                        <p className="text-gray-400">
                                            {c.prod.brand}
                                        </p>

                                        <p className="mt-2 text-purple-400">
                                            ₹{c.prod.price} each
                                        </p>
                                    </div>

                                </div>

                                {/* Quantity controls */}
                                <div className="flex items-center gap-4">

                                    <button
                                        onClick={() => handleDecrease(c)}
                                        className="rounded-lg bg-red-500 px-4 py-2"
                                    >
                                        -
                                    </button>

                                    <span className="text-xl font-bold">
                                        {c.quantity}
                                    </span>

                                    <button
                                        onClick={() => handleIncrease(c)}
                                        disabled={
                                            c.quantity >= c.prod.stockQuantity
                                        }
                                        className="rounded-lg bg-purple-600 px-4 py-2 disabled:opacity-40"
                                    >
                                        +
                                    </button>

                                </div>

                                {/* Subtotal */}
                                <div className="text-lg font-bold text-green-400">
                                    ₹{c.prod.price * c.quantity}
                                </div>

                            </div>
                        ))}

                    </div>

                    {/* Cart total */}
                    <div className="mt-8 rounded-xl border border-purple-500/20 bg-purple-500/10 p-6">

                        <div className="flex justify-between text-xl font-bold">
                            <span>Total Amount</span>

                            <span className="text-purple-400">
                                ₹{totalPrice}
                            </span>
                        </div>

                    </div>


                   <button
    onClick={() => setOpenDialog(true)}
    className="mt-6 flex items-center justify-center gap-2 rounded-xl bg-purple-600 px-7 py-3.5 font-semibold text-white shadow-lg shadow-purple-900/30 transition-all duration-300 hover:-translate-y-1 hover:bg-purple-500 hover:shadow-xl hover:shadow-purple-900/40 active:scale-95"
>
    Proceed to Checkout
    <span className="text-lg">→</span>
</button>
                </>
            )}

           
{
    openDialog && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 backdrop-blur-sm p-4">

            <div className="w-full max-w-md rounded-2xl border border-purple-500/20 bg-[#171326] p-7 shadow-2xl shadow-purple-900/20">

                {/* Header */}
                <div className="mb-6 flex items-center justify-between">
                    <div>
                        <h2 className="text-2xl font-bold text-white">
                            Checkout
                        </h2>
                        <p className="mt-1 text-sm text-gray-400">
                            Enter your details to place your order.
                        </p>
                    </div>

                    <button
                        onClick={() => setOpenDialog(false)}
                        className="rounded-lg px-3 py-1 text-xl text-gray-400 transition hover:bg-white/10 hover:text-white"
                    >
                        &times;
                    </button>
                </div>

                {/* Form */}
                <div className="space-y-5">

                    <div>
                        <label className="mb-2 block text-sm font-medium text-gray-300">
                            Full Name
                        </label>
                        <input
                            type="text"
                            placeholder="Enter your name"
                            value={name}
                            onChange={(e) => setName(e.target.value)}
                            className="w-full rounded-xl border border-white/10 bg-white/5 px-4 py-3 text-white outline-none transition placeholder:text-gray-500 focus:border-purple-500 focus:ring-2 focus:ring-purple-500/20"
                        />
                    </div>

                    <div>
                        <label className="mb-2 block text-sm font-medium text-gray-300">
                            Email Address
                        </label>
                        <input
                            type="email"
                            placeholder="Enter your email"
                            value={email}
                            onChange={(e) => setEmail(e.target.value)}
                            className="w-full rounded-xl border border-white/10 bg-white/5 px-4 py-3 text-white outline-none transition placeholder:text-gray-500 focus:border-purple-500 focus:ring-2 focus:ring-purple-500/20"
                        />
                    </div>

                </div>

                {/* Order Summary */}
                <div className="mt-6 rounded-xl border border-purple-500/20 bg-purple-500/10 p-4">
                    <div className="flex justify-between text-sm text-gray-300">
                        <span>Total Items</span>
                        <span>{cart.length}</span>
                    </div>

                    <div className="mt-3 flex justify-between text-lg font-bold">
                        <span className="text-white">Total Amount</span>
                        <span className="text-purple-400">
                            ₹{totalPrice}
                        </span>
                    </div>
                </div>

                {/* Buttons */}
                <div className="mt-7 flex gap-3">

                    <button
                        onClick={() => setOpenDialog(false)}
                        className="flex-1 rounded-xl border border-white/10 bg-white/5 px-4 py-3 font-medium text-gray-300 transition hover:bg-white/10"
                    >
                        Cancel
                    </button>

                    <button
                        onClick={handleSaveOrders}
                        disabled={!name.trim() || !email.trim()}
                        className="flex-1 rounded-xl bg-purple-600 px-4 py-3 font-semibold text-white shadow-lg shadow-purple-900/30 transition hover:bg-purple-500 disabled:cursor-not-allowed disabled:opacity-40"
                    >
                        Confirm Order
                    </button>

                </div>

            </div>
        </div>
    )
}


        </div>
    );
};

export default CartPage;
