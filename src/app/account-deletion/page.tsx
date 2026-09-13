"use client"

import { Navbar } from "@/components/Navbar"
import { Footer } from "@/components/Footer"
import { useLanguage } from "@/contexts/LanguageContext"

export default function AccountDeletionPage() {
    const { language } = useLanguage()

    return (
        <div className="min-h-screen bg-white">
            <Navbar />
            <main className="pt-[calc(var(--announcement-bar-h)+8rem)] pb-20">
                <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
                    {/* Header */}
                    <div className="mb-12">
                        <h1 className="text-4xl md:text-5xl font-bold text-zinc-900 tracking-tight mb-4">
                            {language === 'en' ? 'Account Deletion' : '刪除帳戶'}
                        </h1>
                        <p className="text-zinc-500">
                            {language === 'en' ? 'Request Account Deletion - Petalife' : '帳戶刪除申請 - Petalife'}
                        </p>
                    </div>

                    {/* Content */}
                    <div className="prose prose-zinc prose-lg max-w-none 
                        prose-headings:font-bold prose-headings:tracking-tight 
                        prose-h2:text-2xl prose-h2:mt-12 prose-h2:mb-6 
                        prose-h3:text-xl prose-h3:mt-10 prose-h3:mb-4
                        prose-p:text-zinc-600 prose-p:leading-relaxed prose-p:mb-6
                        prose-li:text-zinc-600 prose-li:leading-relaxed prose-li:my-2
                        prose-ul:my-6 prose-ul:space-y-2 prose-ol:my-6 prose-ol:space-y-2
                        prose-a:text-[#FEAD18] prose-a:no-underline hover:prose-a:underline
                        prose-strong:text-zinc-800">

                        <p>
                            {language === 'en'
                                ? "We're sorry to see you go. If you'd like to delete your Petalife account, you can do so using one of the methods below."
                                : '很遺憾您決定離開。如果您想刪除 Petalife 帳戶，可以使用以下方法之一進行操作。'}
                        </p>

                        {/* Warning Box */}
                        <div className="bg-red-50 border-l-4 border-red-500 p-6 my-8 rounded-r-lg">
                            <div className="flex items-start gap-3">
                                <span className="text-2xl">⚠️</span>
                                <div>
                                    <p className="font-semibold text-red-800 m-0 mb-2">
                                        {language === 'en' ? 'IMPORTANT' : '重要提示'}
                                    </p>
                                    <p className="text-red-700 m-0">
                                        {language === 'en'
                                            ? 'Account deletion is permanent and cannot be undone. All your data, including pet profiles, health records, and analysis history will be permanently deleted.'
                                            : '帳戶刪除是永久性的且無法撤銷。您所有的資料，包括寵物檔案、健康記錄和分析歷史都將被永久刪除。'}
                                    </p>
                                </div>
                            </div>
                        </div>

                        {/* Method 1 */}
                        <div className="bg-zinc-50 p-8 rounded-2xl border border-zinc-200 my-8">
                            <h2 className="text-2xl font-bold text-zinc-900 mt-0 mb-4">
                                {language === 'en' ? 'Method 1: Delete Account in the App (Recommended)' : '方法一：在應用程式內刪除帳戶（推薦）'}
                            </h2>
                            <p className="font-semibold text-zinc-800 mb-4">
                                {language === 'en' ? 'Steps:' : '步驟：'}
                            </p>
                            <ol className="list-decimal list-inside space-y-3 text-zinc-600">
                                <li>{language === 'en' ? 'Open the Petalife mobile app' : '打開 Petalife 手機應用程式'}</li>
                                <li>{language === 'en' ? 'Go to Settings (usually accessible from the profile or menu screen)' : '前往設定（通常可從個人資料或選單頁面進入）'}</li>
                                <li>{language === 'en' ? 'Scroll down and tap on "Delete Account"' : '向下滾動並點擊「刪除帳戶」'}</li>
                                <li>{language === 'en' ? 'Confirm your decision when prompted' : '在提示時確認您的決定'}</li>
                                <li>{language === 'en' ? 'Your account and all associated data will be permanently deleted' : '您的帳戶和所有相關資料將被永久刪除'}</li>
                            </ol>
                        </div>

                        {/* Method 2 */}
                        <div className="bg-zinc-50 p-8 rounded-2xl border border-zinc-200 my-8">
                            <h2 className="text-2xl font-bold text-zinc-900 mt-0 mb-4">
                                {language === 'en' ? 'Method 2: Request Account Deletion via Email' : '方法二：通過電子郵件申請刪除帳戶'}
                            </h2>
                            <p className="text-zinc-600 mb-6">
                                {language === 'en'
                                    ? "If you're unable to access the app or prefer to request deletion via email:"
                                    : '如果您無法訪問應用程式或希望通過電子郵件申請刪除：'}
                            </p>

                            <div className="space-y-4 mb-6">
                                <div className="flex items-center gap-3">
                                    <span className="font-semibold text-zinc-800">{language === 'en' ? 'Email:' : '電子郵件：'}</span>
                                    <a href="mailto:support@petalife.tech" className="text-[#FEAD18] hover:underline">support@petalife.tech</a>
                                </div>
                                <div className="flex items-center gap-3">
                                    <span className="font-semibold text-zinc-800">{language === 'en' ? 'Subject Line:' : '郵件主題：'}</span>
                                    <span className="text-zinc-600">{language === 'en' ? 'Account Deletion Request' : '帳戶刪除申請'}</span>
                                </div>
                            </div>

                            <p className="font-semibold text-zinc-800 mb-4">
                                {language === 'en' ? 'Please include the following information in your email:' : '請在郵件中包含以下資訊：'}
                            </p>
                            <ul className="list-disc list-inside space-y-2 text-zinc-600 mb-6">
                                <li>{language === 'en' ? 'Your registered email address' : '您註冊時使用的電子郵件地址'}</li>
                                <li>{language === 'en' ? 'Confirmation that you want to delete your account' : '確認您希望刪除帳戶'}</li>
                                <li>{language === 'en' ? 'Any additional information that might help us locate your account' : '任何有助於我們找到您帳戶的額外資訊'}</li>
                            </ul>

                            <p className="text-zinc-600 italic m-0">
                                {language === 'en'
                                    ? 'We will process your request within 30 days as required by applicable data protection laws.'
                                    : '根據適用的資料保護法律，我們將在30天內處理您的申請。'}
                            </p>
                        </div>

                        {/* What Happens After Deletion */}
                        <h2>{language === 'en' ? 'What Happens After Deletion?' : '刪除後會發生什麼？'}</h2>
                        <ul className="list-disc list-inside space-y-3 text-zinc-600">
                            <li>{language === 'en' ? 'All your personal information will be permanently removed from our systems' : '您所有的個人資訊將從我們的系統中永久刪除'}</li>
                            <li>{language === 'en' ? 'All pet profiles and health records will be deleted' : '所有寵物檔案和健康記錄將被刪除'}</li>
                            <li>{language === 'en' ? 'All analysis history and uploaded files will be removed' : '所有分析歷史和上傳的文件將被移除'}</li>
                            <li>{language === 'en' ? 'You will no longer be able to log in or recover any data' : '您將無法再登錄或恢復任何數據'}</li>
                        </ul>

                        {/* Need Help */}
                        <h2>{language === 'en' ? 'Need Help?' : '需要幫助？'}</h2>
                        <p>
                            {language === 'en'
                                ? 'If you have questions about account deletion or would like to discuss alternatives, please contact us at '
                                : '如果您對帳戶刪除有任何疑問或想討論其他選項，請聯繫我們：'}
                            <a href="mailto:support@petalife.tech">support@petalife.tech</a>
                        </p>

                        {/* Contact Card */}
                        <div className="bg-zinc-50 p-6 rounded-2xl border border-zinc-200 mt-8">
                            <h3 className="text-lg font-semibold text-zinc-900 mb-4 mt-0">Petalife Limited</h3>
                            <address className="not-italic text-zinc-600 mb-4">
                                Unit 710, 7/F, Building 19W,<br />
                                Hong Kong Science Park<br />
                                Hong Kong
                            </address>
                            <div className="flex items-center gap-2 text-zinc-600">
                                <span className="font-medium">{language === 'en' ? 'Email:' : '電子郵件：'}</span>
                                <a href="mailto:support@petalife.tech" className="text-[#FEAD18] hover:underline">support@petalife.tech</a>
                            </div>
                        </div>

                    </div>
                </div>
            </main>
            <Footer />
        </div>
    )
}
