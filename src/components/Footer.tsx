import Link from "next/link"

export function Footer() {
    return (
        <footer className="border-t border-zinc-200 bg-white pt-16 pb-8">
            <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
                <div className="grid grid-cols-2 gap-8 md:grid-cols-4 lg:gap-12 mb-12">
                    <div className="col-span-2 md:col-span-1">
                        <span className="text-xl font-bold tracking-tight text-zinc-900">Petalife</span>
                        <p className="mt-4 text-sm text-zinc-500">
                            人人皆可使用的 AI 寵物健康監測。
                        </p>
                    </div>
                    <div>
                        <h3 className="text-sm font-semibold text-zinc-900">產品</h3>
                        <ul className="mt-4 space-y-3">
                            <li><Link href="#features" className="text-sm text-zinc-600 hover:text-zinc-900">功能特點</Link></li>
                            <li><Link href="#" className="text-sm text-zinc-600 hover:text-zinc-900">價格方案</Link></li>
                            <li><Link href="#" className="text-sm text-zinc-600 hover:text-zinc-900">下載</Link></li>
                        </ul>
                    </div>
                    <div>
                        <h3 className="text-sm font-semibold text-zinc-900">公司</h3>
                        <ul className="mt-4 space-y-3">
                            <li><Link href="#about" className="text-sm text-zinc-600 hover:text-zinc-900">關於我們</Link></li>
                            <li><Link href="#media" className="text-sm text-zinc-600 hover:text-zinc-900">媒體報導</Link></li>
                            <li><Link href="#" className="text-sm text-zinc-600 hover:text-zinc-900">人才招募</Link></li>
                        </ul>
                    </div>
                    <div>
                        <h3 className="text-sm font-semibold text-zinc-900">聯繫我們</h3>
                        <ul className="mt-4 space-y-3">
                            <li><Link href="#" className="text-sm text-zinc-600 hover:text-zinc-900">聯絡方式</Link></li>
                            <li><Link href="#" className="text-sm text-zinc-600 hover:text-zinc-900">Twitter</Link></li>
                            <li><Link href="#" className="text-sm text-zinc-600 hover:text-zinc-900">LinkedIn</Link></li>
                        </ul>
                    </div>
                </div>
                <div className="border-t border-zinc-100 pt-8 flex flex-col md:flex-row justify-between items-center gap-4">
                    <p className="text-sm text-zinc-500">© 2025 Petalife Inc. All rights reserved.</p>
                    <div className="flex gap-6">
                        <Link href="#" className="text-sm text-zinc-500 hover:text-zinc-900">隱私權政策</Link>
                        <Link href="#" className="text-sm text-zinc-500 hover:text-zinc-900">服務條款</Link>
                    </div>
                </div>
            </div>
        </footer>
    )
}
