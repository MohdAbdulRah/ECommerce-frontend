
import axios from 'axios'
import React, { useState } from 'react'

const API_URL = import.meta.env.VITE_API_URL

interface OrderItem {
    Id: string;
    quantity: number;
    price: number;
    product: {
        Id: string;
        name: string;
        brand: string;
        description: string;
        price: number;
        image: string;
    };
}

const username = localStorage.getItem("username") as string
const password = localStorage.getItem("password") as string

interface Order {
    Id: string;
    name: string;
    email: string;
    itemsList: OrderItem[];
    createdAt: string;
}

const Orders = () => {
    const [email, setEmail] = useState("")
    const [orders, setOrders] = useState<Order[]>([])
    const [loading, setLoading] = useState(false)
    const [error, setError] = useState("")

    const handleSubmit = async () => {
        if (!email.trim()) {
            setError("Please enter your email address")
            return
        }

        try {
            setLoading(true)
            setError("")

            const response = await axios.get(
                `${API_URL}/api/orders/getByEmail`,
                {
                    params: { email },
                    auth : {
                        username,
                        password
                    }
                }

            )

            setOrders(response.data.data || [])

            if (!response.data.data?.length) {
                setError("No orders found for this email.")
            }

        } catch (error) {
            console.error(error)
            setOrders([])
            setError("Unable to fetch orders. Please try again.")
        } finally {
            setLoading(false)
        }
    }

    return (
        <div className="min-h-screen p-6 text-white sm:p-8">

            {/* Header */}
            <div className="mb-8">
                <h1 className="text-3xl font-bold">
                    My Orders
                </h1>
                <p className="mt-2 text-gray-400">
                    Track and view all your previous orders.
                </p>
            </div>

            {/* Search */}
            <div className="mb-10 rounded-2xl border border-white/10 bg-white/5 p-6">

                <label className="mb-3 block text-sm font-medium text-gray-300">
                    Enter your registered email
                </label>

                <div className="flex flex-col gap-3 sm:flex-row">

                    <input
                        type="email"
                        placeholder="example@gmail.com"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        onKeyDown={(e) => {
                            if (e.key === "Enter") handleSubmit()
                        }}
                        className="flex-1 rounded-xl border border-white/10 bg-white/5 px-4 py-3 text-white outline-none placeholder:text-gray-500 focus:border-purple-500 focus:ring-2 focus:ring-purple-500/20"
                    />

                    <button
                        onClick={handleSubmit}
                        disabled={loading}
                        className="rounded-xl bg-purple-600 px-8 py-3 font-semibold text-white shadow-lg shadow-purple-900/30 transition hover:-translate-y-1 hover:bg-purple-500 disabled:opacity-50"
                    >
                        {loading ? "Searching..." : "Find Orders"}
                    </button>

                </div>
            </div>

            {/* Error */}
            {error && (
                <div className="mb-6 rounded-xl border border-red-500/20 bg-red-500/10 p-4 text-red-400">
                    {error}
                </div>
            )}

            {/* Orders */}
            {orders.length > 0 && (
                <div>

                    <div className="mb-6 flex items-center justify-between">
                        <h2 className="text-2xl font-bold">
                            Order History
                        </h2>

                        <span className="rounded-full bg-purple-500/10 px-4 py-2 text-sm font-semibold text-purple-400">
                            {orders.length} Orders
                        </span>
                    </div>

                    <div className="space-y-7">

                        {orders.map((order) => (

                            <div
                                key={order.Id}
                                className="overflow-hidden rounded-2xl border border-white/10 bg-white/5"
                            >

                                {/* Order Header */}
                                <div className="flex flex-col justify-between gap-4 border-b border-white/10 bg-purple-500/5 p-5 sm:flex-row sm:items-center">

                                    <div>
                                        <p className="text-sm text-gray-400">
                                            Order ID
                                        </p>

                                        {/* <p className="mt-1 break-all font-semibold text-purple-400">
                                            {order.Id}
                                        </p> */}
                                    </div>

                                    <div>
                                        <p className="text-sm text-gray-400">
                                            Customer
                                        </p>
                                        <p className="mt-1 font-semibold">
                                            {order.name}
                                        </p>
                                    </div>

                                    <div>
                                        <p className="text-sm text-gray-400">
                                            Order Date
                                        </p>
                                        <p className="mt-1 font-semibold">
                                            {new Date(order.createdAt).toLocaleDateString()}
                                        </p>
                                    </div>

                                </div>

                                {/* Products */}
                                <div className="space-y-4 p-5">

                                    <h3 className="font-semibold text-gray-300">
                                        Ordered Products
                                    </h3>

                                    {order.itemsList.map((item) => (

                                        <div
                                            key={item.Id}
                                            className="flex flex-col gap-4 rounded-xl border border-white/10 bg-black/20 p-4 sm:flex-row sm:items-center"
                                        >

                                            <img
                                                src={`${API_URL}${item.product.image}`}
                                                alt={item.product.name}
                                                className="h-24 w-24 rounded-xl object-cover"
                                            />

                                            <div className="flex-1">

                                                <h4 className="text-lg font-semibold">
                                                    {item.product.name}
                                                </h4>

                                                <p className="text-sm text-gray-400">
                                                    {item.product.brand}
                                                </p>

                                                <p className="mt-2 text-sm text-gray-400">
                                                    Quantity: {item.quantity}
                                                </p>

                                            </div>

                                            <div className="text-left sm:text-right">

                                                <p className="text-sm text-gray-400">
                                                    Subtotal
                                                </p>

                                                <p className="mt-1 text-lg font-bold text-green-400">
                                                    ₹{item.price.toLocaleString("en-IN")}
                                                </p>

                                            </div>

                                        </div>

                                    ))}

                                </div>

                                {/* Order Total */}
                                <div className="flex justify-between border-t border-purple-500/20 bg-purple-500/10 p-5">

                                    <span className="font-semibold text-gray-300">
                                        Order Total
                                    </span>

                                    <span className="text-xl font-bold text-purple-400">
                                        ₹{order.itemsList.reduce(
                                            (total, item) => total + item.price,
                                            0
                                        ).toLocaleString("en-IN")}
                                    </span>

                                </div>

                            </div>

                        ))}

                    </div>
                </div>
            )}

        </div>
    )
}

export default Orders
