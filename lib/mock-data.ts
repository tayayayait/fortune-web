export interface Product {
    id: string;
    title: string;
    description: string;
    imageUrl: string;
    originalPrice: number;
    price: number;
    sales: number;
    rating: number;
    tags: string[];
    category: "newyear" | "compatibility" | "general";
}

export const MOCK_PRODUCTS: Product[] = [
    {
        id: "p1",
        title: "2026년 소름돋는 신년운세",
        description: "당신의 2026년 모든 운명을 미리 확인하세요.",
        imageUrl: "https://images.unsplash.com/photo-1515511856280-7b23f68d2996?q=80&w=600&auto=format&fit=crop",
        originalPrice: 30000,
        price: 15900,
        sales: 81023,
        rating: 4.9,
        tags: ["BEST", "신년"],
        category: "newyear",
    },
    {
        id: "p2",
        title: "너와 나의 궁합 분석",
        description: "그 사람은 내 인연일까? 속마음까지 꿰뚫어봅니다.",
        imageUrl: "https://images.unsplash.com/photo-1518199266791-5375a83190b7?q=80&w=600&auto=format&fit=crop",
        originalPrice: 50000,
        price: 24900,
        sales: 4209,
        rating: 4.8,
        tags: ["인기", "커플"],
        category: "compatibility",
    },
    {
        id: "p3",
        title: "평생 사주 총운",
        description: "타고난 팔자와 재물운, 직업운을 총정리.",
        imageUrl: "https://images.unsplash.com/photo-1543614275-c548c7722421?q=80&w=600&auto=format&fit=crop",
        originalPrice: 80000,
        price: 39000,
        sales: 12500,
        rating: 4.9,
        tags: [],
        category: "general",
    },
    {
        id: "p4",
        title: "취업운/이직운 길라잡이",
        description: "나에게 딱 맞는 직업과 이동수를 알려드립니다.",
        imageUrl: "https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?q=80&w=600&auto=format&fit=crop",
        originalPrice: 25000,
        price: 9900,
        sales: 5800,
        rating: 4.7,
        tags: ["직장인추천"],
        category: "general",
    },
    {
        id: "p5",
        title: "2026 토정비결 운세",
        description: "조상님의 지혜로 보는 올해의 12달 흐름.",
        imageUrl: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?q=80&w=600&auto=format&fit=crop",
        originalPrice: 35000,
        price: 19900,
        sales: 32100,
        rating: 4.8,
        tags: ["추천"],
        category: "newyear",
    },
    {
        id: "p6",
        title: "연인 궁합 완전 분석",
        description: "서로의 사주를 보고 결혼운까지 확인하세요.",
        imageUrl: "https://images.unsplash.com/photo-1516589178581-6cd7833ae3b2?q=80&w=600&auto=format&fit=crop",
        originalPrice: 60000,
        price: 29900,
        sales: 8750,
        rating: 4.9,
        tags: ["커플", "HOT"],
        category: "compatibility",
    },
];
