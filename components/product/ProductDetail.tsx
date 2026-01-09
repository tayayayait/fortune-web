"use client";

import { useState } from "react";
import { Product } from "@/lib/mock-data";
import { Star, ChevronLeft, Share2, Info, MessageSquare, ShieldCheck } from "lucide-react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { cn } from "@/lib/utils";

interface ProductDetailProps {
    product: Product;
    onPurchase: () => void;
}

const TABS = [
    { id: "info", label: "운세설명", icon: Info },
    { id: "reviews", label: "구매후기", icon: MessageSquare },
    { id: "refund", label: "환불규정", icon: ShieldCheck },
];

export function ProductDetail({ product, onPurchase }: ProductDetailProps) {
    const router = useRouter();
    const [activeTab, setActiveTab] = useState("info");

    const discountRate = Math.round(
        ((product.originalPrice - product.price) / product.originalPrice) * 100
    );

    return (
        <div className="relative min-h-screen pb-24 bg-[#050505] text-white">
            {/* Sticky Header */}
            <div className="fixed top-0 left-0 right-0 z-40 h-14 bg-black/50 backdrop-blur-md flex items-center justify-between px-4 max-w-[430px] mx-auto border-b border-white/5">
                <button onClick={() => router.back()} className="p-2 -ml-2 text-white hover:text-primary transition-colors">
                    <ChevronLeft className="w-6 h-6" />
                </button>
                <span className="text-sm font-medium text-white/90 truncate max-w-[200px]">{product.title}</span>
                <button className="p-2 -mr-2 text-white hover:text-primary transition-colors">
                    <Share2 className="w-5 h-5" />
                </button>
            </div>

            {/* Hero Image */}
            <div className="relative w-full aspect-[4/5] bg-gray-900 overflow-hidden">
                <img
                    src={product.imageUrl}
                    alt={product.title}
                    className="w-full h-full object-cover opacity-90"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#050505] via-transparent to-black/30" />

                <div className="absolute bottom-0 left-0 w-full p-6 pt-20 bg-gradient-to-t from-[#050505] to-transparent">
                    <div className="inline-block bg-primary text-black text-[10px] font-bold px-2 py-1 rounded mb-2">
                        BEST SELLER
                    </div>
                    <h1 className="text-2xl font-bold leading-tight mb-2 text-shadow-sm">{product.title}</h1>
                    <div className="flex items-center gap-2 text-sm">
                        <Star className="w-4 h-4 text-primary fill-primary" />
                        <span className="font-bold">{product.rating}</span>
                        <span className="text-gray-400">({product.sales.toLocaleString()}명 참여)</span>
                    </div>
                </div>
            </div>

            {/* Price Info */}
            <div className="px-6 py-6 border-b border-white/5 bg-[#0a0a0a]">
                <div className="flex items-baseline justify-between mb-2">
                    <span className="text-gray-400 text-sm line-through">{product.originalPrice.toLocaleString()}원</span>
                    <span className="text-primary text-sm font-bold border border-primary/30 px-2 rounded">{discountRate}% OFF</span>
                </div>
                <div className="text-3xl font-bold text-white flex items-center gap-2">
                    {product.price.toLocaleString()}<span className="text-xl font-normal text-gray-400">원</span>
                </div>
                <p className="mt-4 text-sm text-gray-400 leading-relaxed break-keep">
                    {product.description}
                </p>
            </div>

            {/* Tabs */}
            <div className="sticky top-14 z-30 bg-[#050505] border-b border-white/10">
                <div className="flex">
                    {TABS.map((tab) => {
                        const Icon = tab.icon;
                        const isActive = activeTab === tab.id;
                        return (
                            <button
                                key={tab.id}
                                onClick={() => setActiveTab(tab.id)}
                                className={cn(
                                    "flex-1 flex items-center justify-center gap-1.5 py-4 text-sm font-medium transition-all relative",
                                    isActive ? "text-primary bg-white/5" : "text-gray-500 hover:text-gray-300"
                                )}
                            >
                                <Icon className="w-4 h-4" />
                                {tab.label}
                                {isActive && <div className="absolute bottom-0 left-0 w-full h-0.5 bg-primary shadow-[0_0_10px_rgba(252,205,42,0.5)]" />}
                            </button>
                        );
                    })}
                </div>
            </div>

            {/* Tab Content Area (Placeholder) */}
            <div className="min-h-[400px] p-6 bg-[#050505]">
                {activeTab === 'info' && (
                    <div className="space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-500">
                        <div className="bg-[#111] p-6 rounded-2xl border border-white/5">
                            <h3 className="text-lg font-bold text-white mb-4">이런 분들께 <span className="text-primary">추천</span>합니다</h3>
                            <ul className="space-y-3">
                                <li className="flex items-start gap-3 text-sm text-gray-300">
                                    <span className="text-primary mt-1">✓</span>
                                    2026년 신년 운세가 궁금하신 분
                                </li>
                                <li className="flex items-start gap-3 text-sm text-gray-300">
                                    <span className="text-primary mt-1">✓</span>
                                    중요한 결정을 앞두고 계신 분
                                </li>
                                <li className="flex items-start gap-3 text-sm text-gray-300">
                                    <span className="text-primary mt-1">✓</span>
                                    나의 재물운과 사업운을 알고 싶으신 분
                                </li>
                            </ul>
                        </div>

                        <div className="aspect-video bg-gray-900 rounded-xl overflow-hidden relative">
                            {/* Placeholder for content image */}
                            <div className="absolute inset-0 flex items-center justify-center text-gray-600 border border-white/5">
                                상세 이미지 영역
                            </div>
                        </div>
                    </div>
                )}
                {activeTab === 'reviews' && (
                    <div className="text-center py-20 text-gray-500 animate-in fade-in slide-in-from-bottom-4 duration-500">
                        리뷰 준비중입니다.
                    </div>
                )}
                {activeTab === 'refund' && (
                    <div className="text-sm text-gray-400 leading-relaxed animate-in fade-in slide-in-from-bottom-4 duration-500">
                        <p>디지털 콘텐츠 특성상 결제 후 열람 시 환불이 불가능합니다.</p>
                    </div>
                )}
            </div>

            {/* Bottom Floating Action Button */}
            <div className="fixed bottom-0 left-0 right-0 z-50 p-4 bg-gradient-to-t from-black via-black/90 to-transparent max-w-[430px] mx-auto">
                <button
                    onClick={onPurchase}
                    className="w-full bg-primary text-black font-bold text-lg h-14 rounded-xl shadow-[0_0_20px_rgba(252,205,42,0.3)] hover:bg-primary/90 transition-all active:scale-[0.98] flex items-center justify-center gap-2"
                >
                    사주 확인하기
                </button>
            </div>
        </div>
    );
}
