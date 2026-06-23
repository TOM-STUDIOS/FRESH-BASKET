import React from 'react';
import { ArrowLeft, Package, Truck, Home, Check, ShoppingBag } from 'lucide-react';
import { motion } from 'motion/react';
import { useApp } from '../context/AppContext';
import Breadcrumb from './Breadcrumb';

const statusSteps = ['confirmed', 'picking', 'out_for_delivery', 'delivered'];

const Orders: React.FC = () => {
  const { orders } = useApp();

  const getStatusInfo = (status: string) => {
    switch (status) {
      case 'confirmed': return { label: 'Order Confirmed', color: 'text-blue-600', bg: 'bg-blue-50' };
      case 'picking': return { label: 'Picking Items', color: 'text-yellow-600', bg: 'bg-yellow-50' };
      case 'out_for_delivery': return { label: 'Out for Delivery', color: 'text-purple-600', bg: 'bg-purple-50' };
      case 'delivered': return { label: 'Delivered', color: 'text-green-600', bg: 'bg-green-50' };
      default: return { label: 'Processing', color: 'text-gray-600', bg: 'bg-gray-50' };
    }
  };

  const stepIcons = [Check, Package, Truck, Home];
  const stepLabels = ['Confirmed', 'Picking', 'Shipped', 'Delivered'];

  return (
    <div className="min-h-screen bg-gray-50 pb-20">
      <div className="bg-white border-b sticky top-0 z-10">
        <div className="max-w-7xl mx-auto px-4 py-4 flex items-center gap-3">
          <button onClick={() => window.location.href = '#/profile'} aria-label="Back to profile">
            <ArrowLeft className="w-5 h-5" />
          </button>
          <h1 className="text-lg font-semibold">Order History</h1>
        </div>
        <Breadcrumb items={[{ label: 'Profile', href: '#/profile' }, { label: 'Orders' }]} />
      </div>

      <div className="max-w-4xl mx-auto px-4 py-6">
        {orders.length === 0 ? (
          <div className="text-center py-16">
            <motion.div
              initial={{ scale: 0.8, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ type: 'spring', stiffness: 200 }}
            >
              <div className="w-28 h-28 bg-blue-50 rounded-full flex items-center justify-center mx-auto mb-5">
                <Package className="w-14 h-14 text-blue-300" />
              </div>
            </motion.div>
            <h2 className="text-xl font-semibold text-gray-800 mb-2">No orders yet</h2>
            <p className="text-gray-500 mb-1">Your order history will appear here.</p>
            <p className="text-sm text-gray-400 mb-7">Place your first order to get started!</p>
            <motion.button
              whileTap={{ scale: 0.97 }}
              onClick={() => window.location.href = '#/'}
              className="px-8 py-3 bg-green-600 text-white rounded-xl font-semibold hover:bg-green-700 shadow-md shadow-green-200"
            >
              Browse Products →
            </motion.button>
          </div>
        ) : (
          <div className="space-y-4">
            {orders.map((order) => {
              const statusInfo = getStatusInfo(order.status);
              const currentStep = statusSteps.indexOf(order.status);
              return (
                <motion.div
                  key={order.id}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="bg-white rounded-xl border border-gray-200 overflow-hidden"
                >
                  <div className="p-4 border-b bg-gray-50">
                    <div className="flex items-center justify-between">
                      <div>
                        <div className="flex items-center gap-2 mb-0.5">
                          <span className="font-semibold">#{order.id}</span>
                          <span className={`text-xs px-2 py-0.5 rounded-full font-medium ${statusInfo.bg} ${statusInfo.color}`}>
                            {statusInfo.label}
                          </span>
                        </div>
                        <p className="text-sm text-gray-500">
                          {new Date(order.date).toLocaleDateString('en-IN', {
                            day: 'numeric', month: 'long', year: 'numeric'
                          })}
                        </p>
                      </div>
                      <div className="text-right">
                        <div className="text-xl font-bold text-green-600">₹{order.total}</div>
                        <div className="text-xs text-gray-500">{order.items.length} item{order.items.length > 1 ? 's' : ''}</div>
                      </div>
                    </div>
                  </div>

                  <div className="p-4">
                    {/* Product images */}
                    <div className="flex gap-2 mb-4 overflow-x-auto pb-1">
                      {order.items.map((item) => (
                        <div key={item.product.id} className="flex-shrink-0 relative">
                          <div className="w-16 h-16 bg-gray-100 rounded-lg overflow-hidden">
                            <img
                              src={item.product.images[0]}
                              alt={item.product.name}
                              className="w-full h-full object-cover"
                            />
                          </div>
                          {item.quantity > 1 && (
                            <div className="absolute -top-1 -right-1 w-4 h-4 bg-green-600 rounded-full flex items-center justify-center">
                              <span className="text-white text-[10px] font-bold">{item.quantity}</span>
                            </div>
                          )}
                        </div>
                      ))}
                    </div>

                    {/* Progress tracker */}
                    <div className="relative">
                      <div className="flex items-center justify-between">
                        {stepLabels.map((label, idx) => {
                          const Icon = stepIcons[idx];
                          const isCompleted = idx <= currentStep;
                          return (
                            <div key={idx} className="flex flex-col items-center flex-1">
                              <div className={`w-8 h-8 rounded-full flex items-center justify-center z-10 ${
                                isCompleted ? 'bg-green-600 text-white' : 'bg-gray-200 text-gray-400'
                              }`}>
                                <Icon className="w-4 h-4" />
                              </div>
                              <span className={`text-xs mt-1 ${isCompleted ? 'text-green-600 font-medium' : 'text-gray-400'}`}>
                                {label}
                              </span>
                            </div>
                          );
                        })}
                      </div>
                      <div className="absolute top-4 left-4 right-4 h-0.5 bg-gray-200 -z-0">
                        <div
                          className="h-full bg-green-600 transition-all"
                          style={{ width: `${(currentStep / (statusSteps.length - 1)) * 100}%` }}
                        />
                      </div>
                    </div>

                    {order.status !== 'delivered' && (
                      <p className="text-xs text-gray-500 mt-3 text-center">
                        Expected: {order.deliverySlot} · {order.address.street}, {order.address.city}
                      </p>
                    )}
                  </div>
                </motion.div>
              );
            })}
          </div>
        )}
      </div>
    </div>
  );
};

export default Orders;
