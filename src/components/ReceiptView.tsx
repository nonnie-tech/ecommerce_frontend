/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { motion } from 'motion/react';
import {
  FileText,
  Download,
  Printer,
  ChevronLeft,
  ShoppingBag,
  CreditCard,
  Building,
  User,
  CheckCircle2,
  AlertCircle
} from 'lucide-react';
import { Order } from '../types';

interface ReceiptViewProps {
  order: Order | undefined;
  onBackToDashboard: () => void;
  onDownloadToast: () => void;
}

export const ReceiptView: React.FC<ReceiptViewProps> = ({
  order,
  onBackToDashboard,
  onDownloadToast
}) => {
  if (!order) {
    return (
      <div id="no-order-receipt" className="p-8 text-center bg-white dark:bg-zinc-900 border border-zinc-100 dark:border-zinc-800 rounded-3xl max-w-xl mx-auto my-12">
        <AlertCircle className="w-12 h-12 text-rose-500 mx-auto mb-4" />
        <h3 className="text-xl font-bold font-display text-zinc-800 dark:text-zinc-100">Receipt Not Found</h3>
        <p className="text-zinc-500 mt-2">Please select a valid paid order transaction from the dashboard or orders panel.</p>
        <button
          onClick={onBackToDashboard}
          className="mt-6 inline-flex items-center gap-2 px-5 py-2.5 bg-indigo-600 hover:bg-indigo-700 text-white rounded-xl font-medium transition-all cursor-pointer"
        >
          <ChevronLeft className="w-4 h-4" /> Go Back
        </button>
      </div>
    );
  }

  const handlePrint = () => {
    window.print();
  };

  return (
    <div id={`receipt-view-${order.id}`} className="space-y-6">
      {/* Header controls */}
      <div className="flex items-center justify-between gap-4 no-print">
        <button
          onClick={onBackToDashboard}
          className="inline-flex items-center gap-2 text-sm text-zinc-500 hover:text-zinc-800 dark:hover:text-zinc-200 transition-colors cursor-pointer"
        >
          <ChevronLeft className="w-4 h-4" /> Return to Dashboard
        </button>

        <div className="flex items-center gap-3">
          <button
            onClick={handlePrint}
            className="p-2.5 bg-zinc-50 dark:bg-zinc-800 text-zinc-600 dark:text-zinc-300 hover:bg-zinc-100 dark:hover:bg-zinc-700 rounded-xl transition-all cursor-pointer"
            title="Print Receipt"
          >
            <Printer className="w-4 h-4" />
          </button>
          <button
            onClick={onDownloadToast}
            className="gold-btn"
          >
            <Download className="w-4 h-4" /> Download PDF (UI Only)
          </button>
        </div>
      </div>

      {/* Invoice Container */}
      <div className="bg-[#111111] border border-[#1f1f1f] rounded-3xl p-6 sm:p-10 shadow-lg relative overflow-hidden print:border-none print:shadow-none print:p-0">
        {/* Decorative elements */}
        <div className="absolute top-0 left-0 right-0 h-1.5 bg-[#c5a47e] no-print" />

        <div className="space-y-8">
          {/* Top Section: Branding & Info */}
          <div className="flex flex-col sm:flex-row justify-between items-start gap-6 border-b border-[#1f1f1f] pb-8">
            <div className="space-y-3">
              <div className="flex items-center gap-2 text-[#c5a47e] font-bold text-2xl font-serif italic">
                <ShoppingBag className="w-7 h-7" />
                E-Commerce Hub
              </div>
              <p className="text-xs text-zinc-400 max-w-xs leading-normal">
                100 Innovation Way, Suite 400<br />
                San Francisco, CA 94107, USA<br />
                support@ecommercehub.test
              </p>
            </div>

            <div className="text-left sm:text-right space-y-1">
              <span className="inline-flex items-center gap-1.5 px-3 py-1 bg-[#c5a47e]/10 text-[#c5a47e] border border-[#c5a47e]/20 text-xs font-bold rounded-full mb-2">
                <CheckCircle2 className="w-3.5 h-3.5" /> Payment Successful
              </span>
              <h3 className="text-2xl font-bold font-serif italic text-white uppercase tracking-tight">Receipt</h3>
              <p className="text-xs text-zinc-400 font-mono">Invoice ID: INV-{order.id.split('-')[1] || order.id}</p>
              <p className="text-xs text-zinc-400 font-mono">Transaction: {order.transactionId}</p>
            </div>
          </div>

          {/* Customer & Transaction Info */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 bg-zinc-50 dark:bg-zinc-800/30 p-6 rounded-2xl border border-zinc-100/50 dark:border-zinc-800/50">
            <div className="space-y-3">
              <h4 className="text-xs font-bold text-zinc-400 uppercase tracking-widest flex items-center gap-1.5">
                <User className="w-3.5 h-3.5 text-indigo-500" /> Billed To
              </h4>
              <div className="text-sm text-zinc-700 dark:text-zinc-300">
                <p className="font-bold text-zinc-800 dark:text-zinc-200">{order.shippingAddress.fullName}</p>
                <p className="mt-0.5">{order.shippingAddress.street}</p>
                <p>{order.shippingAddress.city}, {order.shippingAddress.state} {order.shippingAddress.zipCode}</p>
                <p>{order.shippingAddress.country}</p>
              </div>
            </div>

            <div className="space-y-3">
              <h4 className="text-xs font-bold text-zinc-400 uppercase tracking-widest flex items-center gap-1.5">
                <CreditCard className="w-3.5 h-3.5 text-emerald-500" /> Payment & Dispatch Details
              </h4>
              <div className="text-sm text-zinc-700 dark:text-zinc-300 grid grid-cols-2 gap-x-4 gap-y-2">
                <div>
                  <span className="text-xs text-zinc-400 block font-medium">Issue Date</span>
                  <span className="font-semibold text-zinc-800 dark:text-zinc-200">{order.date}</span>
                </div>
                <div>
                  <span className="text-xs text-zinc-400 block font-medium">Payment Method</span>
                  <span className="font-semibold text-zinc-800 dark:text-zinc-200">{order.paymentMethod}</span>
                </div>
                <div>
                  <span className="text-xs text-zinc-400 block font-medium">Fulfillment Courier</span>
                  <span className="font-semibold text-zinc-800 dark:text-zinc-200">{order.courierName}</span>
                </div>
                <div>
                  <span className="text-xs text-zinc-400 block font-medium">Shipping Account</span>
                  <span className="font-mono font-semibold text-zinc-800 dark:text-zinc-200">{order.trackingNumber}</span>
                </div>
              </div>
            </div>
          </div>

          {/* Invoice Table */}
          <div className="space-y-4">
            <h4 className="text-xs font-bold text-zinc-400 uppercase tracking-widest">Line Items</h4>
            <div className="overflow-x-auto">
              <table className="w-full text-left text-sm border-collapse">
                <thead>
                  <tr className="border-b border-zinc-200 dark:border-zinc-800 text-zinc-400 font-medium">
                    <th className="py-3 px-1">Description</th>
                    <th className="py-3 px-4 text-center">Qty</th>
                    <th className="py-3 px-4 text-right">Unit Price</th>
                    <th className="py-3 px-4 text-right">Total</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-zinc-100 dark:divide-zinc-800/40">
                  {order.items.map((item) => (
                    <tr key={item.product.id} className="text-zinc-700 dark:text-zinc-300">
                      <td className="py-4 px-1">
                        <div>
                          <p className="font-bold text-zinc-800 dark:text-zinc-100">{item.product.name}</p>
                          <p className="text-xs text-zinc-400 mt-0.5">{item.product.category}</p>
                        </div>
                      </td>
                      <td className="py-4 px-4 text-center font-semibold text-zinc-800 dark:text-zinc-200">
                        {item.quantity}
                      </td>
                      <td className="py-4 px-4 text-right font-mono text-zinc-600 dark:text-zinc-400">
                        ${item.product.price.toFixed(2)}
                      </td>
                      <td className="py-4 px-4 text-right font-bold text-zinc-800 dark:text-zinc-200 font-mono">
                        ${(item.product.price * item.quantity).toFixed(2)}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          {/* Subtotal, tax, total calculation */}
          <div className="flex justify-end pt-4 border-t border-zinc-100 dark:border-zinc-800/80">
            <div className="w-full sm:w-80 space-y-3 text-sm text-zinc-600 dark:text-zinc-400">
              <div className="flex justify-between items-center">
                <span>Subtotal</span>
                <span className="font-semibold text-zinc-800 dark:text-zinc-200 font-mono">${order.subtotal.toFixed(2)}</span>
              </div>
              <div className="flex justify-between items-center">
                <span>VAT / Sales Tax (8%)</span>
                <span className="font-semibold text-zinc-800 dark:text-zinc-200 font-mono">${order.tax.toFixed(2)}</span>
              </div>
              <div className="flex justify-between items-center">
                <span>Shipping Fee</span>
                <span className="font-semibold text-zinc-800 dark:text-zinc-200 font-mono">
                  {order.shipping === 0 ? 'FREE' : `$${order.shipping.toFixed(2)}`}
                </span>
              </div>
              <div className="flex justify-between items-center pt-3 border-t border-[#1f1f1f] text-base font-bold text-white">
                <span>Total Invested</span>
                <span className="text-lg text-[#c5a47e] font-mono">${order.total.toFixed(2)}</span>
              </div>
            </div>
          </div>

          {/* Footer Notice */}
          <div className="border-t border-zinc-100 dark:border-zinc-800/80 pt-6 text-center space-y-2">
            <p className="text-xs text-zinc-400 font-medium">
              Thank you for supporting E-Commerce Hub. We appreciate your partnership!
            </p>
            <p className="text-[10px] text-zinc-400 font-mono leading-normal uppercase tracking-wider">
              Secure payments handled with multi-tier authorization • Zero carbon footprint logistics
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};
