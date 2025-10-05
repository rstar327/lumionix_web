"use client";

import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { format } from "date-fns";
import { FiPackage, FiChevronDown, FiChevronUp } from "react-icons/fi";
import toast from "react-hot-toast";

// Utility to get a short order ID (first 8 chars, fallback to '--------')
function shortOrderId(id) {
  return id ? id.substring(0, 8).toUpperCase() : '--------';
}

export default function OrderHistory() {
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);
  const [expandedOrder, setExpandedOrder] = useState(null);

  useEffect(() => {
    fetchOrders();
  }, []);

  const fetchOrders = async () => {
    try {
      const response = await fetch(
        `${process.env.NEXT_PUBLIC_API_URL}/user/orders`,
        {
          headers: {
            Authorization: `Bearer ${localStorage.getItem("token")}`,
          },
        }
      );

      const data = await response.json();

      if (!response.ok)
        throw new Error(data.message || "Failed to fetch orders");

      setOrders(data.orders);
    } catch (error) {
      console.error("Error fetching orders:", error);
      toast.error("Failed to load order history");
    } finally {
      setLoading(false);
    }
  };

  const toggleOrderExpansion = (orderId) => {
    setExpandedOrder(expandedOrder === orderId ? null : orderId);
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center h-64">
        <div className="w-8 h-8 border-2 border-primary border-t-transparent rounded-full animate-spin"></div>
      </div>
    );
  }

  if (orders.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center h-64 text-center">
        <FiPackage className="w-12 h-12 mb-4 text-gray-400" />
        <h3 className="text-xl font-semibold text-white">No Orders Yet</h3>
        <p className="mt-2 text-gray-400">
          Your order history will appear here
        </p>
      </div>
    );
  }

  return (
    <div className="space-y-4">
      {orders.map((order) => (
        <motion.div
          key={order.id}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="overflow-hidden border rounded-xl bg-white/5 border-white/10"
        >
          {/* Order Header */}
          <div
            onClick={() => toggleOrderExpansion(order.id)}
            className="flex items-center justify-between p-4 cursor-pointer hover:bg-white/5"
          >
            <div>
              <p className="text-sm text-gray-400">
                Order placed{" "}
                {format(new Date(order.created_at), "MMMM d, yyyy")}
              </p>
              <p className="mt-1 text-lg font-semibold text-white">
                Order ID: <span className="font-mono">{shortOrderId(order.id)}</span>
              </p>
              <p className="text-lg font-semibold text-white">
                ${order.total_amount}
              </p>
            </div>
            <div className="flex items-center gap-2">
              <span
                className={`px-2 py-1 text-xs font-medium rounded-full ${
                  order.status === "completed"
                    ? "bg-green-500/20 text-green-500"
                    : "bg-yellow-500/20 text-yellow-500"
                }`}
              >
                {order.status.charAt(0).toUpperCase() + order.status.slice(1)}
              </span>
              {expandedOrder === order.id ? (
                <FiChevronUp className="w-5 h-5 text-gray-400" />
              ) : (
                <FiChevronDown className="w-5 h-5 text-gray-400" />
              )}
            </div>
          </div>

          {/* Order Details */}
          {expandedOrder === order.id && (
            <motion.div
              initial={{ height: 0 }}
              animate={{ height: "auto" }}
              exit={{ height: 0 }}
              className="border-t border-white/10"
            >
              <div className="p-4 space-y-4">
                {/* Shipping Address */}
                <div>
                  <h4 className="mb-2 text-sm font-medium text-gray-400">
                    Shipping Address
                  </h4>
                  <div className="p-3 rounded-lg bg-white/5">
                    {order.shipping_address && (
                      <>
                        <p className="text-white">
                          {order.shipping_address.name}
                        </p>
                        <p className="text-gray-400">
                          {order.shipping_address.line1}
                          {order.shipping_address.line2 &&
                            `, ${order.shipping_address.line2}`}
                        </p>
                        <p className="text-gray-400">
                          {order.shipping_address.city},{" "}
                          {order.shipping_address.state}{" "}
                          {order.shipping_address.postal_code}
                        </p>
                        <p className="text-gray-400">
                          {order.shipping_address.country}
                        </p>
                      </>
                    )}
                  </div>
                </div>

                {/* Order Items */}
                <div>
                  <h4 className="mb-2 text-sm font-medium text-gray-400">
                    Order Items
                  </h4>
                  <div className="space-y-3">
                    {order.order_items.map((item) => (
                      <div key={item.id} className="p-3 rounded-lg bg-white/5">
                        <div className="flex items-center justify-between">
                          <div>
                            <p className="text-white">
                              KOMET - {item.bundle_type}
                            </p>
                            <div className="mt-1 space-y-1">
                              {item.order_item_cables.map((cable, idx) => (
                                <p key={idx} className="text-sm text-gray-400">
                                  • {cable.cable_type}
                                </p>
                              ))}
                            </div>
                          </div>
                          <div className="text-right">
                            <p className="text-white">${item.total_price}</p>
                            <p className="text-sm text-gray-400">
                              Qty: {item.quantity}
                            </p>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </motion.div>
          )}
        </motion.div>
      ))}
    </div>
  );
}
