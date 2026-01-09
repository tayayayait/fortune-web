import Link from "next/link";
import { Product } from "@/lib/mock-data";
import { Star } from "lucide-react";

interface ProductCardProps {
    product: Product;
}

export function ProductCard({ product }: ProductCardProps) {
    const discountRate = Math.round(
        ((product.originalPrice - product.price) / product.originalPrice) * 100
    );

    return (
        <Link href={`/product/${product.id}`} className="block group mb-6">
            <div className="relative aspect-[4/3] overflow-hidden rounded-xl bg-gray-900 mb-3 border border-white/5">
                <img
                    src={product.imageUrl}
                    alt={product.title}
                    className="object-cover w-full h-full transition-transform duration-500 group-hover:scale-105 opacity-90 group-hover:opacity-100"
                />
                {/* Badge */}
                <div className="absolute top-0 left-0 bg-primary/90 text-black text-[11px] font-bold px-3 py-1.5 rounded-br-lg backdrop-blur-sm">
                    BEST
                </div>
            </div>

            <div className="space-y-1.5 px-1">
                <h3 className="text-lg font-bold text-white leading-snug">
                    {product.title}
                </h3>

                <div className="flex items-center justify-between">
                    <div className="flex items-center gap-1.5 text-xs text-gray-400">
                        <Star className="w-3.5 h-3.5 text-primary fill-primary" />
                        <span className="text-gray-300 font-medium">{product.rating}</span>
                        <span>({product.sales.toLocaleString()})</span>
                    </div>

                    <div className="flex items-baseline gap-2">
                        <span className="text-primary font-bold text-lg">
                            {product.price.toLocaleString()}원
                        </span>
                        <span className="text-gray-600 text-xs decoration-gray-600 line-through">
                            {product.originalPrice.toLocaleString()}원
                        </span>
                    </div>
                </div>

                <div className="flex items-center justify-between mt-2 pt-2 border-t border-white/10">
                    <span className="text-xs text-gray-500">지금 바로 확인하세요</span>
                    <div className="text-xs text-primary font-bold border border-primary/30 px-2 py-0.5 rounded">
                        {discountRate}% OFF
                    </div>
                </div>
            </div>
        </Link>
    );
}
