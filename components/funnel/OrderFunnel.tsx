"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { X, ChevronLeft } from "lucide-react";
import { Product } from "@/lib/mock-data";
import { useRouter } from "next/navigation";
import { cn } from "@/lib/utils";

interface OrderFunnelProps {
    product: Product;
    onClose: () => void;
}

type Step = "GENDER" | "BIRTHDATE" | "BIRTHTIME" | "INFO" | "LOADING";

export function OrderFunnel({ product, onClose }: OrderFunnelProps) {
    const router = useRouter();
    const [step, setStep] = useState<Step>("GENDER");
    const [direction, setDirection] = useState(1);
    const [formData, setFormData] = useState({
        gender: "",
        birthDate: "",
        birthTime: "",
        name: "",
        phone: "",
    });

    const variants = {
        enter: (direction: number) => ({
            x: direction > 0 ? 100 : -100,
            opacity: 0,
        }),
        center: {
            x: 0,
            opacity: 1,
        },
        exit: (direction: number) => ({
            x: direction < 0 ? 100 : -100,
            opacity: 0,
        }),
    };

    const nextStep = (next: Step) => {
        setDirection(1);
        setStep(next);
    };

    const prevStep = (prev: Step) => {
        setDirection(-1);
        setStep(prev);
    };

    const handleComplete = () => {
        setDirection(1);
        setStep("LOADING");
        // Simulate API/Loading
        setTimeout(() => {
            router.push(`/checkout?productId=${product.id}`);
        }, 2000);
    };

    // Header based on step
    const getStepTitle = () => {
        switch (step) {
            case "GENDER": return "성별을 선택해주세요";
            case "BIRTHDATE": return "생년월일을 알려주세요";
            case "BIRTHTIME": return "태어난 시간을 알려주세요";
            case "INFO": return "결과를 받을 연락처를 입력해주세요";
            default: return "";
        }
    };

    if (step === "LOADING") {
        return (
            <div className="h-full flex flex-col items-center justify-center bg-[#050505] text-white p-6 text-center">
                <div className="w-16 h-16 border-4 border-white/10 border-t-primary rounded-full animate-spin mb-6" />
                <h2 className="text-xl font-bold mb-2">사주를 분석 중입니다</h2>
                <p className="text-gray-400 text-sm">잠시만 기다려주세요...</p>
            </div>
        );
    }

    return (
        <div className="h-full flex flex-col bg-[#050505] text-white">
            {/* Header */}
            <div className="flex items-center justify-between px-4 h-14 border-b border-white/10">
                {step === "GENDER" ? (
                    <div className="w-6" />
                ) : (
                    <button onClick={() => {
                        if (step === "BIRTHDATE") prevStep("GENDER");
                        if (step === "BIRTHTIME") prevStep("BIRTHDATE");
                        if (step === "INFO") prevStep("BIRTHTIME");
                    }} className="p-1 -ml-1 text-gray-400 hover:text-white">
                        <ChevronLeft className="w-6 h-6" />
                    </button>
                )}
                <span className="font-bold text-sm text-gray-200">정보 입력</span>
                <button onClick={onClose} className="p-1 -mr-1 text-gray-400 hover:text-white">
                    <X className="w-6 h-6" />
                </button>
            </div>

            {/* Progress Bar */}
            <div className="h-1 bg-white/5 w-full">
                <div
                    className="h-full bg-primary transition-all duration-300 ease-out shadow-[0_0_10px_rgba(252,205,42,0.5)]"
                    style={{
                        width: step === "GENDER" ? "25%" :
                            step === "BIRTHDATE" ? "50%" :
                                step === "BIRTHTIME" ? "75%" : "100%"
                    }}
                />
            </div>

            {/* Content */}
            <div className="flex-1 overflow-hidden relative p-6">
                <h2 className="text-xl font-bold mb-8 text-white">{getStepTitle()}</h2>

                <AnimatePresence initial={false} custom={direction}>
                    <motion.div
                        key={step}
                        custom={direction}
                        variants={variants}
                        initial="enter"
                        animate="center"
                        exit="exit"
                        transition={{ type: "spring", stiffness: 300, damping: 30 }}
                        className="absolute inset-0 px-6 top-20 w-full"
                    >
                        {step === "GENDER" && (
                            <div className="grid grid-cols-2 gap-4">
                                <button
                                    onClick={() => { setFormData({ ...formData, gender: "M" }); nextStep("BIRTHDATE"); }}
                                    className={cn("h-32 rounded-xl border-2 flex items-center justify-center font-bold text-lg transition-all", formData.gender === "M" ? "border-primary text-primary bg-primary/10 shadow-[0_0_15px_rgba(252,205,42,0.2)]" : "border-white/10 text-gray-500 hover:border-white/30 hover:text-gray-300")}
                                >
                                    남성
                                </button>
                                <button
                                    onClick={() => { setFormData({ ...formData, gender: "F" }); nextStep("BIRTHDATE"); }}
                                    className={cn("h-32 rounded-xl border-2 flex items-center justify-center font-bold text-lg transition-all", formData.gender === "F" ? "border-primary text-primary bg-primary/10 shadow-[0_0_15px_rgba(252,205,42,0.2)]" : "border-white/10 text-gray-500 hover:border-white/30 hover:text-gray-300")}
                                >
                                    여성
                                </button>
                            </div>
                        )}

                        {step === "BIRTHDATE" && (
                            <div className="space-y-4">
                                <input
                                    type="text"
                                    placeholder="예: 19900101"
                                    className="w-full text-2xl font-bold bg-transparent border-b-2 border-white/20 py-2 focus:outline-none focus:border-primary placeholder:text-gray-600 text-white transition-colors"
                                    value={formData.birthDate}
                                    onChange={(e) => setFormData({ ...formData, birthDate: e.target.value })}
                                    maxLength={8}
                                />
                                <p className="text-gray-500 text-sm">양력 생년월일 8자리를 입력해주세요.</p>
                                <button
                                    disabled={formData.birthDate.length < 8}
                                    onClick={() => nextStep("BIRTHTIME")}
                                    className="w-full bg-primary text-black py-4 rounded-xl font-bold disabled:bg-white/10 disabled:text-gray-500 mt-8 transition-colors"
                                >
                                    다음
                                </button>
                            </div>
                        )}

                        {step === "BIRTHTIME" && (
                            <div className="grid grid-cols-2 gap-3 h-[400px] overflow-y-auto pb-20 pr-2 scrollbar-hide">
                                {["모름", "자시 (23:30~01:29)", "축시 (01:30~03:29)", "인시 (03:30~05:29)", "묘시 (05:30~07:29)", "진시 (07:30~09:29)", "사시 (09:30~11:29)", "오시 (11:30~13:29)", "미시 (13:30~15:29)", "신시 (15:30~17:29)", "유시 (17:30~19:29)", "술시 (19:30~21:29)", "해시 (21:30~23:29)"].map((time) => (
                                    <button
                                        key={time}
                                        onClick={() => { setFormData({ ...formData, birthTime: time }); nextStep("INFO"); }}
                                        className={cn("p-4 rounded-lg border text-sm font-medium text-left transition-all", formData.birthTime === time ? "border-primary text-primary bg-primary/10" : "border-white/10 text-gray-400 hover:border-white/30 hover:text-gray-200")}
                                    >
                                        {time}
                                    </button>
                                ))}
                            </div>
                        )}

                        {step === "INFO" && (
                            <div className="space-y-6">
                                <div>
                                    <label className="block text-sm font-bold text-gray-400 mb-2">이름</label>
                                    <input
                                        type="text"
                                        className="w-full bg-[#111] border border-white/10 rounded-lg px-4 py-3 focus:outline-none focus:border-primary text-white"
                                        placeholder="홍길동"
                                        value={formData.name}
                                        onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                                    />
                                </div>
                                <div>
                                    <label className="block text-sm font-bold text-gray-400 mb-2">휴대폰 번호</label>
                                    <input
                                        type="tel"
                                        className="w-full bg-[#111] border border-white/10 rounded-lg px-4 py-3 focus:outline-none focus:border-primary text-white"
                                        placeholder="010-0000-0000"
                                        value={formData.phone}
                                        onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                                    />
                                </div>

                                <button
                                    disabled={!formData.name || !formData.phone}
                                    onClick={handleComplete}
                                    className="w-full bg-primary text-black py-4 rounded-xl font-bold disabled:bg-white/10 disabled:text-gray-500 mt-4 transition-colors shadow-[0_0_20px_rgba(252,205,42,0.3)] hover:bg-primary/90"
                                >
                                    내 운명 확인하기
                                </button>
                            </div>
                        )}

                    </motion.div>
                </AnimatePresence>
            </div>
        </div>
    );
}
