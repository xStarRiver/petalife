"use client"

import { Navbar } from "@/components/Navbar"
import { Footer } from "@/components/Footer"
import { useLanguage } from "@/contexts/LanguageContext"

export default function TermsOfServicePage() {
    const { language } = useLanguage()

    return (
        <div className="min-h-screen bg-white">
            <Navbar />
            <main className="pt-[calc(var(--announcement-bar-h)+8rem)] pb-20">
                <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
                    {/* Header */}
                    <div className="mb-12">
                        <h1 className="text-4xl md:text-5xl font-bold text-zinc-900 tracking-tight mb-4">
                            {language === 'en' ? 'Terms of Service' : '服務條款'}
                        </h1>
                        <p className="text-zinc-500">
                            {language === 'en' ? 'Last updated: January 2025' : '最後更新：2025年1月'}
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
                                ? 'Welcome to Petalife. By using our mobile application and services, you agree to be bound by these Terms of Service. Please read them carefully.'
                                : '歡迎使用 Petalife。使用我們的手機應用程式和服務即表示您同意受這些服務條款的約束。請仔細閱讀。'}
                        </p>

                        <h2>{language === 'en' ? '1. Acceptance of Terms' : '1. 接受條款'}</h2>
                        <p>
                            {language === 'en'
                                ? 'By accessing or using Petalife, you agree to comply with and be bound by these Terms of Service and our Privacy Policy. If you do not agree to these terms, please do not use our services.'
                                : '存取或使用 Petalife 即表示您同意遵守並受這些服務條款和我們的隱私政策的約束。如果您不同意這些條款，請勿使用我們的服務。'}
                        </p>

                        <h2>{language === 'en' ? '2. Description of Service' : '2. 服務描述'}</h2>
                        <p>
                            {language === 'en'
                                ? 'Petalife is an AI-powered pet health monitoring platform that provides:'
                                : 'Petalife 是一個由人工智能驅動的寵物健康監測平台，提供：'}
                        </p>
                        <ul>
                            <li>{language === 'en' ? 'AI analysis of pet health signals (stool, urine, vomit images)' : 'AI 分析寵物健康信號（糞便、尿液、嘔吐物圖像）'}</li>
                            <li>{language === 'en' ? 'Gait and movement pattern analysis' : '步態和運動模式分析'}</li>
                            <li>{language === 'en' ? 'Health tracking and monitoring tools' : '健康追蹤和監測工具'}</li>
                            <li>{language === 'en' ? 'Integration with veterinary and laboratory reports' : '與獸醫和實驗室報告整合'}</li>
                        </ul>

                        {/* Important Notice */}
                        <div className="bg-amber-50 border-l-4 border-[#FEAD18] p-6 my-8 rounded-r-lg">
                            <div className="flex items-start gap-3">
                                <span className="text-2xl">⚠️</span>
                                <div>
                                    <p className="font-semibold text-amber-800 m-0 mb-2">
                                        {language === 'en' ? 'IMPORTANT MEDICAL DISCLAIMER' : '重要醫療免責聲明'}
                                    </p>
                                    <p className="text-amber-700 m-0">
                                        {language === 'en'
                                            ? 'Petalife is NOT a medical diagnostic device. Our AI-powered insights are intended to support, not replace, professional veterinary care. Always consult a qualified veterinarian for medical advice and treatment decisions.'
                                            : 'Petalife 不是醫療診斷設備。我們的 AI 驅動洞察旨在支持而非取代專業獸醫護理。請始終諮詢合格的獸醫以獲取醫療建議和治療決定。'}
                                    </p>
                                </div>
                            </div>
                        </div>

                        <h2>{language === 'en' ? '3. User Accounts' : '3. 用戶帳戶'}</h2>
                        <p>
                            {language === 'en'
                                ? 'To use certain features of Petalife, you must create an account. You are responsible for:'
                                : '要使用 Petalife 的某些功能，您必須創建帳戶。您有責任：'}
                        </p>
                        <ul>
                            <li>{language === 'en' ? 'Maintaining the confidentiality of your account credentials' : '維護您帳戶憑證的機密性'}</li>
                            <li>{language === 'en' ? 'All activities that occur under your account' : '在您帳戶下發生的所有活動'}</li>
                            <li>{language === 'en' ? 'Providing accurate and complete information' : '提供準確完整的信息'}</li>
                            <li>{language === 'en' ? 'Notifying us immediately of any unauthorized use' : '立即通知我們任何未經授權的使用'}</li>
                        </ul>

                        <h2>{language === 'en' ? '4. Acceptable Use' : '4. 可接受使用'}</h2>
                        <p>
                            {language === 'en' ? 'You agree NOT to:' : '您同意不：'}
                        </p>
                        <ul>
                            <li>{language === 'en' ? 'Use the service for any unlawful purpose' : '將服務用於任何非法目的'}</li>
                            <li>{language === 'en' ? 'Attempt to gain unauthorized access to our systems' : '嘗試未經授權存取我們的系統'}</li>
                            <li>{language === 'en' ? 'Upload malicious content or interfere with service operation' : '上傳惡意內容或干擾服務運行'}</li>
                            <li>{language === 'en' ? 'Reverse engineer or copy our proprietary technology' : '逆向工程或複製我們的專有技術'}</li>
                            <li>{language === 'en' ? 'Share your account with others or create multiple accounts' : '與他人分享您的帳戶或創建多個帳戶'}</li>
                        </ul>

                        <h2>{language === 'en' ? '5. Intellectual Property' : '5. 知識產權'}</h2>
                        <p>
                            {language === 'en'
                                ? 'All content, features, and functionality of Petalife, including but not limited to our AI algorithms, software, designs, and branding, are owned by Petalife Limited and protected by intellectual property laws. You may not copy, modify, or distribute our content without express written permission.'
                                : 'Petalife 的所有內容、功能和功能，包括但不限於我們的 AI 算法、軟件、設計和品牌，均為 Petalife Limited 所有，並受知識產權法保護。未經明確書面許可，您不得複製、修改或分發我們的內容。'}
                        </p>

                        <h2>{language === 'en' ? '6. User Content' : '6. 用戶內容'}</h2>
                        <p>
                            {language === 'en'
                                ? 'By uploading images or data to Petalife, you grant us a non-exclusive license to use this content for providing and improving our services. You retain ownership of your content and can delete it at any time through your account settings.'
                                : '通過向 Petalife 上傳圖像或數據，您授予我們非獨家許可，以使用此內容提供和改進我們的服務。您保留對內容的所有權，並可以隨時通過帳戶設置刪除它。'}
                        </p>

                        <h2>{language === 'en' ? '7. Limitation of Liability' : '7. 責任限制'}</h2>
                        <p>
                            {language === 'en'
                                ? 'To the maximum extent permitted by law, Petalife Limited shall not be liable for any indirect, incidental, special, consequential, or punitive damages, including but not limited to loss of profits, data, or pet health outcomes arising from your use of our services.'
                                : '在法律允許的最大範圍內，Petalife Limited 不對任何間接、附帶、特殊、後果性或懲罰性損害承擔責任，包括但不限於因使用我們的服務而產生的利潤損失、數據損失或寵物健康結果損失。'}
                        </p>

                        <h2>{language === 'en' ? '8. Disclaimer of Warranties' : '8. 免責聲明'}</h2>
                        <p>
                            {language === 'en'
                                ? 'Petalife is provided "as is" without warranties of any kind. We do not guarantee that our AI analysis will be accurate, complete, or suitable for making medical decisions. Our service is intended for educational and informational purposes only.'
                                : 'Petalife 按「原樣」提供，不附帶任何形式的保證。我們不保證我們的 AI 分析將是準確、完整或適合用於醫療決策的。我們的服務僅供教育和信息目的。'}
                        </p>

                        <h2>{language === 'en' ? '9. Modifications to Service' : '9. 服務修改'}</h2>
                        <p>
                            {language === 'en'
                                ? 'We reserve the right to modify, suspend, or discontinue any part of our service at any time without prior notice. We may also update these Terms of Service periodically, and continued use of the service constitutes acceptance of any changes.'
                                : '我們保留隨時修改、暫停或終止我們服務的任何部分的權利，恕不另行通知。我們也可能定期更新這些服務條款，繼續使用服務即表示接受任何更改。'}
                        </p>

                        <h2>{language === 'en' ? '10. Termination' : '10. 終止'}</h2>
                        <p>
                            {language === 'en'
                                ? 'We may terminate or suspend your account and access to our services at our sole discretion, without notice, for conduct that we believe violates these Terms of Service or is harmful to other users, us, or third parties.'
                                : '我們可能會自行決定終止或暫停您的帳戶和對我們服務的存取，恕不另行通知，如果我們認為相關行為違反這些服務條款或對其他用戶、我們或第三方有害。'}
                        </p>

                        <h2>{language === 'en' ? '11. Governing Law' : '11. 管轄法律'}</h2>
                        <p>
                            {language === 'en'
                                ? 'These Terms of Service shall be governed by and construed in accordance with the laws of Hong Kong Special Administrative Region. Any disputes arising from these terms shall be subject to the exclusive jurisdiction of the courts of Hong Kong.'
                                : '這些服務條款應受香港特別行政區法律管轄並據其解釋。因這些條款產生的任何爭議應受香港法院的專屬管轄。'}
                        </p>

                        <h2>{language === 'en' ? '12. Contact Us' : '12. 聯繫我們'}</h2>
                        <p>
                            {language === 'en'
                                ? 'If you have any questions about these Terms of Service, please contact us:'
                                : '如果您對這些服務條款有任何疑問，請聯繫我們：'}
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
