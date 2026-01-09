"use client";

import { useParams } from "next/navigation";
import { MOCK_PRODUCTS } from "@/lib/mock-data";
import { useState } from "react";
import { OrderFunnel } from "@/components/funnel/OrderFunnel";
import { ProductDetail } from "@/components/product/ProductDetail";

export default function ProductDetailPage() {
    const params = useParams();
    const id = params.id as string;
    const product = MOCK_PRODUCTS.find((p) => p.id === id);

    const [showFunnel, setShowFunnel] = useState(false);

    if (!product) {
        return (
            <div className="min-h-screen flex items-center justify-center text-gray-400 bg-[#050505]">
                상품을 찾을 수 없습니다.
            </div>
        );
    }

    return (
        <>
            <ProductDetail product={product} onPurchase={() => setShowFunnel(true)} />

            {showFunnel && (
                <div className="fixed inset-0 z-[60] bg-[#050505] animate-in slide-in-from-bottom duration-300">
                    <div className="h-full overflow-y-auto">
                        <OrderFunnel product={product} onClose={() => setShowFunnel(false)} />
                    </div>
                </div>
            )}
        </>
    );
}
