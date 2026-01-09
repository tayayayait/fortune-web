"use client";

import { motion } from "framer-motion";
import { ChevronLeft } from "lucide-react";
import { useRouter } from "next/navigation";

export default function ProfilePage() {
    const router = useRouter();

    return (
        <div className="min-h-screen bg-[#050505] text-white flex flex-col">
            {/* Header */}
            <header className="h-14 flex items-center px-4 border-b border-white/5">
                <button
                    onClick={() => router.back()}
                    className="p-1 -ml-1 text-gray-400 hover:text-white transition-colors"
                >
                    <ChevronLeft className="w-6 h-6" />
                </button>
                <span className="flex-1 text-center font-bold text-sm text-gray-200">
                    프로필
                </span>
                <div className="w-6" /> {/* Spacer for centering */}
            </header>

            {/* Main Content */}
            <main className="flex-1 flex flex-col px-6 pt-12">
                {/* Logo */}
                <motion.div
                    initial={{ opacity: 0, y: -10 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.1 }}
                    className="text-center mb-8"
                >
                    <span className="text-2xl font-bold tracking-tighter text-gray-400">
                        UMG<span className="text-primary">.</span>KR
                    </span>
                </motion.div>

                {/* Benefits Highlight */}
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.2 }}
                    className="text-center mb-6"
                >
                    <div className="inline-flex items-center gap-3 text-2xl font-bold mb-4">
                        <span className="text-gray-400">90일</span>
                        <span className="text-primary">→</span>
                        <span className="text-white">무제한</span>
                    </div>
                </motion.div>

                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.3 }}
                    className="mb-8"
                >
                    <h1 className="text-2xl font-bold leading-tight mb-2">
                        로그인 한번으로
                        <br />
                        언제든 다시봐요
                    </h1>
                    <p className="text-gray-500 text-sm">
                        카카오 로그인하면 무제한 다시보기
                    </p>
                </motion.div>

                {/* Kakao Icon Decoration */}
                <motion.div
                    initial={{ opacity: 0, scale: 0.8 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ delay: 0.4, type: "spring" }}
                    className="flex justify-end mb-auto"
                >
                    <div className="relative">
                        <div className="w-24 h-24 bg-[#FEE500] rounded-2xl flex items-center justify-center shadow-lg transform rotate-6">
                            <span className="text-4xl">💬</span>
                        </div>
                        <div className="absolute -top-2 -right-2 w-8 h-8 bg-[#3B1C0A] rounded-full flex items-center justify-center">
                            <span className="text-white text-xs font-bold">TALK</span>
                        </div>
                    </div>
                </motion.div>
            </main>

            {/* Bottom Actions */}
            <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.5 }}
                className="px-6 pb-8"
            >
                {/* Kakao Login Button */}
                <button className="w-full bg-[#FEE500] text-[#3B1C0A] font-bold py-4 rounded-xl flex items-center justify-center gap-2 hover:bg-[#FDD835] transition-colors shadow-lg">
                    <svg
                        width="20"
                        height="20"
                        viewBox="0 0 20 20"
                        fill="none"
                        xmlns="http://www.w3.org/2000/svg"
                    >
                        <path
                            fillRule="evenodd"
                            clipRule="evenodd"
                            d="M10 2C5.02944 2 1 5.16751 1 9.09091C1 11.6033 2.79894 13.8131 5.43313 15.0502L4.43348 18.3782C4.35261 18.6517 4.66307 18.8722 4.90358 18.7138L8.93065 16.0685C9.28128 16.1162 9.63788 16.1818 10 16.1818C14.9706 16.1818 19 12.9143 19 9.09091C19 5.16751 14.9706 2 10 2Z"
                            fill="#3B1C0A"
                        />
                    </svg>
                    카카오로 다시보기
                </button>

                {/* Guest Option */}
                <button
                    onClick={() => router.back()}
                    className="w-full mt-4 text-gray-500 text-sm underline hover:text-gray-300 transition-colors"
                >
                    비회원 다시보기
                </button>
            </motion.div>
        </div>
    );
}
