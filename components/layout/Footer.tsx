import Link from "next/link";

export function Footer() {
    return (
        <footer className="bg-gray-50 py-8 px-5 text-xs text-gray-400 mt-auto">
            <div className="flex gap-3 mb-4">
                <Link href="#" className="text-gray-600 hover:text-black">이용약관</Link>
                <span className="w-[1px] h-3 bg-gray-300 self-center" />
                <Link href="#" className="font-bold text-gray-600 hover:text-black">개인정보처리방침</Link>
            </div>

            <div className="space-y-1">
                <p>(주)운명 | 대표자: 홍길동</p>
                <p>사업자등록번호: 000-00-00000</p>
                <p>통신판매업신고: 2024-서울강남-0000</p>
                <p>주소: 서울특별시 강남구 테헤란로 123</p>
                <p>고객센터: 1588-0000 (평일 10:00 - 17:00)</p>
                <p className="mt-4 copyright">© UMG Corp. All rights reserved.</p>
            </div>
        </footer>
    );
}
