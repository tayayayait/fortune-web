"use client";

import { useSearchParams, useRouter } from "next/navigation";
import { MOCK_PRODUCTS } from "@/lib/mock-data";
import { useState, Suspense } from "react";
import { Check, ChevronLeft, CreditCard } from "lucide-react";
import { cn } from "@/lib/utils";

function CheckoutContent() {
    const searchParams = useSearchParams();
    const router = useRouter();
    const productId = searchParams.get("productId");
    const product = MOCK_PRODUCTS.find((p) => p.id === productId);

    const [paymentMethod, setPaymentMethod] = useState("NAVER");

    if (!product) return <div className="min-h-screen bg-[#050505] text-white flex items-center justify-center">상품 정보가 없습니다.</div>;

    const handlePayment = () => {
        // Mock Payment Success
        alert(`[개발용] 결제 성공!\n상품명: ${product.title}\n금액: ${product.price}원`);
        router.push("/");
    };

    return (
        <div className="bg-[#050505] min-h-screen pb-24 text-white">
            {/* Header */}
            <div className="bg-[#050505] px-4 py-3 flex items-center gap-3 border-b border-white/10 sticky top-0 z-10">
                <button onClick={() => router.back()} className="-ml-2 p-2 text-gray-400 hover:text-white transition-colors">
                    <ChevronLeft className="w-6 h-6" />
                </button>
                <h1 className="font-bold text-lg">주문/결제</h1>
            </div>

            <div className="p-4 space-y-6">
                {/* Product Info */}
                <section className="bg-[#111] p-4 rounded-2xl border border-white/5">
                    <h2 className="font-bold mb-4 text-sm text-gray-400">주문 상품</h2>
                    <div className="flex gap-4">
                        <img src={product.imageUrl} className="w-20 h-20 rounded-xl object-cover bg-gray-800" alt="product" />
                        <div className="flex flex-col justify-center">
                            <h3 className="font-bold text-base mb-1 text-white">{product.title}</h3>
                            <div className="flex items-center gap-2">
                                <span className="font-bold text-primary text-lg">{product.price.toLocaleString()}원</span>
                                <span className="text-xs text-gray-500 line-through">{product.originalPrice.toLocaleString()}원</span>
                            </div>
                        </div>
                    </div>
                </section>

                {/* User Info (Mock) */}
                <section className="bg-[#111] p-4 rounded-2xl border border-white/5">
                    <h2 className="font-bold mb-4 text-sm text-gray-400">주문자 정보</h2>
                    <div className="space-y-3 text-sm">
                        <div className="flex justify-between items-center py-1">
                            <span className="text-gray-500">이름</span>
                            <span className="text-white font-medium">홍길동</span>
                        </div>
                        <div className="flex justify-between items-center py-1">
                            <span className="text-gray-500">연락처</span>
                            <span className="text-white font-medium">010-0000-0000</span>
                        </div>
                    </div>
                </section>

                {/* Payment Method */}
                <section className="bg-[#111] p-4 rounded-2xl border border-white/5">
                    <h2 className="font-bold mb-4 text-sm text-gray-400">결제 수단</h2>
                    <div className="grid grid-cols-2 gap-3">
                        {[
                            { id: "NAVER", label: "네이버페이", bg: "bg-[#03C75A] text-white border-[#03C75A]" },
                            { id: "KAKAO", label: "카카오페이", bg: "bg-[#FEE500] text-black border-[#FEE500]" },
                            { id: "CARD", label: "신용카드", bg: "bg-white text-black border-white" },
                            { id: "TOSS", label: "토스페이", bg: "bg-blue-500 text-white border-blue-500" },
                        ].map((method) => (
                            <button
                                key={method.id}
                                onClick={() => setPaymentMethod(method.id)}
                                className={cn(
                                    "py-3.5 rounded-xl text-sm font-bold border transition-all relative overflow-hidden opacity-50 hover:opacity-80",
                                    paymentMethod === method.id ? "opacity-100 ring-2 ring-white/20 transform scale-[1.02]" : "border-transparent",
                                    method.bg
                                )}
                            >
                                {method.label}
                                {paymentMethod === method.id && (
                                    <div className="absolute top-1.5 right-1.5 bg-black/20 rounded-full p-0.5">
                                        <Check className="w-3 h-3 text-current" />
                                    </div>
                                )}
                            </button>
                        ))}
                    </div>
                </section>
            </div>

            {/* Bottom Payment Button */}
            <div className="fixed bottom-0 left-0 right-0 max-w-[430px] mx-auto bg-[#050505] p-4 border-t border-white/10 z-50">
                <button
                    onClick={handlePayment}
                    className="w-full bg-primary text-black font-bold py-4 rounded-xl text-lg shadow-[0_0_20px_rgba(252,205,42,0.3)] hover:bg-primary/90 transition-all active:scale-[0.98]"
                >
                    {product.price.toLocaleString()}원 결제하기
                </button>
            </div>
        </div>
    );
}

export default function CheckoutPage() {
    return (
        <Suspense fallback={<div className="min-h-screen bg-[#050505] text-white flex items-center justify-center">Loading...</div>}>
            <CheckoutContent />
        </Suspense>
    );
}
