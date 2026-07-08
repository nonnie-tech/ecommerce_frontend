/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { motion } from 'motion/react';
import { Star, ShoppingCart, ArrowRight, Eye, ShieldAlert } from 'lucide-react';
import { Product } from '../types';

interface ProductCardProps {
  product: Product;
  onSelect: () => void;
  onAddToCart: (p: Product) => void;
  onBuyNow: (p: Product) => void;
}

export const ProductCard: React.FC<ProductCardProps> = ({
  product,
  onSelect,
  onAddToCart,
  onBuyNow
}) => {
  const isOutOfStock = product.stock === 0;

  return (
    <motion.div
      id={`product-card-${product.id}`}
      whileHover={{ y: -6 }}
      className="group relative flex flex-col justify-between overflow-hidden bg-[#111111] border border-[#1f1f1f] rounded-2xl transition-shadow hover:shadow-2xl"
    >
      {/* Product Image Wrapper */}
      <div className="relative aspect-video w-full overflow-hidden bg-[#050505]">
        {/* Hover overlay */}
        <div className="absolute inset-0 z-10 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center gap-3">
          <button
            onClick={onSelect}
            className="p-3 bg-[#111111] hover:bg-[#1f1f1f] border border-[#333] text-white rounded-2xl shadow-md transition-transform scale-90 group-hover:scale-100 duration-200 cursor-pointer"
            title="View Details"
          >
            <Eye className="w-5 h-5" />
          </button>
        </div>

        <img
          src={product.images[0]}
          alt={product.name}
          className="h-full w-full object-cover object-center transition-transform duration-500 group-hover:scale-105 opacity-90"
        />

        {/* Floating Category Tag */}
        <span className="absolute top-4 left-4 z-20 gold-pill">
          {product.category}
        </span>

        {/* Condition Badges */}
        <div className="absolute top-4 right-4 z-20 flex flex-col gap-1.5">
          {product.isNew && (
            <span className="px-2.5 py-1 bg-[#c5a47e] text-black text-[9px] font-bold uppercase tracking-widest rounded-lg shadow-xs">
              New
            </span>
          )}
          {product.isPopular && (
            <span className="px-2.5 py-1 bg-zinc-800 text-[#c5a47e] border border-zinc-700 text-[9px] font-bold uppercase tracking-widest rounded-lg shadow-xs">
              Popular
            </span>
          )}
        </div>
      </div>

      {/* Product Information */}
      <div className="p-5 flex-1 flex flex-col justify-between">
        <div className="space-y-2">
          {/* Rating */}
          <div className="flex items-center gap-1">
            <div className="flex items-center gap-0.5 text-[#c5a47e]">
              {Array.from({ length: 5 }).map((_, i) => (
                <Star
                  key={i}
                  className={`w-3.5 h-3.5 fill-current ${
                    i < Math.floor(product.rating) ? 'text-[#c5a47e]' : 'text-zinc-800'
                  }`}
                />
              ))}
            </div>
            <span className="text-[10px] text-zinc-500 font-bold">({product.reviewsCount})</span>
          </div>

          {/* Title */}
          <h3
            onClick={onSelect}
            className="font-serif italic font-bold text-lg text-white hover:text-[#c5a47e] cursor-pointer line-clamp-1 transition-colors"
          >
            {product.name}
          </h3>

          {/* Description */}
          <p className="text-xs text-zinc-400 line-clamp-2 leading-relaxed">
            {product.description}
          </p>
        </div>

        {/* Stock, Price, Action Grid */}
        <div className="mt-5 space-y-4 pt-4 border-t border-[#1f1f1f]">
          <div className="flex items-center justify-between">
            <div>
              <span className="text-[10px] text-zinc-500 uppercase tracking-widest block font-bold">Investment</span>
              <span className="text-xl font-bold text-[#c5a47e] font-display">${product.price.toFixed(2)}</span>
            </div>

            {/* Stock Count Badge */}
            <div>
              {isOutOfStock ? (
                <span className="inline-flex items-center gap-1 text-[10px] font-bold text-rose-400 bg-rose-950/20 px-2 py-0.5 rounded-lg border border-rose-900/30">
                  <ShieldAlert className="w-3 h-3" /> Sold Out
                </span>
              ) : product.stock <= 5 ? (
                <span className="inline-flex items-center text-[10px] font-bold text-[#c5a47e] bg-[#c5a47e]/10 px-2 py-0.5 rounded-lg">
                  Only {product.stock} left!
                </span>
              ) : (
                <span className="inline-flex items-center text-[10px] font-bold text-emerald-400 bg-emerald-950/20 px-2 py-0.5 rounded-lg">
                  {product.stock} in stock
                </span>
              )}
            </div>
          </div>

          {/* Core Buttons */}
          <div className="grid grid-cols-2 gap-2">
            <button
              id={`add-to-cart-btn-${product.id}`}
              disabled={isOutOfStock}
              onClick={() => onAddToCart(product)}
              className="flex items-center justify-center gap-1.5 px-3 py-2 border border-[#333333] hover:border-[#555555] disabled:border-zinc-800 disabled:text-zinc-600 text-white hover:text-gray-200 bg-transparent rounded-lg text-xs font-semibold transition-all cursor-pointer disabled:cursor-not-allowed"
            >
              <ShoppingCart className="w-3.5 h-3.5" /> Add
            </button>
            <button
              id={`buy-now-btn-${product.id}`}
              disabled={isOutOfStock}
              onClick={() => onBuyNow(product)}
              className="flex items-center justify-center gap-1 px-3 py-2 bg-[#c5a47e] hover:bg-[#b3916b] disabled:bg-zinc-800 disabled:text-zinc-600 text-black rounded-lg text-xs font-bold transition-all cursor-pointer disabled:cursor-not-allowed"
            >
              Buy Now <ArrowRight className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>
      </div>
    </motion.div>
  );
};
