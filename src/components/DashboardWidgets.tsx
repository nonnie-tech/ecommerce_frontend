/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { motion } from 'motion/react';
import {
  ShoppingBag,
  Package,
  Truck,
  CreditCard,
  FileSpreadsheet,
  TrendingUp,
  ArrowUpRight,
  ExternalLink
} from 'lucide-react';
import { CartItem, Order } from '../types';
import {
  AreaChart,
  Area,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  PieChart,
  Pie,
  Cell,
  Legend
} from 'recharts';

interface DashboardWidgetsProps {
  cart: CartItem[];
  orders: Order[];
  onNavigateTo: (page: string, targetId?: string) => void;
  isDark: boolean;
}

export const DashboardWidgets: React.FC<DashboardWidgetsProps> = ({
  cart,
  orders,
  onNavigateTo,
  isDark
}) => {
  // 1. Total items in cart
  const totalCartItems = cart.reduce((acc, item) => acc + item.quantity, 0);

  // 2. Active orders (not delivered yet)
  const activeOrders = orders.filter((o) => o.deliveryStatus !== 'delivered');

  // 3. Pending deliveries (specifically processing, packed, shipped, out_for_delivery)
  const pendingDeliveries = orders.filter(
    (o) => o.deliveryStatus !== 'delivered' && o.paymentStatus === 'paid'
  );

  // 4. Recent payments (paid orders)
  const paidOrders = orders.filter((o) => o.paymentStatus === 'paid');
  const totalSpent = paidOrders.reduce((acc, o) => acc + o.total, 0);

  // Prepare chart data (Monthly Spending)
  // Let's create some dummy historical months + current orders
  const spendingData = [
    { name: 'Jan', amount: 120.0 },
    { name: 'Feb', amount: 85.5 },
    { name: 'Mar', amount: 240.0 },
    { name: 'Apr', amount: 180.0 },
    { name: 'May', amount: 320.0 },
    { name: 'Jun', amount: orders.length > 0 ? Number(orders[0].total.toFixed(2)) : 410.38 },
    { name: 'Jul', amount: orders.length > 1 ? Number(orders.reduce((sum, o) => sum + (o.date.includes('-07-') ? o.total : 0), 0).toFixed(2)) : 171.98 }
  ];

  // Category distribution data
  const categoryMap: Record<string, number> = {};
  orders.forEach((order) => {
    order.items.forEach((item) => {
      const cat = item.product.category;
      categoryMap[cat] = (categoryMap[cat] || 0) + item.product.price * item.quantity;
    });
  });

  // Default values if no orders exist yet
  if (Object.keys(categoryMap).length === 0) {
    categoryMap['Audio'] = 299.99;
    categoryMap['Accessories'] = 149.98;
    categoryMap['Smart Home'] = 149.99;
  }

  const categoryData = Object.entries(categoryMap).map(([name, value]) => ({
    name,
    value: Number(value.toFixed(2))
  }));

  const COLORS = ['#c5a47e', '#a3845b', '#e5c39a', '#846743', '#4e3f2b'];

  return (
    <div id="dashboard-widgets" className="space-y-8">
      {/* Overview Cards Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4">
        {/* Cart items */}
        <motion.div
          id="widget-cart"
          whileHover={{ y: -4 }}
          onClick={() => onNavigateTo('cart')}
          className="p-5 rounded-2xl bg-[#111111] border border-[#1f1f1f] cursor-pointer flex flex-col justify-between"
        >
          <div className="flex items-center justify-between">
            <span className="text-xs font-semibold uppercase tracking-wider text-zinc-500">Cart Items</span>
            <div className="p-2 rounded-xl bg-[#c5a47e]/10 text-[#c5a47e] border border-[#c5a47e]/20">
              <ShoppingBag className="w-5 h-5" />
            </div>
          </div>
          <div className="mt-4">
            <h3 className="text-3xl font-bold font-serif italic text-[#c5a47e]">{totalCartItems}</h3>
            <p className="text-xs text-zinc-400 mt-1 flex items-center gap-1 hover:text-[#c5a47e] transition-colors">
              View cart checkout <ArrowUpRight className="w-3 h-3 text-[#c5a47e]" />
            </p>
          </div>
        </motion.div>

        {/* Active Orders */}
        <motion.div
          id="widget-active-orders"
          whileHover={{ y: -4 }}
          onClick={() => onNavigateTo('orders')}
          className="p-5 rounded-2xl bg-[#111111] border border-[#1f1f1f] cursor-pointer flex flex-col justify-between"
        >
          <div className="flex items-center justify-between">
            <span className="text-xs font-semibold uppercase tracking-wider text-zinc-500">Active Orders</span>
            <div className="p-2 rounded-xl bg-sky-500/10 text-sky-400 border border-sky-500/20">
              <Package className="w-5 h-5" />
            </div>
          </div>
          <div className="mt-4">
            <h3 className="text-3xl font-bold font-serif italic text-white">{activeOrders.length}</h3>
            <p className="text-xs text-zinc-400 mt-1 flex items-center gap-1 hover:text-[#c5a47e] transition-colors">
              Track processing orders <ArrowUpRight className="w-3 h-3 text-[#c5a47e]" />
            </p>
          </div>
        </motion.div>

        {/* Pending Deliveries */}
        <motion.div
          id="widget-pending-deliveries"
          whileHover={{ y: -4 }}
          onClick={() => {
            if (pendingDeliveries.length > 0) {
              onNavigateTo('track_order', pendingDeliveries[0].id);
            } else {
              onNavigateTo('orders');
            }
          }}
          className="p-5 rounded-2xl bg-[#111111] border border-[#1f1f1f] cursor-pointer flex flex-col justify-between"
        >
          <div className="flex items-center justify-between">
            <span className="text-xs font-semibold uppercase tracking-wider text-zinc-500">In Transit</span>
            <div className="p-2 rounded-xl bg-emerald-500/10 text-emerald-400 border border-emerald-500/20">
              <Truck className="w-5 h-5" />
            </div>
          </div>
          <div className="mt-4">
            <h3 className="text-3xl font-bold font-serif italic text-white">{pendingDeliveries.length}</h3>
            <p className="text-xs text-zinc-400 mt-1 flex items-center gap-1 hover:text-[#c5a47e] transition-colors">
              Live transit details <ArrowUpRight className="w-3 h-3 text-[#c5a47e]" />
            </p>
          </div>
        </motion.div>

        {/* Total Spent / Recent Payments */}
        <motion.div
          id="widget-recent-payments"
          whileHover={{ y: -4 }}
          onClick={() => onNavigateTo('profile')}
          className="p-5 rounded-2xl bg-[#111111] border border-[#1f1f1f] cursor-pointer flex flex-col justify-between"
        >
          <div className="flex items-center justify-between">
            <span className="text-xs font-semibold uppercase tracking-wider text-zinc-500">Total Invested</span>
            <div className="p-2 rounded-xl bg-[#c5a47e]/15 text-[#c5a47e] border border-[#c5a47e]/30">
              <CreditCard className="w-5 h-5" />
            </div>
          </div>
          <div className="mt-4">
            <h3 className="text-2xl font-bold font-serif italic text-[#c5a47e]">${totalSpent.toFixed(2)}</h3>
            <p className="text-xs text-zinc-400 mt-1 flex items-center gap-1 hover:text-[#c5a47e] transition-colors">
              Payment history <ArrowUpRight className="w-3 h-3 text-[#c5a47e]" />
            </p>
          </div>
        </motion.div>

        {/* Total Receipts */}
        <motion.div
          id="widget-receipts"
          whileHover={{ y: -4 }}
          onClick={() => onNavigateTo('receipts')}
          className="p-5 rounded-2xl bg-[#111111] border border-[#1f1f1f] cursor-pointer flex flex-col justify-between"
        >
          <div className="flex items-center justify-between">
            <span className="text-xs font-semibold uppercase tracking-wider text-zinc-500">Invoices</span>
            <div className="p-2 rounded-xl bg-fuchsia-500/10 text-fuchsia-400 border border-fuchsia-500/20">
              <FileSpreadsheet className="w-5 h-5" />
            </div>
          </div>
          <div className="mt-4">
            <h3 className="text-3xl font-bold font-serif italic text-white">{paidOrders.length}</h3>
            <p className="text-xs text-zinc-400 mt-1 flex items-center gap-1 hover:text-[#c5a47e] transition-colors">
              View receipts & PDFs <ArrowUpRight className="w-3 h-3 text-[#c5a47e]" />
            </p>
          </div>
        </motion.div>
      </div>

      {/* Analytics Charts */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Spending Trend Area Chart */}
        <div className="lg:col-span-2 p-6 rounded-2xl bg-[#111111] border border-[#1f1f1f]">
          <div className="flex items-center justify-between mb-6">
            <div>
              <h4 className="text-lg font-bold font-serif italic text-[#c5a47e] flex items-center gap-2">
                <TrendingUp className="w-5 h-5 text-[#c5a47e]" />
                Purchase Trend
              </h4>
              <p className="text-xs text-zinc-400">Track your monthly investments and order volume</p>
            </div>
          </div>
          <div className="h-64 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={spendingData} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
                <defs>
                  <linearGradient id="colorAmount" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#c5a47e" stopOpacity={0.2}/>
                    <stop offset="95%" stopColor="#c5a47e" stopOpacity={0}/>
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" stroke="#1f1f1f" />
                <XAxis dataKey="name" stroke="#52525b" fontSize={11} tickLine={false} />
                <YAxis stroke="#52525b" fontSize={11} tickLine={false} />
                <Tooltip
                  contentStyle={{
                    backgroundColor: '#111111',
                    borderColor: '#1f1f1f',
                    color: '#ffffff',
                    borderRadius: '0.75rem',
                    fontSize: '12px'
                  }}
                />
                <Area type="monotone" dataKey="amount" name="Spent ($)" stroke="#c5a47e" strokeWidth={2} fillOpacity={1} fill="url(#colorAmount)" />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Category breakdown (Pie Chart) */}
        <div className="p-6 rounded-2xl bg-[#111111] border border-[#1f1f1f]">
          <div>
            <h4 className="text-lg font-bold font-serif italic text-[#c5a47e]">Category Distribution</h4>
            <p className="text-xs text-zinc-400 mb-6">Investments segmented by product groups</p>
          </div>
          <div className="h-56 w-full flex items-center justify-center relative">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={categoryData}
                  cx="50%"
                  cy="50%"
                  innerRadius={60}
                  outerRadius={80}
                  paddingAngle={5}
                  dataKey="value"
                >
                  {categoryData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                  ))}
                </Pie>
                <Tooltip
                  formatter={(value) => `$${value}`}
                  contentStyle={{
                    backgroundColor: '#111111',
                    borderColor: '#1f1f1f',
                    borderRadius: '0.75rem',
                    fontSize: '12px'
                  }}
                />
              </PieChart>
            </ResponsiveContainer>
            <div className="absolute text-center">
              <span className="text-xs text-zinc-400 block font-medium">Total Spent</span>
              <span className="text-lg font-bold text-white">${totalSpent.toFixed(2)}</span>
            </div>
          </div>
          <div className="mt-4 flex flex-wrap gap-x-4 gap-y-2 justify-center">
            {categoryData.map((entry, index) => (
              <div key={entry.name} className="flex items-center gap-1.5 text-xs">
                <div className="w-2.5 h-2.5 rounded-full" style={{ backgroundColor: COLORS[index % COLORS.length] }} />
                <span className="text-zinc-400">{entry.name}</span>
                <span className="font-semibold text-zinc-300">({Math.round((entry.value / (totalSpent || 1)) * 100)}%)</span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Recent Activity Table */}
      <div className="p-6 rounded-2xl bg-[#111111] border border-[#1f1f1f]">
        <div className="flex items-center justify-between mb-4">
          <h4 className="text-lg font-bold font-serif italic text-[#c5a47e]">Recent Transactions & Shipment Status</h4>
          <button
            onClick={() => onNavigateTo('orders')}
            className="text-xs text-[#c5a47e] font-medium hover:underline flex items-center gap-1 cursor-pointer"
          >
            Manage All Orders <ExternalLink className="w-3 h-3" />
          </button>
        </div>
        {orders.length === 0 ? (
          <p className="text-sm text-zinc-500 text-center py-6">No previous transactions found.</p>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-left text-sm border-collapse">
              <thead>
                <tr className="border-b border-[#1f1f1f] text-zinc-400 font-medium">
                  <th className="py-3 px-4">Order ID</th>
                  <th className="py-3 px-4">Date</th>
                  <th className="py-3 px-4">Purchased Items</th>
                  <th className="py-3 px-4">Amount</th>
                  <th className="py-3 px-4">Delivery</th>
                  <th className="py-3 px-4 text-right">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#1f1f1f]">
                {orders.map((o) => (
                  <tr key={o.id} className="text-zinc-300 hover:bg-white/5">
                    <td className="py-3 px-4 font-mono font-medium text-[#c5a47e]">{o.id}</td>
                    <td className="py-3 px-4 text-xs">{o.date}</td>
                    <td className="py-3 px-4 text-xs font-medium text-zinc-300">
                      {o.items.map((item) => `${item.product.name} (x${item.quantity})`).join(', ')}
                    </td>
                    <td className="py-3 px-4 font-semibold text-white">${o.total.toFixed(2)}</td>
                    <td className="py-3 px-4">
                      <span
                        className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-semibold ${
                          o.deliveryStatus === 'delivered'
                            ? 'bg-emerald-500/10 border border-emerald-500/20 text-emerald-400'
                            : o.deliveryStatus === 'shipped' || o.deliveryStatus === 'out_for_delivery'
                            ? 'bg-sky-500/10 border border-sky-500/20 text-sky-400'
                            : 'bg-amber-500/10 border border-amber-500/20 text-amber-400'
                        }`}
                      >
                        <span
                          className={`w-1.5 h-1.5 rounded-full ${
                            o.deliveryStatus === 'delivered'
                              ? 'bg-emerald-500'
                              : o.deliveryStatus === 'shipped' || o.deliveryStatus === 'out_for_delivery'
                              ? 'bg-sky-500'
                              : 'bg-amber-500'
                          }`}
                        />
                        {o.deliveryStatus.replace(/_/g, ' ')}
                      </span>
                    </td>
                    <td className="py-3 px-4 text-right">
                      <div className="flex items-center justify-end gap-3">
                        <button
                          onClick={() => onNavigateTo('track_order', o.id)}
                          className="text-xs text-[#c5a47e] hover:underline font-medium cursor-pointer"
                        >
                          Track
                        </button>
                        <button
                          onClick={() => onNavigateTo('receipts', o.id)}
                          className="text-xs text-zinc-400 hover:text-white hover:underline font-medium cursor-pointer"
                        >
                          Receipt
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  );
};
