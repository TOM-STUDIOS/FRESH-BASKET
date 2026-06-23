import React, { useState } from 'react';
import { ArrowLeft, Check, CreditCard, Smartphone, Banknote, MapPin, Clock } from 'lucide-react';
import { motion } from 'motion/react';
import { useApp, Address } from '../context/AppContext';
import { DELIVERY_SLOTS } from '../data/productsWithImages';
import { toast } from 'sonner';
import { Stepper, Step, StepLabel } from '@mui/material';
import Breadcrumb from './Breadcrumb';

const ADDRESSES: Address[] = [
  {
    id: '1',
    label: 'Home',
    street: '14B, 3rd Cross, Koramangala 5th Block',
    city: 'Bengaluru, Karnataka',
    pincode: '560095',
    isDefault: true
  },
  {
    id: '2',
    label: 'Work',
    street: 'Embassy Tech Village, Outer Ring Road',
    city: 'Bengaluru, Karnataka',
    pincode: '560103',
    isDefault: false
  }
];

const PAYMENT_METHODS = [
  { id: 'card', name: 'Credit/Debit Card', icon: CreditCard, details: 'Visa •••• 4242' },
  { id: 'upi', name: 'UPI', icon: Smartphone, details: 'arjun@okicici' },
  { id: 'cod', name: 'Cash on Delivery', icon: Banknote, details: 'Pay when delivered' }
];

const Checkout: React.FC = () => {
  const { cart, getCartTotal, getDiscount, placeOrder } = useApp();
  const [step, setStep] = useState(0);
  const [selectedAddress, setSelectedAddress] = useState(ADDRESSES[0]);
  const [selectedSlot, setSelectedSlot] = useState('');
  const [selectedPayment, setSelectedPayment] = useState('card');

  const subtotal = getCartTotal();
  const discount = getDiscount();
  const deliveryFee = subtotal > 499 ? 0 : 49;
  const total = subtotal - discount + deliveryFee;

  const handlePlaceOrder = () => {
    if (!selectedSlot) {
      toast.error('Please select a delivery slot');
      return;
    }

    const orderId = placeOrder(selectedSlot, selectedAddress, selectedPayment);
    window.location.href = `#/order-success/${orderId}`;
  };

  if (cart.length === 0) {
    window.location.href = '#/cart';
    return null;
  }

  const steps = ['Address', 'Delivery', 'Payment', 'Review'];

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <div className="bg-white border-b sticky top-0 z-10">
        <div className="max-w-7xl mx-auto px-4 py-4 flex items-center gap-3">
          <button onClick={() => window.location.href = '#/cart'} aria-label="Back to cart">
            <ArrowLeft className="w-5 h-5" />
          </button>
          <h1 className="text-lg font-semibold">Checkout</h1>
        </div>
        <Breadcrumb items={[{ label: 'Cart', href: '#/cart' }, { label: 'Checkout' }]} />
      </div>

      <div className="max-w-5xl mx-auto px-4 py-6">
        {/* Stepper */}
        <div className="bg-white rounded-xl p-6 mb-6">
          <Stepper activeStep={step} alternativeLabel>
            {steps.map((label) => (
              <Step key={label}>
                <StepLabel>{label}</StepLabel>
              </Step>
            ))}
          </Stepper>
        </div>

        <div className="grid md:grid-cols-3 gap-6">
          {/* Main Content */}
          <div className="md:col-span-2 space-y-6">
            {/* Step 0: Address */}
            {step === 0 && (
              <motion.div
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                className="bg-white rounded-xl p-6"
              >
                <div className="flex items-center gap-2 mb-4">
                  <MapPin className="w-5 h-5 text-green-600" />
                  <h2 className="text-lg font-semibold">Delivery Address</h2>
                </div>

                <div className="space-y-3">
                  {ADDRESSES.map((address) => (
                    <div
                      key={address.id}
                      onClick={() => setSelectedAddress(address)}
                      className={`p-4 border-2 rounded-lg cursor-pointer transition-all ${
                        selectedAddress.id === address.id
                          ? 'border-green-500 bg-green-50'
                          : 'border-gray-200 hover:border-gray-300'
                      }`}
                    >
                      <div className="flex items-start gap-3">
                        <div className={`w-5 h-5 rounded-full border-2 mt-0.5 flex items-center justify-center ${
                          selectedAddress.id === address.id
                            ? 'border-green-600 bg-green-600'
                            : 'border-gray-300'
                        }`}>
                          {selectedAddress.id === address.id && (
                            <div className="w-2 h-2 bg-white rounded-full" />
                          )}
                        </div>

                        <div className="flex-1">
                          <span className="inline-block bg-green-100 text-green-700 text-xs px-2 py-0.5 rounded mb-2">
                            {address.label}
                          </span>
                          <p className="text-sm leading-relaxed text-gray-700">
                            {address.street}<br />
                            {address.city} {address.pincode}
                          </p>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>

                <button
                  onClick={() => setStep(1)}
                  className="w-full mt-6 py-3 bg-green-600 text-white rounded-lg font-medium hover:bg-green-700"
                >
                  Continue
                </button>
              </motion.div>
            )}

            {/* Step 1: Delivery Slot */}
            {step === 1 && (
              <motion.div
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                className="bg-white rounded-xl p-6"
              >
                <div className="flex items-center gap-2 mb-4">
                  <Clock className="w-5 h-5 text-green-600" />
                  <h2 className="text-lg font-semibold">Delivery Slot</h2>
                </div>

                <p className="text-sm text-gray-600 mb-4">Today, May 16</p>

                <div className="grid grid-cols-3 gap-3">
                  {DELIVERY_SLOTS.map((slot) => (
                    <button
                      key={slot}
                      onClick={() => setSelectedSlot(slot)}
                      className={`p-3 border-2 rounded-lg text-sm font-medium transition-all ${
                        selectedSlot === slot
                          ? 'border-green-500 bg-green-50 text-green-700'
                          : 'border-gray-200 text-gray-700 hover:border-gray-300'
                      }`}
                    >
                      {slot}
                    </button>
                  ))}
                </div>

                <div className="flex gap-3 mt-6">
                  <button
                    onClick={() => setStep(0)}
                    className="flex-1 py-3 border-2 border-gray-300 text-gray-700 rounded-lg font-medium hover:bg-gray-50"
                  >
                    Back
                  </button>
                  <button
                    onClick={() => setStep(2)}
                    className="flex-1 py-3 bg-green-600 text-white rounded-lg font-medium hover:bg-green-700"
                  >
                    Continue
                  </button>
                </div>
              </motion.div>
            )}

            {/* Step 2: Payment */}
            {step === 2 && (
              <motion.div
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                className="bg-white rounded-xl p-6"
              >
                <h2 className="text-lg font-semibold mb-4">Payment Method</h2>

                <div className="space-y-3">
                  {PAYMENT_METHODS.map((method) => {
                    const Icon = method.icon;
                    return (
                      <div
                        key={method.id}
                        onClick={() => setSelectedPayment(method.id)}
                        className={`p-4 border-2 rounded-lg cursor-pointer transition-all ${
                          selectedPayment === method.id
                            ? 'border-green-500 bg-green-50'
                            : 'border-gray-200 hover:border-gray-300'
                        }`}
                      >
                        <div className="flex items-center gap-3">
                          <div className={`w-5 h-5 rounded-full border-2 flex items-center justify-center ${
                            selectedPayment === method.id
                              ? 'border-green-600 bg-green-600'
                              : 'border-gray-300'
                          }`}>
                            {selectedPayment === method.id && (
                              <div className="w-2 h-2 bg-white rounded-full" />
                            )}
                          </div>

                          <Icon className="w-6 h-6 text-gray-600" />

                          <div className="flex-1">
                            <div className="font-medium">{method.name}</div>
                            <div className="text-sm text-gray-500">{method.details}</div>
                          </div>
                        </div>
                      </div>
                    );
                  })}
                </div>

                <div className="flex gap-3 mt-6">
                  <button
                    onClick={() => setStep(1)}
                    className="flex-1 py-3 border-2 border-gray-300 text-gray-700 rounded-lg font-medium hover:bg-gray-50"
                  >
                    Back
                  </button>
                  <button
                    onClick={() => setStep(3)}
                    className="flex-1 py-3 bg-green-600 text-white rounded-lg font-medium hover:bg-green-700"
                  >
                    Continue
                  </button>
                </div>
              </motion.div>
            )}

            {/* Step 3: Review */}
            {step === 3 && (
              <motion.div
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                className="bg-white rounded-xl p-6"
              >
                <h2 className="text-lg font-semibold mb-4">Review Order</h2>

                <div className="space-y-4">
                  <div>
                    <div className="text-sm text-gray-600 mb-1">Delivery Address</div>
                    <div className="font-medium">{selectedAddress.label}</div>
                    <div className="text-sm text-gray-700">
                      {selectedAddress.street}, {selectedAddress.city}
                    </div>
                  </div>

                  <div>
                    <div className="text-sm text-gray-600 mb-1">Delivery Slot</div>
                    <div className="font-medium">{selectedSlot || 'Not selected'}</div>
                  </div>

                  <div>
                    <div className="text-sm text-gray-600 mb-1">Payment Method</div>
                    <div className="font-medium">
                      {PAYMENT_METHODS.find(m => m.id === selectedPayment)?.name}
                    </div>
                  </div>
                </div>

                <div className="flex gap-3 mt-6">
                  <button
                    onClick={() => setStep(2)}
                    className="flex-1 py-3 border-2 border-gray-300 text-gray-700 rounded-lg font-medium hover:bg-gray-50"
                  >
                    Back
                  </button>
                  <button
                    onClick={handlePlaceOrder}
                    className="flex-1 py-3 bg-green-600 text-white rounded-lg font-medium hover:bg-green-700"
                  >
                    Place Order
                  </button>
                </div>
              </motion.div>
            )}
          </div>

          {/* Order Summary Sidebar */}
          <div className="md:col-span-1">
            <div className="bg-white rounded-xl p-6 sticky top-24">
              <h3 className="font-semibold mb-4">Order Summary</h3>

              <div className="space-y-3 text-sm">
                <div className="flex justify-between">
                  <span className="text-gray-600">Subtotal</span>
                  <span className="font-medium">₹{subtotal}</span>
                </div>

                {discount > 0 && (
                  <div className="flex justify-between text-green-600">
                    <span>Discount</span>
                    <span className="font-medium">-₹{discount}</span>
                  </div>
                )}

                <div className="flex justify-between">
                  <span className="text-gray-600">Delivery</span>
                  <span className="font-medium">
                    {deliveryFee === 0 ? (
                      <span className="text-green-600">Free</span>
                    ) : (
                      `₹${deliveryFee}`
                    )}
                  </span>
                </div>

                <div className="border-t pt-3 flex justify-between text-base font-semibold">
                  <span>Total</span>
                  <span className="text-green-600">₹{total}</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Checkout;
