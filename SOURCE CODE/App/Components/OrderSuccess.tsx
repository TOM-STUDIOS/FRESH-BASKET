import React, { useEffect, useState } from 'react';
import { Check, Package, Truck, Home, ShoppingBag } from 'lucide-react';
import { motion } from 'motion/react';
import confetti from 'canvas-confetti';
import { useApp } from '../context/AppContext';

interface OrderSuccessProps {
  orderId: string;
}

const OrderSuccess: React.FC<OrderSuccessProps> = ({ orderId }) => {
  const { orders } = useApp();
  const [order, setOrder] = useState(orders.find(o => o.id === orderId));

  useEffect(() => {
    // Fire confetti
    confetti({
      particleCount: 100,
      spread: 70,
      origin: { y: 0.6 }
    });
  }, []);

  if (!order) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <p className="text-gray-600">Order not found</p>
          <button
            onClick={() => window.location.href = '#/'}
            className="mt-4 px-6 py-2.5 bg-green-600 text-white rounded-lg font-medium hover:bg-green-700"
          >
            Go Home
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50 flex items-center justify-center p-4">
      <motion.div
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        className="max-w-2xl w-full bg-white rounded-2xl p-8 text-center shadow-lg"
      >
        {/* Success Icon */}
        <motion.div
          initial={{ scale: 0 }}
          animate={{ scale: 1 }}
          transition={{ delay: 0.2, type: 'spring' }}
          className="w-20 h-20 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-6 border-4 border-green-500"
        >
          <Check className="w-10 h-10 text-green-600" />
        </motion.div>

        <h1 className="text-2xl font-bold mb-2">Order Placed Successfully!</h1>
        <p className="text-gray-600 mb-6">Your groceries are being prepared</p>

        <div className="bg-gray-50 rounded-xl p-4 mb-6">
          <div className="text-sm text-gray-600 mb-1">Order ID</div>
          <div className="text-xl font-semibold">#{order.id}</div>
        </div>

        {/* Tracking */}
        <div className="bg-white border-2 border-gray-200 rounded-xl p-6 mb-6">
          <h3 className="font-semibold mb-4">Track Your Order</h3>

          <div className="space-y-4">
            <div className="flex items-start gap-3">
              <div className="w-8 h-8 bg-green-100 rounded-full flex items-center justify-center flex-shrink-0">
                <Check className="w-4 h-4 text-green-600" />
              </div>
              <div className="flex-1 text-left">
                <div className="font-medium">Order Confirmed</div>
                <div className="text-sm text-gray-500">Just now</div>
              </div>
            </div>

            <div className="flex items-start gap-3">
              <div className="w-8 h-8 bg-green-100 rounded-full flex items-center justify-center flex-shrink-0">
                <Package className="w-4 h-4 text-green-600" />
              </div>
              <div className="flex-1 text-left">
                <div className="font-medium">Picking Items</div>
                <div className="text-sm text-gray-500">In progress</div>
              </div>
            </div>

            <div className="flex items-start gap-3">
              <div className="w-8 h-8 bg-gray-100 rounded-full flex items-center justify-center flex-shrink-0">
                <Truck className="w-4 h-4 text-gray-400" />
              </div>
              <div className="flex-1 text-left">
                <div className="font-medium text-gray-500">Out for Delivery</div>
                <div className="text-sm text-gray-400">
                  Estimated {order.deliverySlot}
                </div>
              </div>
            </div>

            <div className="flex items-start gap-3">
              <div className="w-8 h-8 bg-gray-100 rounded-full flex items-center justify-center flex-shrink-0">
                <Home className="w-4 h-4 text-gray-400" />
              </div>
              <div className="flex-1 text-left">
                <div className="font-medium text-gray-500">Delivered</div>
                <div className="text-sm text-gray-400">{order.address.city}</div>
              </div>
            </div>
          </div>
        </div>

        {/* Actions */}
        <div className="flex gap-3">
          <button
            onClick={() => window.location.href = '#/orders'}
            className="flex-1 py-3 border-2 border-gray-300 text-gray-700 rounded-lg font-medium hover:bg-gray-50"
          >
            View Orders
          </button>
          <button
            onClick={() => window.location.href = '#/'}
            className="flex-1 py-3 bg-green-600 text-white rounded-lg font-medium hover:bg-green-700 flex items-center justify-center gap-2"
          >
            <ShoppingBag className="w-5 h-5" />
            Continue Shopping
          </button>
        </div>
      </motion.div>
    </div>
  );
};

export default OrderSuccess;
