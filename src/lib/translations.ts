import { Language } from '@/contexts/LanguageContext'

export const translations = {
    en: {
        // Top crowdfunding announcement bar
        announcementBar: {
            ariaLabel: "Crowdfunding announcement",
            message: "Petalife is launching on Lift Women — Sep 10–Oct 31, 2026. Support our crowdfunding",
            messageMobile: "Support our crowdfunding on Lift Women",
        },

        // Navbar
        navbar: {
            features: "Features",
            about: "About Us",
            media: "Media Coverage",
            downloadApp: "Download App",
        },

        // Hero
        hero: {
            newFeature: "New Feature",
            downloadLatestApp: "Download Latest App",
            headline1: "Monitor your pet's health",
            headline2: "with nothing but",
            headline3: "your phone camera.",
            description: "Petalife's patented AI analyzes digestive signals, joint movement, body shape, and medical reports to detect over 60 common health risks — early, easy, and stress-free.",
            stoolAnalysisTitle: "AI Stool Analysis",
            stoolAnalysisDesc: "Red edges detected — possible lower GI bleeding.",
            gaitAnalysisTitle: "AI Gait Analysis",
            gaitAnalysisDesc: "Abnormal movement detected — potential patellar luxation.",
            vomitAnalysisTitle: "AI Vomit Logging",
            vomitAnalysisDesc: "Brown / paste-like vomit recorded.",
            trustedBy: "Trusted by 10,000+ pet owners",
        },

        // Features
        features: {
            badge: "Key Features",
            title: "Discover the Power of Our Features",
            description: "Powered by qPCR-based gut DNA testing from leading Hong Kong labs, combined with AI to turn microbiome data into clear, actionable health insights.",
            dnaTitle: "DNA Gut Microbiome Analysis",
            dnaDescription: "Understand health from the source. Through advanced gene sequencing technology, we deeply analyze the gut microbiome ecosystem of your pets.",
            metabolismTracking: "Metabolism Tracking",
            immuneAnalysis: "Immune System Analysis",
            vomitTitle: "Vomit Analysis",
            vomitDescription: "Quickly identify potential causes and risk levels.",
            gaitTitle: "AI Gait Analysis",
            gaitDescription: "Analyze movement patterns to detect joint issues like patellar luxation.",
            stoolTitle: "AI-Powered Stool Form Analysis",
            stoolDescription: "Built on the clinically established Bristol Stool Scale and trained with clinically validated data, Petalife's proprietary AI algorithms automatically analyze stool form patterns to support the identification of digestive health risks.",
        },

        // Workflow
        workflow: {
            badge: "Technology Process",
            title: "Powered by Research & Real Insights",
            description1: "At Petalife, scientific integrity is at the core of everything we do. We are committed to providing solutions that are only",
            evidenceBased: "evidence-based",
            reliable: "reliable",
            practical: "practical",
            description1End: "to elevate global standards in pet veterinary care.",
            description2Start: "Petalife's AI technology benefits from extensive collaboration with veterinary communities, academic institutions, and real-world pet care providers, supported by",
            dataPoints: "over 10,000 labeled health data points",
            description2End: "(covering stool, urine, vomit, and movement patterns). This ensures that every health insight we provide is based on real clinical understanding and practical field validation.",
            step1Title: "Step 1｜Data Collection",
            step1Description: "We collaborate with veterinary teams and pilot partners across Hong Kong, the UK, and the Greater Bay Area to collect diverse health data and real-world clinical cases, covering digestion, body condition, and movement patterns.",
            step2Title: "Step 2｜Clinical Validation",
            step2Description: "All data is annotated and validated by licensed veterinarians and research professionals, ensuring insights are clinically grounded and reliable.",
            step3Title: "Step 3｜Continuous AI Learning",
            step3Description: "Every new image and data point contributes to further training our AI models — allowing Petalife to become smarter, more accurate, and more trustworthy over time.",
        },

        // About
        about: {
            title: "About Petalife",
            foundersStory: {
                title: "Founder’s Story",
                content1: "Petalife was founded by sibling duo Eugene and Oscar, inspired by the loss of their childhood dog, Oreo, whose health condition went undetected for too long. That experience shaped a clear mission: to help pet owners identify health risks earlier — before it’s too late.",
                content2: "Driven by this purpose, we built Petalife as an AI-powered pet health platform that enables early health monitoring from home. Using a phone camera and structured inputs, Petalife analyzes stool, urine, and vomit images, tracks symptoms and body changes, integrates lab-based testing, and works alongside veterinary care — helping pet owners detect 60+ common health risks earlier, more easily, and with less stress."
            },
            ourVision: {
                title: "Our Vision",
                intro: "Petalife is more than an app — it is a connected health intelligence ecosystem for pets, designed to support preventive care throughout a pet’s life.",
                roadmapIntro: "Our roadmap includes:",
                roadmap: [
                    "Camera- and video-based AI to monitor daily behavior, movement, and subtle health changes over time",
                    "Integration with smart feeders, sensors, and home cameras to create a unified, real-time health dashboard",
                    "Partnerships with veterinarians, clinics, pet hotels, laboratories, and insurers to enable shared health records and more proactive, data-informed care"
                ],
                conclusion: "We believe technology should do more than react to illness. It should quietly watch over what we love, helping pets live healthier lives — and giving owners peace of mind every day."
            }
        },

        // Footer
        footer: {
            description: "AI pet health monitoring for everyone.",
            product: "Product",
            features: "Features",
            pricing: "Pricing",
            download: "Download",
            company: "Company",
            aboutUs: "About Us",
            mediaCoverage: "Media Coverage",
            careers: "Careers",
            contactUs: "Contact Us",
            contact: "Contact",
            privacyPolicy: "Privacy Policy",
            termsOfService: "Terms of Service",
            accountDeletion: "Account Deletion",
        },

        // Media & Awards
        mediaAwards: {
            title: "Industry Trust & Recognition",
            awards: {
                innovation2025: "Innovation Award 2025",
                bestPetApp: "Best Pet App",
                aiExcellence: "AI Excellence Award",
                startupOfYear: "Startup of the Year",
                editorsChoice: "Editor's Choice",
                healthTechGold: "Health Tech Gold Award",
            },
            media: {
                revolutionaryPetCare: "Revolutionary Pet Care",
                futureVetTech: "Future of Vet Tech",
                aiInPocket: "AI in Your Pocket",
                mustHaveApp: "Must-Have App",
            },
        },

        // Collaboration
        collaboration: {
            title: "Enterprise Partnership",
            description: "We welcome partners from all sectors. Whether you're a veterinary clinic, pet insurance, or pet product brand, let's work together to improve pet health and welfare.",
            button: "Become a Partner",
        },

        // Ratings
        ratings: {
            trustedBy: "Trusted by 10,000+ pet owners",
        },

        // FAQ
        faq: {
            title: "Frequently Asked Questions",
            subtitle: "Because caring for your pet comes with questions.",
            items: [
                {
                    question: "Is Petalife a medical or diagnostic tool?",
                    answer: "Petalife is not a medical diagnostic device. It provides AI-powered health insights and early risk indicators to support pet owners and veterinarians in monitoring pet health. Petalife is designed to complement, not replace, professional veterinary care."
                },
                {
                    question: "How accurate is Petalife’s AI analysis?",
                    answer: "Petalife’s AI models are trained on clinically validated datasets and developed in collaboration with licensed veterinarians, laboratories, and real-world care environments. Accuracy continues to improve as the system learns from new, verified data, but results should always be interpreted alongside veterinary advice."
                },
                {
                    question: "How does Petalife know when to suggest seeing a vet?",
                    answer: "Petalife highlights abnormal patterns or changes in digestion, movement, body condition, or reported data. When potential risks are detected, Petalife encourages timely veterinary consultation rather than waiting for symptoms to worsen."
                },
                {
                    question: "Which animals does Petalife support?",
                    answer: "Petalife currently supports dogs and cats. Our AI models are trained on diverse datasets covering different breeds, ages, and body sizes, and are continuously refined to improve reliability across a wide range of pet profiles."
                },
                {
                    question: "What types of data does Petalife analyze?",
                    answer: "Petalife integrates multiple data sources, including: Stool, urine, and vomit images; Gait and movement patterns; Body condition changes; Veterinary and laboratory reports; Lab-based PCR gut DNA test results (via partners). This multi-modal approach provides a more complete health picture."
                },
                {
                    question: "Is my pet’s data secure and private?",
                    answer: "Yes. Petalife follows strict data protection and security practices. All uploaded data is encrypted and handled in accordance with applicable privacy and data protection standards. Pet data is never shared without consent."
                },
                {
                    question: "Can Petalife be used together with lab tests and veterinary care?",
                    answer: "Absolutely. Petalife is built to work alongside veterinarians and laboratory partners, helping translate complex data into clearer insights that support preventive and ongoing care."
                },
                {
                    question: "Can partners or organisations run pilot programs with Petalife?",
                    answer: "Yes. Petalife actively collaborates with corporate partners, clinics, pet hotels, and research organisations through pilot programs and co-creation projects. Contact us to explore partnership opportunities. (support@petalife.tech)"
                }
            ],
            footer: {
                title: "Questions? We’re here to help.",
                subtitle: "If you don’t see what you’re looking for, feel free to reach out to our team",
                email: "support@petalife.tech"
            }
        },

        // How It Works
        howItWorks: {
            badge: "How Petalife Works",
            title: "Early insight. Less stress. Better care — for dogs and cats.",
            description: "Turn daily habits into meaningful pet health insights. Just one snap away.",
            steps: [
                {
                    title: "Capture everyday health signals",
                    description: "Use your phone to capture photos or short videos of your pet’s health signals — or upload relevant vet or lab reports. No extra devices, No setup, Just daily life."
                },
                {
                    title: "AI analyzes and guides",
                    description: "Petalife’s AI analyzes multi-modal health signals to identify early health risks. You receive clear insights and practical guidance, helping you understand what to watch, what to act on, and when to consult a vet."
                },
                {
                    title: "Track, share, and act with confidence",
                    description: "Petalife helps you track changes over time, follow care recommendations, and share structured summaries with your veterinarian — enabling better decisions based on patterns, not guesswork."
                }
            ]
        },

        // CTA
        cta: {
            title: "Start Your Pet's Health Journey Today",
            description: "Join thousands of pet owners who are already monitoring their pets' health with Petalife. Early detection means better care.",
            downloadAppStore: "App Store",
            downloadGooglePlay: "Google Play"
        },
    },

    'zh-TW': {
        // Top crowdfunding announcement bar
        announcementBar: {
            ariaLabel: "眾籌公告",
            message: "Petalife 登陸 Lift Women 眾籌平台 — 2026 年 9 月 10 日至 10 月 31 日，支持我們的眾籌計劃",
            messageMobile: "支持 Petalife 的 Lift Women 眾籌計劃",
        },

        // Navbar
        navbar: {
            features: "主要功能",
            about: "關於我們",
            media: "媒體報導",
            downloadApp: "下載應用程式",
        },

        // Hero
        hero: {
            newFeature: "新功能",
            downloadLatestApp: "下載最新應用程式",
            headline1: "只需一部手機鏡頭，",
            headline2: "即可輕鬆監察",
            headline3: "毛孩健康。",
            description: "Petalife 的專利 AI 會分析消化訊號（糞便、尿液、嘔吐物）、關節活動、體態變化及醫療報告，及早偵測 60+ 種常見健康風險——簡單、無壓力、更安心。",
            stoolAnalysisTitle: "AI糞便分析－",
            stoolAnalysisDesc: "糞便中的紅色邊緣可能顯示下消化道出血的跡象",
            gaitAnalysisTitle: "AI步姿分析",
            gaitAnalysisDesc: "發現異常－膝蓋骨異位",
            vomitAnalysisTitle: "AI嘔吐物記錄：",
            vomitAnalysisDesc: "棕色／糊狀",
            trustedBy: "獲得 10,000+ 位飼主信賴",
        },

        // Features
        features: {
            badge: "主要功能",
            title: "探索我們功能的強大之處",
            description: "結合香港實驗室 qPCR 腸道 DNA 檢測與 AI 分析，將腸道菌群數據轉化為清晰、可行動的健康洞察。",
            dnaTitle: "DNA 腸道菌群分析",
            dnaDescription: "從源頭了解健康。透過先進的基因測序技術，我們深入分析愛寵的腸道菌群生態。",
            metabolismTracking: "代謝機能追蹤",
            immuneAnalysis: "免疫系統分析",
            vomitTitle: "嘔吐物分析",
            vomitDescription: "快速識別潛在病因與風險等級。",
            gaitTitle: "AI 步態分析",
            gaitDescription: "分析運動模式以偵測關節問題，如膝蓋骨異位。",
            stoolTitle: "糞便型態 AI 智能分析",
            stoolDescription: "基於臨床實務常用的布里斯托糞便分類法（Bristol Stool Scale），並結合臨床驗證數據訓練而成的專屬 AI 演算法，Petalife 能自動辨識糞便型態變化，協助評估潛在的腸道與消化相關健康風險。",
        },

        // Workflow
        workflow: {
            badge: "技術流程",
            title: "以研究與真實洞察為動力",
            description1: "在Petalife，科學誠信是我們一切工作的核心。 我們致力於提供僅",
            evidenceBased: "基於證據",
            reliable: "可靠",
            practical: "實用",
            description1End: "的解決方案，以提升全球寵物獸醫護理的標準。",
            description2Start: "Petalife的人工智慧技術得益於與獸醫團體、學術機構和現實寵物護理提供者的廣泛合作，並以",
            dataPoints: "超過10,000個標記的健康數據點",
            description2End: "（涵蓋糞便、尿液、嘔吐物和運動模式）為支持。 這確保了我們提供的每一項健康洞察都基於真實的臨床理解和實際的現場驗證。",
            step1Title: "Step 1｜數據收集",
            step1Description: "我們與香港、英國及大灣區的獸醫團隊與試點機構合作，收集多樣化的健康數據與真實臨床案例，涵蓋消化狀況、體態及運動表現。",
            step2Title: "Step 2｜臨床驗證",
            step2Description: "所有數據均由持牌獸醫及科研人員進行標註與驗證，確保分析結果基於臨床實務且具可靠性。",
            step3Title: "Step 3｜AI 持續學習",
            step3Description: "每一筆新增影像與數據都會用於進一步訓練 Petalife 的 AI 系統，使模型不斷進化、更精準、更可靠。",
        },

        // About
        about: {
            title: "關於 Petalife",
            foundersStory: {
                title: "創辦人故事",
                content1: "Petalife 由兄妹檔 Eugene 和 Oscar 創立，靈感來自他們失去兒時愛犬 Oreo 的經歷，當時 Oreo 的健康狀況因未被及時發現而惡化。這段經歷確立了一個明確的使命：幫助寵物主人更早發現健康風險——以免為時已晚。",
                content2: "以此為目標，我們建立了 Petalife——一個 AI 驅動的寵物健康平台，讓主人能在家中及早監測寵物健康。利用手機鏡頭和結構化數據，Petalife 分析糞便、尿液和嘔吐物影像，追蹤症狀和體態變化，整合實驗室檢測，並與獸醫護理配合——幫助寵物主人更早、更輕鬆且更無壓力地檢測 60 多種常見健康風險。"
            },
            ourVision: {
                title: "我們的願景",
                intro: "Petalife 不僅是一個應用程式，更是一個互聯的寵物健康智能生態系統，旨在支持寵物一生的預防護理。",
                roadmapIntro: "我們的發展藍圖包括：",
                roadmap: [
                    "基於鏡頭和影片的 AI，用於長期監測日常行為、活動和細微的健康變化",
                    "與智慧餵食器、感測器和家用鏡頭整合，建立一個統一的實時健康儀表板",
                    "與獸醫、診所、寵物酒店、實驗室和保險公司建立合作夥伴關係，實現共享健康記錄和更主動、基於數據的護理"
                ],
                conclusion: "我們相信科技不僅應該在疾病發生時作出反應，更應該默默守護我們所愛的，幫助寵物過上更健康的生活——並讓主人每一天都感到安心。"
            }
        },

        // Footer
        footer: {
            description: "人人皆可使用的 AI 寵物健康監測。",
            product: "產品",
            features: "功能特點",
            pricing: "價格方案",
            download: "下載",
            company: "公司",
            aboutUs: "關於我們",
            mediaCoverage: "媒體報導",
            careers: "人才招募",
            contactUs: "聯繫我們",
            contact: "聯絡方式",
            privacyPolicy: "隱私權政策",
            termsOfService: "服務條款",
            accountDeletion: "刪除帳戶",
        },

        // Media & Awards
        mediaAwards: {
            title: "業界信賴與肯定",
            awards: {
                innovation2025: "創新獎 2025",
                bestPetApp: "最佳寵物應用",
                aiExcellence: "AI 卓越獎",
                startupOfYear: "年度新創",
                editorsChoice: "編輯精選",
                healthTechGold: "健康科技金獎",
            },
            media: {
                revolutionaryPetCare: "革命性的寵物護理",
                futureVetTech: "獸醫科技的未來",
                aiInPocket: "口袋裡的 AI",
                mustHaveApp: "必備應用程式",
            },
        },

        // Collaboration
        collaboration: {
            title: "企業合作",
            description: "我們歡迎各界合作夥伴。無論是獸醫診所、寵物保險還是寵物用品品牌，讓我們攜手提升寵物健康福祉。",
            button: "成為合作夥伴",
        },

        // Ratings
        ratings: {
            trustedBy: "獲得 10,000+ 位飼主信賴",
        },

        // FAQ
        faq: {
            title: "常見問題",
            subtitle: "因為照顧您的寵物總是伴隨著問題。",
            items: [
                {
                    question: "Petalife 是醫療或診斷工具嗎？",
                    answer: "Petalife 不是醫療診斷設備。它提供由 AI 驅動的健康洞察和早期風險指標，以支持寵物主人和獸醫監測寵物健康。Petalife 旨在補充而非取代專業的獸醫護理。"
                },
                {
                    question: "Petalife 的 AI 分析有多準確？",
                    answer: "Petalife 的 AI 模型基於經過臨床驗證的數據集進行訓練，並與持牌獸醫、實驗室和真實護理環境合作開發。隨著系統從新的驗證數據中學習，準確性將持續提高，但結果應始終結合獸醫建議進行解讀。"
                },
                {
                    question: "Petalife 如何知道何時建議看獸醫？",
                    answer: "Petalife 會標記消化、運動、身體狀況或報告數據中的異常模式或變化。當檢測到潛在風險時，Petalife 會鼓勵及時諮詢獸醫，而不是等到症狀惡化。"
                },
                {
                    question: "Petalife 支援哪些動物？",
                    answer: "Petalife 目前支援狗和貓。我們的 AI 模型基於涵蓋不同品種、年齡和體型的多樣化數據集進行訓練，並不斷進行優化，以提高各類寵物的可靠性。"
                },
                {
                    question: "Petalife 分析哪些類型的數據？",
                    answer: "Petalife 整合多種數據源，包括：糞便、尿液和嘔吐物圖像；步態和運動模式；身體狀況變化；獸醫和實驗室報告；以及基於實驗室的 PCR 腸道 DNA 測試結果（通過合作夥伴）。這種多模態方法提供了更完整的健康圖景。"
                },
                {
                    question: "我寵物的數據安全與隱私如何？",
                    answer: "是的。Petalife 遵循嚴格的數據保護和安全慣例。所有上傳的數據均經過加密，並按照適用的隱私和數據保護標準進行處理。未經同意，絕不會共享寵物數據。"
                },
                {
                    question: "Petalife 可以與實驗室測試和獸醫護理一起使用嗎？",
                    answer: "當然。Petalife 專為與獸醫和實驗室合作夥伴協作而建，有助於將複雜的數據轉化為更清晰的洞察，以支持預防和持續護理。"
                },
                {
                    question: "合作夥伴或機構可以與 Petalife 進行試點計劃嗎？",
                    answer: "是的。Petalife 積極透過試點計劃和共創項目與企業合作夥伴、診所、寵物酒店和研究機構合作。聯繫我們以探索合作機會。(support@petalife.tech)"
                }
            ],
            footer: {
                title: "有問題？我們隨時為您提供協助。",
                subtitle: "如果您沒找到您要找的資訊，歡迎隨時聯繫我們的團隊",
                email: "support@petalife.tech"
            }
        },

        // How It Works
        howItWorks: {
            badge: "Petalife 如何運作",
            title: "早期洞察。減少壓力。給貓狗更好的護理。",
            description: "將日常習慣轉化為有意義的寵物健康洞察。只需輕輕一拍。",
            steps: [
                {
                    title: "捕捉日常健康信號",
                    description: "使用手機拍攝寵物健康信號的照片或短片，或上傳相關獸醫或實驗室報告。無需額外設備，無需設置，完美融入日常生活。"
                },
                {
                    title: "AI 分析與指導",
                    description: "Petalife 的 AI 分析多模態健康信號以識別早期健康風險。您將獲得清晰的洞察和實用指導，幫助您了解該觀察什麼、該做什麼以及何時諮詢獸醫。"
                },
                {
                    title: "追蹤、分享並自信行動",
                    description: "Petalife 幫助您追蹤隨時間變化的情況，遵循護理建議，並與您的獸醫分享結構化報告——讓決策基於數據模式，而非猜測。"
                }
            ]
        },

        // CTA
        cta: {
            title: "立即開始您的寵物健康之旅",
            description: "加入數千位已經在使用 Petalife 監測寵物健康的飼主行列。早期發現，意味著更好的護理。",
            downloadAppStore: "App Store",
            downloadGooglePlay: "Google Play"
        },
    },

}

export type TranslationKeys = typeof translations['en']

export function useTranslation(language: Language): TranslationKeys {
    return translations[language]
}
