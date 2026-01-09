"use client";

import { useState } from "react";
import Link from "next/link";
import { MOCK_PRODUCTS } from "@/lib/mock-data";
import { ProductCard } from "@/components/product/ProductCard";
import { motion, AnimatePresence } from "framer-motion";
import { cn } from "@/lib/utils";

type Category = "all" | "newyear" | "compatibility" | "general";

const CATEGORIES: { id: Category; label: string }[] = [
  { id: "all", label: "홈" },
  { id: "newyear", label: "신년운세" },
  { id: "compatibility", label: "궁합" },
  { id: "general", label: "종합사주" },
];

export default function Home() {
  const [activeCategory, setActiveCategory] = useState<Category>("all");

  const filteredProducts =
    activeCategory === "all"
      ? MOCK_PRODUCTS
      : MOCK_PRODUCTS.filter((p) => p.category === activeCategory);

  return (
    <div className="pb-20">
      {/* Sticky Category Navigation */}
      <nav className="sticky top-0 z-50 bg-[#050505]/90 backdrop-blur-md border-b border-white/5">
        {/* Top Bar */}
        <div className="h-14 flex items-center justify-between px-4 border-b border-white/5">
          <span className="text-xl font-bold tracking-tighter text-white">
            UMG<span className="text-primary">.</span>KR
          </span>
          <Link
            href="/profile"
            className="text-sm text-gray-400 hover:text-primary transition-colors flex items-center"
          >
            로그인 해주세요
            <span className="ml-1">›</span>
          </Link>
        </div>
        {/* Category Tabs */}
        <div className="flex overflow-x-auto scrollbar-hide">
          {CATEGORIES.map((cat) => {
            const isActive = activeCategory === cat.id;
            return (
              <button
                key={cat.id}
                onClick={() => setActiveCategory(cat.id)}
                className={cn(
                  "flex-1 min-w-[80px] text-center py-3 text-sm transition-all relative",
                  isActive
                    ? "text-primary font-bold"
                    : "text-gray-400 hover:text-gray-200"
                )}
              >
                {cat.label}
                {isActive && (
                  <motion.span
                    layoutId="activeTab"
                    className="absolute bottom-0 left-0 w-full h-[2px] bg-primary shadow-[0_0_10px_rgba(252,205,42,0.5)]"
                    transition={{ type: "spring", stiffness: 400, damping: 30 }}
                  />
                )}
              </button>
            );
          })}
        </div>
      </nav>

      {/* Hero Banner - Only show on "Home" */}
      <AnimatePresence mode="wait">
        {activeCategory === "all" && (
          <motion.div
            key="hero"
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.3, ease: "easeInOut" }}
            className="overflow-hidden"
          >
            <div className="w-full h-[420px] relative overflow-hidden bg-black">
              {/* Background Overlay */}
              <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,_var(--tw-gradient-stops))] from-amber-900/20 via-black to-black opacity-80" />

              {/* Decorative Elements */}
              <div className="absolute top-0 left-0 w-full h-full opacity-30">
                <motion.div
                  animate={{
                    scale: [1, 1.2, 1],
                    opacity: [0.2, 0.4, 0.2],
                  }}
                  transition={{
                    duration: 4,
                    repeat: Infinity,
                    ease: "easeInOut",
                  }}
                  className="absolute top-[10%] left-[10%] w-32 h-32 bg-primary/20 blur-[60px] rounded-full"
                />
                <motion.div
                  animate={{
                    scale: [1, 1.3, 1],
                    opacity: [0.3, 0.5, 0.3],
                  }}
                  transition={{
                    duration: 5,
                    repeat: Infinity,
                    ease: "easeInOut",
                    delay: 1,
                  }}
                  className="absolute bottom-[20%] right-[10%] w-40 h-40 bg-purple-900/40 blur-[80px] rounded-full"
                />
              </div>

              <div className="relative z-10 h-full flex flex-col items-center justify-center text-center px-6 pt-10">
                <motion.span
                  initial={{ opacity: 0, y: -20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.2 }}
                  className="text-primary text-sm font-bold tracking-widest mb-4 border border-primary/30 px-3 py-1 rounded-full bg-black/50 backdrop-blur-sm"
                >
                  2026 E-SAJU OPEN
                </motion.span>
                <motion.h2
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.3 }}
                  className="text-4xl font-bold mb-4 text-white leading-tight"
                >
                  당신의 운명, <br />
                  <span className="text-primary">지금</span> 확인하세요.
                </motion.h2>
                <motion.p
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.4 }}
                  className="text-gray-400 text-sm mb-8 leading-relaxed max-w-[280px]"
                >
                  수천 년의 데이터를 기반으로 한
                  <br />
                  정통 사주풀이를 경험해보세요.
                </motion.p>
                <motion.button
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ delay: 0.5, type: "spring" }}
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.98 }}
                  className="bg-primary text-black font-bold px-8 py-3.5 rounded-lg hover:bg-primary/90 transition-all shadow-[0_0_20px_rgba(252,205,42,0.4)]"
                >
                  내 운세 무료보기
                </motion.button>
              </div>

              {/* Bottom Fade */}
              <div className="absolute bottom-0 left-0 w-full h-24 bg-gradient-to-t from-[#050505] to-transparent" />
            </div>

            {/* Categories Icons */}
            <div className="grid grid-cols-4 gap-2 px-4 -mt-6 relative z-20 mb-10">
              {[
                { label: "신년운세", icon: "🌅", cat: "newyear" as Category },
                { label: "토정비결", icon: "📜", cat: "newyear" as Category },
                { label: "궁합", icon: "💑", cat: "compatibility" as Category },
                { label: "재물운", icon: "💰", cat: "general" as Category },
              ].map((item, i) => (
                <motion.div
                  key={item.label}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.5 + i * 0.1 }}
                  onClick={() => setActiveCategory(item.cat)}
                  className="flex flex-col items-center gap-2 group cursor-pointer"
                >
                  <div className="w-16 h-16 bg-[#1a1a1a] border border-white/10 rounded-2xl flex items-center justify-center text-2xl shadow-lg group-hover:border-primary/50 transition-colors">
                    {item.icon}
                  </div>
                  <span className="text-xs font-medium text-gray-400 group-hover:text-primary transition-colors">
                    {item.label}
                  </span>
                </motion.div>
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Product List */}
      <section className="px-4 mt-6">
        <motion.div
          key={activeCategory}
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.3 }}
          className="flex items-center justify-between mb-6"
        >
          <h2 className="text-xl font-bold text-white flex items-center">
            {activeCategory === "all" && (
              <>
                인기 <span className="text-primary ml-1.5">운세</span>
              </>
            )}
            {activeCategory === "newyear" && "신년운세"}
            {activeCategory === "compatibility" && "궁합 분석"}
            {activeCategory === "general" && "종합 사주"}
          </h2>
          <span className="text-xs text-gray-500 underline cursor-pointer hover:text-gray-300">
            전체보기
          </span>
        </motion.div>

        <motion.div
          layout
          className="flex flex-col gap-8"
        >
          <AnimatePresence mode="popLayout">
            {filteredProducts.map((product, index) => (
              <motion.div
                key={product.id}
                layout
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.95 }}
                transition={{ duration: 0.3, delay: index * 0.05 }}
              >
                <ProductCard product={product} />
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>
      </section>
    </div>
  );
}
