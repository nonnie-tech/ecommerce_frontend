/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { motion } from 'motion/react';
import {
  CheckCircle2,
  Clock,
  MapPin,
  Truck,
  User,
  ArrowLeft,
  ChevronRight,
  Sparkles,
  AlertCircle
} from 'lucide-react';
import { Order, DeliveryStatus } from '../types';

interface OrderTrackerProps {
  order: Order | undefined;
  onBackToOrders: () => void;
  onAdvanceStatus?: (orderId: string, currentStatus: DeliveryStatus) => void;
}

const TIMELINE_STEPS: { status: DeliveryStatus; label: string; desc: string }[] = [
  {
    status: 'placed',
    label: 'Order Placed',
    desc: 'Your order has been recorded in our system'
  },
  {
    status: 'payment_confirmed',
    label: 'Payment Confirmed',
    desc: 'Funds cleared and transaction authorized'
  },
  {
    status: 'processing',
    label: 'Processing',
    desc: 'Our fulfillment center is preparing your items'
  },
  {
    status: 'packed',
    label: 'Packed',
    desc: 'Items are securely boxed and labeled'
  },
  {
    status: 'shipped',
    label: 'Shipped',
    desc: 'In transit with our courier network'
  },
  {
    status: 'out_for_delivery',
    label: 'Out for Delivery',
    desc: 'Courier has loaded the package for local dropoff'
  },
  {
    status: 'delivered',
    label: 'Delivered',
    desc: 'Package successfully received'
  }
];

export const OrderTracker: React.FC<OrderTrackerProps> = ({
  order,
  onBackToOrders,
  onAdvanceStatus
}) => {
  if (!order) {
    return (
      <div id="no-order-tracker" className="p-8 text-center bg-white dark:bg-zinc-900 border border-zinc-100 dark:border-zinc-800 rounded-3xl max-w-xl mx-auto my-12">
        <AlertCircle className="w-12 h-12 text-rose-500 mx-auto mb-4" />
        <h3 className="text-xl font-bold font-display text-zinc-800 dark:text-zinc-100">Order Not Found</h3>
        <p className="text-zinc-500 mt-2">We could not locate this order details. Select an order from your order list to track progress.</p>
        <button
          onClick={onBackToOrders}
          className="mt-6 inline-flex items-center gap-2 px-5 py-2.5 bg-indigo-600 hover:bg-indigo-700 text-white rounded-xl font-medium transition-all cursor-pointer"
        >
          <ArrowLeft className="w-4 h-4" /> Go to My Orders
        </button>
      </div>
    );
  }

  // Get current step index
  const currentStepIndex = TIMELINE_STEPS.findIndex((step) => step.status === order.deliveryStatus);

  // Compute overall percentage for progress line
  const progressPercentage = (currentStepIndex / (TIMELINE_STEPS.length - 1)) * 100;

  return (
    <div id={`order-tracker-${order.id}`} className="space-y-8">
      {/* Back Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div className="flex items-center gap-3">
          <button
            onClick={onBackToOrders}
            className="p-2 bg-zinc-50 dark:bg-zinc-800 hover:bg-zinc-100 dark:hover:bg-zinc-700 text-zinc-600 dark:text-zinc-300 rounded-xl transition-all cursor-pointer"
          >
            <ArrowLeft className="w-4 h-4" />
          </button>
          <div>
            <span className="text-xs font-semibold text-zinc-400 uppercase tracking-widest">Tracking Hub</span>
            <h2 className="text-xl font-bold font-display text-zinc-800 dark:text-zinc-100 flex items-center gap-2">
              Order <span className="font-mono text-indigo-600 dark:text-indigo-400">{order.id}</span>
            </h2>
          </div>
        </div>

        {/* Demo Advance Control */}
        {onAdvanceStatus && order.deliveryStatus !== 'delivered' && (
          <button
            onClick={() => onAdvanceStatus(order.id, order.deliveryStatus)}
            className="inline-flex items-center gap-2 px-4 py-2 bg-[#c5a47e]/10 hover:bg-[#c5a47e]/20 text-[#c5a47e] rounded-xl text-xs font-semibold border border-[#c5a47e]/20 transition-all cursor-pointer"
          >
            <Sparkles className="w-3.5 h-3.5" />
            Advance Shipping Stage (Demo)
            <ChevronRight className="w-3 h-3" />
          </button>
        )}
      </div>

      {/* Main Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {/* Progress & Estimated Delivery */}
        <div className="md:col-span-2 p-6 rounded-2xl bg-[#111111] border border-[#1f1f1f] flex flex-col justify-between">
          <div className="flex items-start justify-between">
            <div className="space-y-1">
              <p className="text-xs font-semibold text-zinc-400 uppercase tracking-wider">Estimated Delivery</p>
              <h3 className="text-2xl font-bold font-serif italic text-[#c5a47e] flex items-center gap-2">
                <Clock className="w-5 h-5 text-[#c5a47e] shrink-0" />
                {order.estimatedDelivery}
              </h3>
            </div>
            <span className="gold-pill">
              {order.deliveryStatus === 'delivered' ? 'Completed' : 'In Transit'}
            </span>
          </div>

          <div className="mt-8 border-t border-[#1f1f1f] pt-6">
            <div className="grid grid-cols-2 gap-4">
              <div>
                <p className="text-xs text-zinc-400 font-medium">Tracking Number</p>
                <p className="text-sm font-mono font-bold text-white mt-1">{order.trackingNumber}</p>
              </div>
              <div>
                <p className="text-xs text-zinc-400 font-medium">Carrier Service</p>
                <p className="text-sm font-semibold text-white mt-1 flex items-center gap-1.5">
                  <Truck className="w-4 h-4 text-emerald-400" />
                  {order.courierName}
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Courier Details & Shipping Address */}
        <div className="p-6 rounded-2xl bg-[#111111] border border-[#1f1f1f] space-y-6">
          <div className="space-y-3">
            <h4 className="text-xs font-bold text-zinc-400 uppercase tracking-wider flex items-center gap-1.5">
              <MapPin className="w-4 h-4 text-rose-400" /> Destination
            </h4>
            <div className="text-sm text-zinc-300">
              <p className="font-bold text-white">{order.shippingAddress.fullName}</p>
              <p className="mt-1">{order.shippingAddress.street}</p>
              <p>{order.shippingAddress.city}, {order.shippingAddress.state} {order.shippingAddress.zipCode}</p>
              <p>{order.shippingAddress.country}</p>
            </div>
          </div>

          <div className="border-t border-[#1f1f1f] pt-4 space-y-3">
            <h4 className="text-xs font-bold text-zinc-400 uppercase tracking-wider flex items-center gap-1.5">
              <User className="w-4 h-4 text-sky-400" /> Delivery Agent
            </h4>
            <div className="flex items-center gap-3">
              <img
                src="https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=100&q=80"
                alt="Courier Driver"
                className="w-10 h-10 rounded-full object-cover border border-[#1f1f1f]"
              />
              <div>
                <p className="text-sm font-bold text-white">Alex Carter</p>
                <p className="text-xs text-zinc-400">FedEx Premier Courier Partner</p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Visual Timeline Section */}
      <div className="p-8 rounded-2xl bg-[#111111] border border-[#1f1f1f]">
        <h4 className="text-lg font-bold font-serif italic text-[#c5a47e] mb-8 font-display">Delivery Lifecycle</h4>

        {/* Timeline Progress Bar (Horizontal for Desktop, Vertical for Mobile) */}
        <div className="relative mt-4">
          {/* Desktop timeline */}
          <div className="hidden lg:block">
            {/* Background thin line */}
            {/* Background thin line */}
            <div className="absolute top-4 left-0 right-0 h-1 bg-[#1f1f1f] rounded-full" />
            {/* Animated Highlight line */}
            <motion.div
              initial={{ width: 0 }}
              animate={{ width: `${progressPercentage}%` }}
              transition={{ duration: 0.6, ease: 'easeOut' }}
              className="absolute top-4 left-0 h-1 bg-[#c5a47e] rounded-full"
            />

            {/* Steps Container */}
            <div className="relative z-10 flex justify-between">
              {TIMELINE_STEPS.map((step, idx) => {
                const isCompleted = idx <= currentStepIndex;
                const isActive = idx === currentStepIndex;

                return (
                  <div key={step.status} className="flex flex-col items-center w-36 text-center">
                    <motion.div
                      animate={isActive ? { scale: [1, 1.15, 1] } : {}}
                      transition={isActive ? { repeat: Infinity, duration: 2 } : {}}
                      className={`w-9 h-9 rounded-full flex items-center justify-center border-4 text-xs font-bold transition-all duration-300 ${
                        isCompleted
                          ? 'bg-[#c5a47e] border-[#111111] text-black'
                          : 'bg-[#111111] border-[#1f1f1f] text-zinc-500'
                      }`}
                    >
                      {isCompleted ? <CheckCircle2 className="w-4 h-4 text-black" /> : idx + 1}
                    </motion.div>
                    <span className={`text-xs font-semibold mt-3 ${isCompleted ? 'text-white' : 'text-zinc-500'}`}>
                      {step.label}
                    </span>
                    <span className="text-[10px] text-zinc-500 mt-1 max-w-[120px] mx-auto leading-normal">
                      {step.desc}
                    </span>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Mobile vertical timeline */}
          <div className="lg:hidden relative pl-8 space-y-8">
            {/* Background line */}
            <div className="absolute top-4 bottom-4 left-[14px] w-1 bg-[#1f1f1f] rounded-full" />
            {/* Animated Highlight line */}
            <motion.div
              initial={{ height: 0 }}
              animate={{ height: `${progressPercentage}%` }}
              transition={{ duration: 0.6, ease: 'easeOut' }}
              className="absolute top-4 left-[14px] w-1 bg-[#c5a47e] rounded-full"
            />

            {TIMELINE_STEPS.map((step, idx) => {
              const isCompleted = idx <= currentStepIndex;
              const isActive = idx === currentStepIndex;

              return (
                <div key={step.status} className="relative flex items-start gap-4">
                  {/* Circular Node */}
                  <div className="absolute -left-8 top-1">
                    <motion.div
                      animate={isActive ? { scale: [1, 1.15, 1] } : {}}
                      transition={isActive ? { repeat: Infinity, duration: 2 } : {}}
                      className={`w-8 h-8 rounded-full flex items-center justify-center border-4 text-xs font-bold transition-all duration-300 ${
                        isCompleted
                          ? 'bg-[#c5a47e] border-[#111111] text-black'
                          : 'bg-[#111111] border-[#1f1f1f] text-zinc-500'
                      }`}
                    >
                      {isCompleted ? <CheckCircle2 className="w-3.5 h-3.5 text-black" /> : idx + 1}
                    </motion.div>
                  </div>

                  <div>
                    <h5 className={`text-sm font-semibold ${isCompleted ? 'text-zinc-800 dark:text-zinc-100' : 'text-zinc-400'}`}>
                      {step.label}
                    </h5>
                    <p className="text-xs text-zinc-400 mt-1">{step.desc}</p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
};
