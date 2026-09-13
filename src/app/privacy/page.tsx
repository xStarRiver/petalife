"use client"

import { Navbar } from "@/components/Navbar"
import { Footer } from "@/components/Footer"
import { useLanguage } from "@/contexts/LanguageContext"

export default function PrivacyPolicyPage() {
    const { language } = useLanguage()

    return (
        <div className="min-h-screen bg-white">
            <Navbar />
            <main className="pt-[calc(var(--announcement-bar-h)+8rem)] pb-20">
                <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
                    {/* Header */}
                    <div className="mb-12">
                        <h1 className="text-4xl md:text-5xl font-bold text-zinc-900 tracking-tight mb-4">
                            {language === 'en' ? 'Privacy Policy' : '私隱政策'}
                        </h1>
                        <p className="text-zinc-500">
                            {language === 'en' ? 'Last updated July 15, 2025' : '最後更新日期：2025年7月15日'}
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
                            This Privacy Notice for <strong>Petaife Limited</strong> (doing business as <strong>Petalife</strong>) (&ldquo;we,&rdquo; &ldquo;us,&rdquo; or &ldquo;our&rdquo;), describes how and why we might access, collect, store, use, and/or share (&ldquo;process&rdquo;) your personal information when you use our services (&ldquo;Services&rdquo;), including when you:
                        </p>

                        <ul>
                            <li>Visit our website at <a href="https://www.petalife.tech">https://www.petalife.tech</a> or any website of ours that links to this Privacy Notice</li>
                            <li>Download and use our mobile application (Petalife), or any other application of ours that links to this Privacy Notice</li>
                            <li>Engage with us in other related ways, including any sales, marketing, or events</li>
                        </ul>

                        <p>
                            <strong>Questions or concerns?</strong> Reading this Privacy Notice will help you understand your privacy rights and choices. We are responsible for making decisions about how your personal information is processed. If you do not agree with our policies and practices, please do not use our Services. If you still have any questions or concerns, please contact us at <a href="mailto:support@petalife.tech">support@petalife.tech</a>.
                        </p>

                        <h2>Summary of Key Points</h2>
                        <p>
                            This summary provides key points from our Privacy Notice, but you can find out more details about any of these topics by clicking the link following each key point or by using our table of contents below to find the section you are looking for.
                        </p>

                        <div className="grid gap-4 md:grid-cols-2 mt-8">
                            <div className="bg-zinc-50 p-6 rounded-2xl">
                                <h3 className="text-lg font-semibold text-zinc-900 mb-2 mt-0">Personal Information</h3>
                                <p className="text-sm text-zinc-600 mb-0">We process information to provide and improve services, depending on how you use them.</p>
                            </div>
                            <div className="bg-zinc-50 p-6 rounded-2xl">
                                <h3 className="text-lg font-semibold text-zinc-900 mb-2 mt-0">Sensitive Data</h3>
                                <p className="text-sm text-zinc-600 mb-0">We do not process sensitive personal information.</p>
                            </div>
                            <div className="bg-zinc-50 p-6 rounded-2xl">
                                <h3 className="text-lg font-semibold text-zinc-900 mb-2 mt-0">Third Parties</h3>
                                <p className="text-sm text-zinc-600 mb-0">We may collect public data and share information with specific third parties for service delivery.</p>
                            </div>
                            <div className="bg-zinc-50 p-6 rounded-2xl">
                                <h3 className="text-lg font-semibold text-zinc-900 mb-2 mt-0">Security</h3>
                                <p className="text-sm text-zinc-600 mb-0">We protect your data with organizational and technical security measures.</p>
                            </div>
                            <div className="bg-zinc-50 p-6 rounded-2xl md:col-span-2">
                                <h3 className="text-lg font-semibold text-zinc-900 mb-2 mt-0">Your Rights</h3>
                                <p className="text-sm text-zinc-600 mb-0">Depending on your location, you have specific rights regarding your data. Contact us at <a href="mailto:support@petalife.tech">support@petalife.tech</a> to exercise them.</p>
                            </div>
                        </div>

                        <h2>Table of Contents</h2>
                        <ol className="list-decimal">
                            <li><a href="#section1">What Information Do We Collect?</a></li>
                            <li><a href="#section2">How Do We Process Your Information?</a></li>
                            <li><a href="#section3">What Legal Bases Do We Rely On To Process Your Personal Information?</a></li>
                            <li><a href="#section4">When And With Whom Do We Share Your Personal Information?</a></li>
                            <li><a href="#section5">What Is Our Stance On Third-Party Websites?</a></li>
                            <li><a href="#section6">Do We Use Cookies And Other Tracking Technologies?</a></li>
                            <li><a href="#section7">Do We Offer Artificial Intelligence-Based Products?</a></li>
                            <li><a href="#section8">How Do We Handle Your Social Logins?</a></li>
                            <li><a href="#section9">How Long Do We Keep Your Information?</a></li>
                            <li><a href="#section10">How Do We Keep Your Information Safe?</a></li>
                            <li><a href="#section11">Do We Collect Information From Minors?</a></li>
                            <li><a href="#section12">What Are Your Privacy Rights?</a></li>
                            <li><a href="#section13">Controls For Do-Not-Track Features</a></li>
                            <li><a href="#section14">Do United States Residents Have Specific Privacy Rights?</a></li>
                            <li><a href="#section15">Do Other Regions Have Specific Privacy Rights?</a></li>
                            <li><a href="#section16">Do We Make Updates To This Notice?</a></li>
                            <li><a href="#section17">How Can You Contact Us About This Notice?</a></li>
                            <li><a href="#section18">How Can You Review, Update, Or Delete The Data We Collect From You?</a></li>
                        </ol>

                        <h2 id="section1">1. What Information Do We Collect?</h2>
                        <h3>Personal information you disclose to us</h3>
                        <div className="bg-amber-50/50 border-l-4 border-[#FEAD18] p-4 my-6 rounded-r-lg">
                            <p className="font-semibold text-zinc-900 m-0 mb-1">In Short:</p>
                            <p className="text-zinc-700 m-0">We collect personal information that you provide to us.</p>
                        </div>
                        <p>
                            We collect personal information that you voluntarily provide to us when you register on the Services, express an interest in obtaining information about us or our products and Services, when you participate in activities on the Services, or otherwise when you contact us.
                        </p>
                        <p><strong>Personal Information Provided by You.</strong> The personal information that we collect depends on the context of your interactions with us and the Services, the choices you make, and the products and features you use. The personal information we collect may include the following:</p>
                        <ul>
                            <li>Phone numbers</li>
                            <li>Email addresses</li>
                            <li>Usernames</li>
                            <li>Passwords</li>
                            <li>Debit/credit card numbers</li>
                            <li>Billing addresses</li>
                            <li>Contact preferences</li>
                        </ul>
                        <p><strong>Sensitive Information.</strong> We do not process sensitive information.</p>
                        <p><strong>Payment Data.</strong> We may collect data necessary to process your payment if you choose to make purchases, such as your payment instrument number, and the security code associated with your payment instrument. All payment data is handled and stored by Airwallex. You may find their privacy notice link(s) here: <a href="https://www.airwallex.com/hk/terms/general-terms">https://www.airwallex.com/hk/terms/general-terms</a>.</p>
                        <p><strong>Social Media Login Data.</strong> We may provide you with the option to register with us using your existing social media account details, like your Facebook, X, or other social media account. If you choose to register in this way, we will collect certain profile information about you from the social media provider.</p>

                        <h3>Application Data</h3>
                        <p>If you use our application(s), we also may collect the following information if you choose to provide us with access or permission:</p>
                        <ul>
                            <li><strong>Geolocation Information.</strong> We may request access or permission to track location-based information from your mobile device, either continuously or while you are using our mobile application(s), to provide certain location-based services.</li>
                            <li><strong>Mobile Device Data.</strong> We automatically collect device information (such as your mobile device ID, model, and manufacturer), operating system, version information and system configuration information, device and application identification numbers, browser type and version, hardware model Internet service provider and/or mobile carrier, and Internet Protocol (IP) address (or proxy server).</li>
                            <li><strong>Push Notifications.</strong> We may request to send you push notifications regarding your account or certain features of the application(s). If you wish to opt out from receiving these types of communications, you may turn them off in your device&apos;s settings.</li>
                        </ul>

                        <h3>Information automatically collected</h3>
                        <div className="bg-amber-50/50 border-l-4 border-[#FEAD18] p-4 my-6 rounded-r-lg">
                            <p className="font-semibold text-zinc-900 m-0 mb-1">In Short:</p>
                            <p className="text-zinc-700 m-0">Some information — such as your Internet Protocol (IP) address and/or browser and device characteristics — is collected automatically when you visit our Services.</p>
                        </div>
                        <p>We automatically collect certain information when you visit, use, or navigate the Services. This information does not reveal your specific identity (like your name or contact information) but may include device and usage information, such as your IP address, browser and device characteristics, operating system, language preferences, referring URLs, device name, country, location, information about how and when you use our Services, and other technical information.</p>
                        <p>The information we collect includes:</p>
                        <ul>
                            <li><strong>Log and Usage Data.</strong> Log and usage data is service-related, diagnostic, usage, and performance information our servers automatically collect when you access or use our Services and which we record in log files.</li>
                            <li><strong>Device Data.</strong> We collect device data such as information about your computer, phone, tablet, or other device you use to access the Services.</li>
                            <li><strong>Location Data.</strong> We collect location data such as information about your device&apos;s location, which can be either precise or imprecise.</li>
                        </ul>

                        <h3>Google API</h3>
                        <p>Our use of information received from Google APIs will adhere to Google API Services User Data Policy, including the Limited Use requirements.</p>

                        <h2 id="section2">2. How Do We Process Your Information?</h2>
                        <div className="bg-amber-50/50 border-l-4 border-[#FEAD18] p-4 my-6 rounded-r-lg">
                            <p className="font-semibold text-zinc-900 m-0 mb-1">In Short:</p>
                            <p className="text-zinc-700 m-0">We process your information to provide, improve, and administer our Services, communicate with you, for security and fraud prevention, and to comply with law.</p>
                        </div>
                        <p>We process your personal information for a variety of reasons, depending on how you interact with our Services, including:</p>
                        <ul>
                            <li>To facilitate account creation and authentication and otherwise manage user accounts.</li>
                            <li>To respond to user inquiries/offer support to users.</li>
                            <li>To request feedback.</li>
                            <li>To send you marketing and promotional communications.</li>
                            <li>To deliver targeted advertising to you.</li>
                            <li>To protect our Services.</li>
                            <li>To identify usage trends.</li>
                            <li>To determine the effectiveness of our marketing and promotional campaigns.</li>
                            <li>To save or protect an individual&apos;s vital interest.</li>
                        </ul>

                        <h2 id="section3">3. What Legal Bases Do We Rely On To Process Your Information?</h2>
                        <div className="bg-amber-50/50 border-l-4 border-[#FEAD18] p-4 my-6 rounded-r-lg">
                            <p className="font-semibold text-zinc-900 m-0 mb-1">In Short:</p>
                            <p className="text-zinc-700 m-0">We only process your personal information when we believe it is necessary and we have a valid legal reason (i.e., legal basis) to do so under applicable law.</p>
                        </div>
                        <p>If you are located in the EU or UK, the General Data Protection Regulation (GDPR) and UK GDPR require us to explain the valid legal bases we rely on in order to process your personal information. As such, we may rely on the following legal bases:</p>
                        <ul>
                            <li><strong>Consent.</strong> We may process your information if you have given us permission (i.e., consent) to use your personal information for a specific purpose.</li>
                            <li><strong>Performance of a Contract.</strong> We may process your personal information when we believe it is necessary to fulfill our contractual obligations to you.</li>
                            <li><strong>Legitimate Interests.</strong> We may process your information when we believe it is reasonably necessary to achieve our legitimate business interests.</li>
                            <li><strong>Legal Obligations.</strong> We may process your information where we believe it is necessary for compliance with our legal obligations.</li>
                            <li><strong>Vital Interests.</strong> We may process your information where we believe it is necessary to protect your vital interests or the vital interests of a third party.</li>
                        </ul>

                        <h2 id="section4">4. When And With Whom Do We Share Your Personal Information?</h2>
                        <div className="bg-amber-50/50 border-l-4 border-[#FEAD18] p-4 my-6 rounded-r-lg">
                            <p className="font-semibold text-zinc-900 m-0 mb-1">In Short:</p>
                            <p className="text-zinc-700 m-0">We may share information in specific situations described in this section and/or with the following categories of third parties.</p>
                        </div>
                        <p><strong>Vendors, Consultants, and Other Third-Party Service Providers.</strong> We may share your data with third-party vendors, service providers, contractors, or agents (&ldquo;third parties&rdquo;) who perform services for us or on our behalf and require access to such information to do that work.</p>
                        <p>The categories of third parties we may share personal information with are as follows:</p>
                        <ul>
                            <li>AI Platforms</li>
                            <li>Affiliate Marketing Programs</li>
                            <li>Ad Networks</li>
                        </ul>
                        <p>We also may need to share your personal information in the following situations:</p>
                        <ul>
                            <li><strong>Business Transfers.</strong> We may share or transfer your information in connection with, or during negotiations of, any merger, sale of company assets, financing, or acquisition of all or a portion of our business to another company.</li>
                            <li><strong>When we use Google Maps Platform APIs.</strong> We may share your information with certain Google Maps Platform APIs (e.g., Google Maps API, Places API).</li>
                            <li><strong>Affiliates.</strong> We may share your information with our affiliates, in which case we will require those affiliates to honor this Privacy Notice.</li>
                            <li><strong>Business Partners.</strong> We may share your information with our business partners to offer you certain products, services, or promotions.</li>
                        </ul>

                        <h2 id="section5">5. What Is Our Stance On Third-Party Websites?</h2>
                        <div className="bg-amber-50/50 border-l-4 border-[#FEAD18] p-4 my-6 rounded-r-lg">
                            <p className="font-semibold text-zinc-900 m-0 mb-1">In Short:</p>
                            <p className="text-zinc-700 m-0">We are not responsible for the safety of any information that you share with third parties that we may link to or who advertise on our Services, but are not affiliated with, our Services.</p>
                        </div>
                        <p>The Services may link to third-party websites, online services, or mobile applications and/or contain advertisements from third parties that are not affiliated with us. We cannot guarantee the safety and privacy of data you provide to any third-party websites. Any data collected by third parties is not covered by this Privacy Notice.</p>

                        <h2 id="section6">6. Do We Use Cookies And Other Tracking Technologies?</h2>
                        <div className="bg-amber-50/50 border-l-4 border-[#FEAD18] p-4 my-6 rounded-r-lg">
                            <p className="font-semibold text-zinc-900 m-0 mb-1">In Short:</p>
                            <p className="text-zinc-700 m-0">We may use cookies and other tracking technologies to collect and store your information.</p>
                        </div>
                        <p>We may use cookies and similar tracking technologies (like web beacons and pixels) to gather information when you interact with our Services. Some online tracking technologies help us maintain the security of our Services and your account, prevent crashes, fix bugs, save your preferences, and assist with basic site functions.</p>
                        <h3>Google Analytics</h3>
                        <p>We may share your information with Google Analytics to track and analyze the use of the Services. To opt out of being tracked by Google Analytics across the Services, visit <a href="https://tools.google.com/dlpage/gaoptout">https://tools.google.com/dlpage/gaoptout</a>.</p>

                        <h2 id="section7">7. Do We Offer Artificial Intelligence-Based Products?</h2>
                        <div className="bg-amber-50/50 border-l-4 border-[#FEAD18] p-4 my-6 rounded-r-lg">
                            <p className="font-semibold text-zinc-900 m-0 mb-1">In Short:</p>
                            <p className="text-zinc-700 m-0">We offer products, features, or tools powered by artificial intelligence, machine learning, or similar technologies.</p>
                        </div>
                        <p>As part of our Services, we offer products, features, or tools powered by artificial intelligence, machine learning, or similar technologies (collectively, &ldquo;AI Products&rdquo;). These tools are designed to enhance your experience and provide you with innovative solutions.</p>
                        <h3>Use of AI Technologies</h3>
                        <p>We provide the AI Products through third-party service providers (&ldquo;AI Service Providers&rdquo;), including OpenAI and Google Cloud AI.</p>
                        <h3>Our AI Products</h3>
                        <p>Our AI Products are designed for the following functions:</p>
                        <ul>
                            <li>AI applications</li>
                            <li>AI insights</li>
                            <li>AI predictive analytics</li>
                            <li>IoT</li>
                            <li>AI bots</li>
                            <li>Image analysis</li>
                            <li>Video analysis</li>
                        </ul>
                        <h3>How to Opt Out</h3>
                        <p>We believe in giving you the power to decide how your data is used. To opt out, you can log in to your account settings and update your user account.</p>

                        <h2 id="section8">8. How Do We Handle Your Social Logins?</h2>
                        <div className="bg-amber-50/50 border-l-4 border-[#FEAD18] p-4 my-6 rounded-r-lg">
                            <p className="font-semibold text-zinc-900 m-0 mb-1">In Short:</p>
                            <p className="text-zinc-700 m-0">If you choose to register or log in to our Services using a social media account, we may have access to certain information about you.</p>
                        </div>
                        <p>Our Services offer you the ability to register and log in using your third-party social media account details (like your Facebook or X logins). Where you choose to do this, we will receive certain profile information about you from your social media provider. The profile information we receive may vary depending on the social media provider concerned, but will often include your name, email address, friends list, and profile picture.</p>

                        <h2 id="section9">9. How Long Do We Keep Your Information?</h2>
                        <div className="bg-amber-50/50 border-l-4 border-[#FEAD18] p-4 my-6 rounded-r-lg">
                            <p className="font-semibold text-zinc-900 m-0 mb-1">In Short:</p>
                            <p className="text-zinc-700 m-0">We keep your information for as long as necessary to fulfill the purposes outlined in this Privacy Notice unless otherwise required by law.</p>
                        </div>
                        <p>We will only keep your personal information for as long as it is necessary for the purposes set out in this Privacy Notice, unless a longer retention period is required or permitted by law. No purpose in this notice will require us keeping your personal information for longer than the period of time in which users have an account with us.</p>

                        <h2 id="section10">10. How Do We Keep Your Information Safe?</h2>
                        <div className="bg-amber-50/50 border-l-4 border-[#FEAD18] p-4 my-6 rounded-r-lg">
                            <p className="font-semibold text-zinc-900 m-0 mb-1">In Short:</p>
                            <p className="text-zinc-700 m-0">We aim to protect your personal information through a system of organizational and technical security measures.</p>
                        </div>
                        <p>We have implemented appropriate and reasonable technical and organizational security measures designed to protect the security of any personal information we process. However, despite our safeguards and efforts to secure your information, no electronic transmission over the Internet or information storage technology can be guaranteed to be 100% secure.</p>

                        <h2 id="section11">11. Do We Collect Information From Minors?</h2>
                        <div className="bg-amber-50/50 border-l-4 border-[#FEAD18] p-4 my-6 rounded-r-lg">
                            <p className="font-semibold text-zinc-900 m-0 mb-1">In Short:</p>
                            <p className="text-zinc-700 m-0">We do not knowingly collect data from or market to children under 18 years of age.</p>
                        </div>
                        <p>We do not knowingly collect, solicit data from, or market to children under 18 years of age. By using the Services, you represent that you are at least 18 or that you are the parent or guardian of such a minor and consent to such minor dependent&apos;s use of the Services. If you become aware of any data we may have collected from children under age 18, please contact us at <a href="mailto:support@petalife.tech">support@petalife.tech</a>.</p>

                        <h2 id="section12">12. What Are Your Privacy Rights?</h2>
                        <div className="bg-amber-50/50 border-l-4 border-[#FEAD18] p-4 my-6 rounded-r-lg">
                            <p className="font-semibold text-zinc-900 m-0 mb-1">In Short:</p>
                            <p className="text-zinc-700 m-0">Depending on your state of residence in the US or in some regions, such as the European Economic Area (EEA), United Kingdom (UK), Switzerland, and Canada, you have rights that allow you greater access to and control over your personal information.</p>
                        </div>
                        <p>In some regions (like the EEA, UK, Switzerland, and Canada), you have certain rights under applicable data protection laws. These may include the right:</p>
                        <ul>
                            <li>To request access and obtain a copy of your personal information</li>
                            <li>To request rectification or erasure</li>
                            <li>To restrict the processing of your personal information</li>
                            <li>If applicable, to data portability</li>
                            <li>Not to be subject to automated decision-making</li>
                        </ul>
                        <p><strong>Withdrawing your consent:</strong> If we are relying on your consent to process your personal information, you have the right to withdraw your consent at any time. You can withdraw your consent at any time by contacting us.</p>
                        <p><strong>Opting out of marketing and promotional communications:</strong> You can unsubscribe from our marketing and promotional communications at any time by clicking on the unsubscribe link in the emails that we send.</p>

                        <h2 id="section13">13. Controls For Do-Not-Track Features</h2>
                        <p>Most web browsers and some mobile operating systems and mobile applications include a Do-Not-Track (&ldquo;DNT&rdquo;) feature or setting you can activate to signal your privacy preference not to have data about your online browsing activities monitored and collected. At this stage, no uniform technology standard for recognizing and implementing DNT signals has been finalized. As such, we do not currently respond to DNT browser signals or any other mechanism that automatically communicates your choice not to be tracked online.</p>

                        <h2 id="section14">14. Do United States Residents Have Specific Privacy Rights?</h2>
                        <div className="bg-amber-50/50 border-l-4 border-[#FEAD18] p-4 my-6 rounded-r-lg">
                            <p className="font-semibold text-zinc-900 m-0 mb-1">In Short:</p>
                            <p className="text-zinc-700 m-0">If you are a resident of California, Colorado, Connecticut, Delaware, Florida, Indiana, Iowa, Kentucky, Maryland, Minnesota, Montana, Nebraska, New Hampshire, New Jersey, Oregon, Rhode Island, Tennessee, Texas, Utah, or Virginia, you may have the right to request access to and receive details about the personal information we maintain about you and how we have processed it, correct inaccuracies, get a copy of, or delete your personal information. You may also have the right to withdraw your consent to our processing of your personal information. These rights may be limited in some circumstances by applicable law. More information is provided below.</p>
                        </div>

                        <h3>Categories of Personal Information We Collect</h3>
                        <p>The table below shows the categories of personal information we have collected in the past twelve (12) months. The table includes illustrative examples of each category and does not reflect the personal information we collect from you. For a comprehensive inventory of all personal information we process, please refer to the section &ldquo;<a href="#section1">WHAT INFORMATION DO WE COLLECT?</a>&rdquo;</p>

                        <div className="overflow-x-auto my-8">
                            <table className="min-w-full border border-zinc-200">
                                <thead>
                                    <tr className="bg-zinc-50">
                                        <th className="border border-zinc-200 px-4 py-3 text-left font-semibold text-zinc-900">Category</th>
                                        <th className="border border-zinc-200 px-4 py-3 text-left font-semibold text-zinc-900">Examples</th>
                                        <th className="border border-zinc-200 px-4 py-3 text-center font-semibold text-zinc-900">Collected</th>
                                    </tr>
                                </thead>
                                <tbody>
                                    <tr>
                                        <td className="border border-zinc-200 px-4 py-3 align-top font-medium text-zinc-800">A. Identifiers</td>
                                        <td className="border border-zinc-200 px-4 py-3 text-zinc-600">Contact details, such as real name, alias, postal address, telephone or mobile contact number, unique personal identifier, online identifier, Internet Protocol address, email address, and account name</td>
                                        <td className="border border-zinc-200 px-4 py-3 text-center font-semibold text-zinc-800">YES</td>
                                    </tr>
                                    <tr className="bg-zinc-50/50">
                                        <td className="border border-zinc-200 px-4 py-3 align-top font-medium text-zinc-800">B. Personal information as defined in the California Customer Records statute</td>
                                        <td className="border border-zinc-200 px-4 py-3 text-zinc-600">Name, contact information, education, employment, employment history, and financial information</td>
                                        <td className="border border-zinc-200 px-4 py-3 text-center font-semibold text-zinc-800">YES</td>
                                    </tr>
                                    <tr>
                                        <td className="border border-zinc-200 px-4 py-3 align-top font-medium text-zinc-800">C. Protected classification characteristics under state or federal law</td>
                                        <td className="border border-zinc-200 px-4 py-3 text-zinc-600">Gender, age, date of birth, race and ethnicity, national origin, marital status, and other demographic data</td>
                                        <td className="border border-zinc-200 px-4 py-3 text-center font-semibold text-zinc-800">YES</td>
                                    </tr>
                                    <tr className="bg-zinc-50/50">
                                        <td className="border border-zinc-200 px-4 py-3 align-top font-medium text-zinc-800">D. Commercial information</td>
                                        <td className="border border-zinc-200 px-4 py-3 text-zinc-600">Transaction information, purchase history, financial details, and payment information</td>
                                        <td className="border border-zinc-200 px-4 py-3 text-center font-semibold text-zinc-800">YES</td>
                                    </tr>
                                    <tr>
                                        <td className="border border-zinc-200 px-4 py-3 align-top font-medium text-zinc-800">E. Biometric information</td>
                                        <td className="border border-zinc-200 px-4 py-3 text-zinc-600">Fingerprints and voiceprints</td>
                                        <td className="border border-zinc-200 px-4 py-3 text-center font-semibold text-zinc-800">YES</td>
                                    </tr>
                                    <tr className="bg-zinc-50/50">
                                        <td className="border border-zinc-200 px-4 py-3 align-top font-medium text-zinc-800">F. Internet or other similar network activity</td>
                                        <td className="border border-zinc-200 px-4 py-3 text-zinc-600">Browsing history, search history, online behavior, interest data, and interactions with our and other websites, applications, systems, and advertisements</td>
                                        <td className="border border-zinc-200 px-4 py-3 text-center font-semibold text-zinc-800">YES</td>
                                    </tr>
                                    <tr>
                                        <td className="border border-zinc-200 px-4 py-3 align-top font-medium text-zinc-800">G. Geolocation data</td>
                                        <td className="border border-zinc-200 px-4 py-3 text-zinc-600">Device location</td>
                                        <td className="border border-zinc-200 px-4 py-3 text-center font-semibold text-zinc-800">YES</td>
                                    </tr>
                                    <tr className="bg-zinc-50/50">
                                        <td className="border border-zinc-200 px-4 py-3 align-top font-medium text-zinc-800">H. Audio, electronic, sensory, or similar information</td>
                                        <td className="border border-zinc-200 px-4 py-3 text-zinc-600">Images and audio, video or call recordings created in connection with our business activities</td>
                                        <td className="border border-zinc-200 px-4 py-3 text-center font-semibold text-zinc-800">YES</td>
                                    </tr>
                                    <tr>
                                        <td className="border border-zinc-200 px-4 py-3 align-top font-medium text-zinc-800">I. Professional or employment-related information</td>
                                        <td className="border border-zinc-200 px-4 py-3 text-zinc-600">Business contact details in order to provide you our Services at a business level or job title, work history, and professional qualifications if you apply for a job with us</td>
                                        <td className="border border-zinc-200 px-4 py-3 text-center font-semibold text-zinc-800">YES</td>
                                    </tr>
                                    <tr className="bg-zinc-50/50">
                                        <td className="border border-zinc-200 px-4 py-3 align-top font-medium text-zinc-800">J. Education Information</td>
                                        <td className="border border-zinc-200 px-4 py-3 text-zinc-600">Student records and directory information</td>
                                        <td className="border border-zinc-200 px-4 py-3 text-center font-semibold text-zinc-800">YES</td>
                                    </tr>
                                    <tr>
                                        <td className="border border-zinc-200 px-4 py-3 align-top font-medium text-zinc-800">K. Inferences drawn from collected personal information</td>
                                        <td className="border border-zinc-200 px-4 py-3 text-zinc-600">Inferences drawn from any of the collected personal information listed above to create a profile or summary about, for example, an individual&apos;s preferences and characteristics</td>
                                        <td className="border border-zinc-200 px-4 py-3 text-center font-semibold text-zinc-800">NO</td>
                                    </tr>
                                    <tr className="bg-zinc-50/50">
                                        <td className="border border-zinc-200 px-4 py-3 align-top font-medium text-zinc-800">L. Sensitive personal Information</td>
                                        <td className="border border-zinc-200 px-4 py-3 text-zinc-600"></td>
                                        <td className="border border-zinc-200 px-4 py-3 text-center font-semibold text-zinc-800">NO</td>
                                    </tr>
                                </tbody>
                            </table>
                        </div>

                        <p>We may also collect other personal information outside of these categories through instances where you interact with us in person, online, or by phone or mail in the context of:</p>
                        <ul>
                            <li>Receiving help through our customer support channels;</li>
                            <li>Participation in customer surveys or contests; and</li>
                            <li>Facilitation in the delivery of our Services and to respond to your inquiries.</li>
                        </ul>

                        <p>We will use and retain the collected personal information as needed to provide the Services or for:</p>
                        <ul>
                            <li>Category A - As long as the user has an account with us</li>
                            <li>Category B - As long as the user has an account with us</li>
                            <li>Category C - As long as the user has an account with us</li>
                            <li>Category D - As long as the user has an account with us</li>
                            <li>Category E - As long as the user has an account with us</li>
                            <li>Category F - As long as the user has an account with us</li>
                            <li>Category G - As long as the user has an account with us</li>
                            <li>Category H - As long as the user has an account with us</li>
                            <li>Category I - As long as the user has an account with us</li>
                            <li>Category J - As long as the user has an account with us</li>
                        </ul>

                        <h3>Sources of Personal Information</h3>
                        <p>Learn more about the sources of personal information we collect in &ldquo;<a href="#section1">WHAT INFORMATION DO WE COLLECT?</a>&rdquo;</p>

                        <h3>How We Use and Share Personal Information</h3>
                        <p>Learn more about how we use your personal information in the section, &ldquo;<a href="#section2">HOW DO WE PROCESS YOUR INFORMATION?</a>&rdquo;</p>

                        <h3>Will your information be shared with anyone else?</h3>
                        <p>We may disclose your personal information with our service providers pursuant to a written contract between us and each service provider. Learn more about how we disclose personal information to in the section, &ldquo;<a href="#section4">WHEN AND WITH WHOM DO WE SHARE YOUR PERSONAL INFORMATION?</a>&rdquo;</p>
                        <p>We may use your personal information for our own business purposes, such as for undertaking internal research for technological development and demonstration. This is not considered to be &ldquo;selling&rdquo; of your personal information.</p>
                        <p>We have not sold or shared any personal information to third parties for a business or commercial purpose in the preceding twelve (12) months.</p>

                        <h3>Your Rights</h3>
                        <p>You have rights under certain US state data protection laws. However, these rights are not absolute, and in certain cases, we may decline your request as permitted by law. These rights include:</p>
                        <ul>
                            <li>Right to know whether or not we are processing your personal data</li>
                            <li>Right to access your personal data</li>
                            <li>Right to correct inaccuracies in your personal data</li>
                            <li>Right to request the deletion of your personal data</li>
                            <li>Right to obtain a copy of the personal data you previously shared with us</li>
                            <li>Right to non-discrimination for exercising your rights</li>
                            <li>Right to opt out of the processing of your personal data if it is used for targeted advertising (or sharing as defined under California&apos;s privacy law), the sale of personal data, or profiling in furtherance of decisions that produce legal or similarly significant effects (&ldquo;profiling&rdquo;)</li>
                        </ul>

                        <p>Depending upon the state where you live, you may also have the following rights:</p>
                        <ul>
                            <li>Right to access the categories of personal data being processed (as permitted by applicable law, including the privacy law in Minnesota)</li>
                            <li>Right to obtain a list of the categories of third parties to which we have disclosed personal data (as permitted by applicable law, including the privacy law in California, Delaware, and Maryland)</li>
                            <li>Right to obtain a list of specific third parties to which we have disclosed personal data (as permitted by applicable law, including the privacy law in Minnesota and Oregon)</li>
                            <li>Right to review, understand, question, and correct how personal data has been profiled (as permitted by applicable law, including the privacy law in Minnesota)</li>
                            <li>Right to limit use and disclosure of sensitive personal data (as permitted by applicable law, including the privacy law in California)</li>
                            <li>Right to opt out of the collection of sensitive data and personal data collected through the operation of a voice or facial recognition feature (as permitted by applicable law, including the privacy law in Florida)</li>
                        </ul>

                        <h3>How to Exercise Your Rights</h3>
                        <p>To exercise these rights, you can contact us by submitting a data subject access request, by emailing us at <a href="mailto:support@petalife.tech">support@petalife.tech</a>, or by referring to the contact details at the bottom of this document.</p>
                        <p>Under certain US state data protection laws, you can designate an authorized agent to make a request on your behalf. We may deny a request from an authorized agent that does not submit proof that they have been validly authorized to act on your behalf in accordance with applicable laws.</p>

                        <h3>Request Verification</h3>
                        <p>Upon receiving your request, we will need to verify your identity to determine you are the same person about whom we have the information in our system. We will only use personal information provided in your request to verify your identity or authority to make the request. However, if we cannot verify your identity from the information already maintained by us, we may request that you provide additional information for the purposes of verifying your identity and for security or fraud-prevention purposes.</p>

                        <h3>Appeals</h3>
                        <p>Under certain US state data protection laws, if we decline to take action regarding your request, you may appeal our decision by emailing us at <a href="mailto:support@petalife.tech">support@petalife.tech</a>. We will inform you in writing of any action taken or not taken in response to the appeal, including a written explanation of the reasons for the decisions. If your appeal is denied, you may submit a complaint to your state attorney general.</p>

                        <h3>California &ldquo;Shine The Light&rdquo; Law</h3>
                        <p>California Civil Code Section 1798.83, also known as the &ldquo;Shine The Light&rdquo; law, permits our users who are California residents to request and obtain from us, once a year and free of charge, information about categories of personal information (if any) we disclosed to third parties for direct marketing purposes and the names and addresses of all third parties with which we shared personal information in the immediately preceding calendar year. If you are a California resident and would like to make such a request, please submit your request in writing to us by using the contact details provided in the section &ldquo;<a href="#section17">HOW CAN YOU CONTACT US ABOUT THIS NOTICE?</a>&rdquo;</p>

                        <h2 id="section15">15. Do Other Regions Have Specific Privacy Rights?</h2>
                        <div className="bg-amber-50/50 border-l-4 border-[#FEAD18] p-4 my-6 rounded-r-lg">
                            <p className="font-semibold text-zinc-900 m-0 mb-1">In Short:</p>
                            <p className="text-zinc-700 m-0">You may have additional rights based on the country you reside in.</p>
                        </div>
                        <h3>Australia</h3>
                        <p>We collect and process your personal information under the obligations and conditions set by Australia&apos;s Privacy Act 1988. At any time, you have the right to request access to or correction of your personal information. If you believe we are unlawfully processing your personal information, you have the right to submit a complaint to the Office of the Australian Information Commissioner.</p>

                        <h2 id="section16">16. Do We Make Updates To This Notice?</h2>
                        <div className="bg-amber-50/50 border-l-4 border-[#FEAD18] p-4 my-6 rounded-r-lg">
                            <p className="font-semibold text-zinc-900 m-0 mb-1">In Short:</p>
                            <p className="text-zinc-700 m-0">Yes, we will update this notice as necessary to stay compliant with relevant laws.</p>
                        </div>
                        <p>We may update this Privacy Notice from time to time. The updated version will be indicated by an updated &ldquo;Revised&rdquo; date at the top of this Privacy Notice. We encourage you to review this Privacy Notice frequently to be informed of how we are protecting your information.</p>

                        <h2 id="section17">17. How Can You Contact Us About This Notice?</h2>
                        <p>If you have questions or comments about this notice, you may email us at <a href="mailto:support@petalife.tech">support@petalife.tech</a> or contact us by post at:</p>
                        <div className="bg-zinc-50 p-6 rounded-2xl border border-zinc-200 mt-4">
                            <h3 className="text-lg font-semibold text-zinc-900 mb-4 mt-0">Petalife Limited</h3>
                            <address className="not-italic text-zinc-600 mb-4">
                                Unit 710, 7/F, Building 19W,<br />
                                Hong Kong Science Park<br />
                                Hong Kong
                            </address>
                            <div className="flex items-center gap-2 text-zinc-600">
                                <span className="font-medium">Email:</span>
                                <a href="mailto:support@petalife.tech" className="text-[#FEAD18] hover:underline">support@petalife.tech</a>
                            </div>
                        </div>

                        <h2 id="section18">18. How Can You Review, Update, Or Delete The Data We Collect From You?</h2>
                        <p>Based on the applicable laws of your country or state of residence in the US, you may have the right to request access to the personal information we collect from you, details about how we have processed it, correct inaccuracies, or delete your personal information. You may also have the right to withdraw your consent to our processing of your personal information. To request to review, update, or delete your personal information, please fill out and submit a data subject access request or contact us at <a href="mailto:support@petalife.tech">support@petalife.tech</a>.</p>

                    </div>
                </div>
            </main>
            <Footer />
        </div>
    )
}
