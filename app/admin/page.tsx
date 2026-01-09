"use client";

import { useState } from "react";
import { MOCK_PRODUCTS, Product } from "@/lib/mock-data";
import { Download, Edit, Save, Trash } from "lucide-react";

export default function AdminPage() {
    const [isLoggedIn, setIsLoggedIn] = useState(false);
    const [password, setPassword] = useState("");
    const [activeTab, setActiveTab] = useState<"PRODUCTS" | "ORDERS">("PRODUCTS");
    const [products, setProducts] = useState(MOCK_PRODUCTS);
    const [editingId, setEditingId] = useState<string | null>(null);

    // Mock Orders
    const [orders] = useState([
        { id: "o1", date: "2024-01-09", product: "신년운세", name: "홍길동", price: 15900, status: "결제완료" },
        { id: "o2", date: "2024-01-09", product: "궁합", name: "김철수", price: 24900, status: "결제완료" },
        { id: "o3", date: "2024-01-08", product: "신년운세", name: "이영희", price: 15900, status: "환불" },
    ]);

    const handleLogin = () => {
        if (password === "1234") {
            setIsLoggedIn(true);
        } else {
            alert("비밀번호가 틀렸습니다. (1234)");
        }
    };

    const handleDownloadExcel = () => {
        const csvContent = "data:text/csv;charset=utf-8,"
            + "주문번호,날짜,상품명,구매자,금액,상태\n"
            + orders.map(o => `${o.id},${o.date},${o.product},${o.name},${o.price},${o.status}`).join("\n");

        const encodedUri = encodeURI(csvContent);
        const link = document.createElement("a");
        link.setAttribute("href", encodedUri);
        link.setAttribute("download", "orders.csv");
        document.body.appendChild(link);
        link.click();
    };

    const handleSaveProduct = (id: string, newProduct: Partial<Product>) => {
        setProducts(products.map(p => p.id === id ? { ...p, ...newProduct } : p));
        setEditingId(null);
    };

    if (!isLoggedIn) {
        return (
            <div className="min-h-screen flex items-center justify-center bg-gray-100">
                <div className="bg-white p-8 rounded-xl shadow-lg w-80">
                    <h1 className="text-xl font-bold mb-4 text-center">관리자 로그인</h1>
                    <input
                        type="password"
                        className="w-full border p-2 rounded mb-4"
                        placeholder="비밀번호 (1234)"
                        value={password}
                        onChange={e => setPassword(e.target.value)}
                    />
                    <button onClick={handleLogin} className="w-full bg-black text-white py-2 rounded font-bold">로그인</button>
                </div>
            </div>
        );
    }

    return (
        <div className="min-h-screen bg-gray-50 pb-20">
            <header className="bg-white border-b px-4 py-3 flex justify-between items-center sticky top-0 z-10">
                <h1 className="font-bold">관리자 페이지</h1>
                <button onClick={() => setIsLoggedIn(false)} className="text-xs text-gray-400 underline">로그아웃</button>
            </header>

            <div className="p-4">
                {/* Tabs */}
                <div className="flex bg-gray-200 p-1 rounded-lg mb-6">
                    <button
                        onClick={() => setActiveTab("PRODUCTS")}
                        className={`flex-1 py-2 text-sm font-bold rounded-md transition-colors ${activeTab === "PRODUCTS" ? "bg-white shadow-sm" : "text-gray-500"}`}
                    >
                        상품 관리
                    </button>
                    <button
                        onClick={() => setActiveTab("ORDERS")}
                        className={`flex-1 py-2 text-sm font-bold rounded-md transition-colors ${activeTab === "ORDERS" ? "bg-white shadow-sm" : "text-gray-500"}`}
                    >
                        주문 내역
                    </button>
                </div>

                {activeTab === "PRODUCTS" && (
                    <div className="space-y-4">
                        {products.map(product => (
                            <div key={product.id} className="bg-white p-4 rounded-xl shadow-sm border">
                                <div className="flex gap-4">
                                    <img src={product.imageUrl} className="w-20 h-20 bg-gray-100 rounded object-cover" />
                                    <div className="flex-1">
                                        {editingId === product.id ? (
                                            <div className="space-y-2">
                                                <input
                                                    defaultValue={product.title}
                                                    className="w-full border p-1 text-sm rounded"
                                                    id={`title-${product.id}`}
                                                />
                                                <div className="flex gap-2">
                                                    <input
                                                        defaultValue={product.price}
                                                        type="number"
                                                        className="w-1/2 border p-1 text-sm rounded"
                                                        id={`price-${product.id}`}
                                                    />
                                                    <input
                                                        defaultValue={product.originalPrice}
                                                        type="number"
                                                        className="w-1/2 border p-1 text-sm rounded"
                                                        id={`orig-${product.id}`}
                                                    />
                                                </div>
                                            </div>
                                        ) : (
                                            <>
                                                <h3 className="font-bold text-sm mb-1">{product.title}</h3>
                                                <div className="text-sm">
                                                    <span className="font-bold text-red-500">{product.price.toLocaleString()}원</span>
                                                    <span className="text-xs text-gray-400 line-through ml-2">{product.originalPrice.toLocaleString()}원</span>
                                                </div>
                                            </>
                                        )}
                                    </div>
                                </div>

                                <div className="flex justify-end gap-2 mt-3 pt-3 border-t">
                                    {editingId === product.id ? (
                                        <button
                                            onClick={() => {
                                                const title = (document.getElementById(`title-${product.id}`) as HTMLInputElement).value;
                                                const price = Number((document.getElementById(`price-${product.id}`) as HTMLInputElement).value);
                                                const originalPrice = Number((document.getElementById(`orig-${product.id}`) as HTMLInputElement).value);
                                                handleSaveProduct(product.id, { title, price, originalPrice });
                                            }}
                                            className="flex items-center gap-1 bg-black text-white px-3 py-1.5 rounded text-xs"
                                        >
                                            <Save className="w-3 h-3" /> 저장
                                        </button>
                                    ) : (
                                        <button
                                            onClick={() => setEditingId(product.id)}
                                            className="flex items-center gap-1 bg-gray-100 px-3 py-1.5 rounded text-xs hover:bg-gray-200"
                                        >
                                            <Edit className="w-3 h-3" /> 수정
                                        </button>
                                    )}
                                </div>
                            </div>
                        ))}
                    </div>
                )}

                {activeTab === "ORDERS" && (
                    <div>
                        <div className="flex justify-between items-center mb-4">
                            <h2 className="font-bold text-sm">최근 주문 3건</h2>
                            <button onClick={handleDownloadExcel} className="flex items-center gap-1 text-xs bg-green-600 text-white px-3 py-1.5 rounded hover:bg-green-700">
                                <Download className="w-3 h-3" /> 엑셀 다운로드
                            </button>
                        </div>

                        <div className="bg-white rounded-xl shadow-sm border overflow-hidden">
                            <table className="w-full text-sm text-left">
                                <thead className="bg-gray-50 text-gray-500 font-medium border-b">
                                    <tr>
                                        <th className="p-3">주문일</th>
                                        <th className="p-3">상품</th>
                                        <th className="p-3">구매자</th>
                                        <th className="p-3 text-right">금액</th>
                                    </tr>
                                </thead>
                                <tbody className="divide-y">
                                    {orders.map(order => (
                                        <tr key={order.id}>
                                            <td className="p-3 text-gray-500">{order.date}</td>
                                            <td className="p-3 font-medium">{order.product}</td>
                                            <td className="p-3">{order.name}</td>
                                            <td className="p-3 text-right font-bold">{order.price.toLocaleString()}</td>
                                        </tr>
                                    ))}
                                </tbody>
                            </table>
                        </div>
                    </div>
                )}
            </div>
        </div>
    );
}
