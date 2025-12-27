export default function PrivacyPolicy() {
    return (
        <section className="bg-white dark:bg-gray-900">
            <div className="py-8 px-4 mx-auto max-w-screen-md lg:py-16 lg:px-6">
                <h1 className="mb-4 text-4xl font-extrabold tracking-tight text-gray-900 dark:text-white">Privacy Policy for AI Chat Navigator</h1>
                <p className="mb-4 font-light text-gray-500 dark:text-gray-400">Last updated: November 05, 2025</p>
                
                <div className="space-y-6 text-gray-900 dark:text-gray-300">
                    <p>
                        Your privacy is important to us. This Privacy Policy explains how AI Chat Navigator ("we," "us," or "our") handles your information. Our extension is designed to be completely private and secure.
                    </p>

                    <h2 className="text-2xl font-bold">1. No Data Collection</h2>
                    <p>
                        AI Chat Navigator does not collect, store, transmit, or share any of your personal data. We have no interest in your information. The extension's functionality is performed entirely on your local computer (client-side).
                    </p>
                    <ul className="list-disc ml-6 space-y-1">
                        <li>We do not track your browsing history.</li>
                        <li>We do not read or store your AI chat conversations.</li>
                        <li>We do not collect any personal identifiers, IP addresses, or user information.</li>
                    </ul>

                    <h2 className="text-2xl font-bold">2. How the Extension Works</h2>
                    <p>
                        AI Chat Navigator operates by adding HTML elements (buttons and a timeline) to the web pages of supported AI chat services directly in your browser. It only interacts with the page content to provide its features and does not send any of this information to any external server or service.
                    </p>

                    <h2 className="text-2xl font-bold">3. Settings and Configuration</h2>
                    <p>
                        Any settings you configure, such as the color or position of the navigation elements, are saved locally in your browser's storage (e.g., `chrome.storage.local`). This data remains on your computer and is never accessed by us or sent over the network.
                    </p>

                    <h2 className="text-2xl font-bold">4. Third-Party Services</h2>
                    <p>
                        The extension does not use any third-party analytics, advertising, or tracking services.
                    </p>

                    <h2 className="text-2xl font-bold">5. "Buy Me a Coffee" Link</h2>
                    <p>
                        The extension's landing page contains a link to "Buy Me a Coffee," a third-party service that allows you to support our development. If you choose to click this link and make a donation, you will be subject to the privacy policy of "Buy Me a Coffee." We do not receive any of your personal payment information from them, only the name you provide and the amount of the donation.
                    </p>

                    <h2 className="text-2xl font-bold">6. Changes to This Privacy Policy</h2>
                    <p>
                        We may update our Privacy Policy from time to time. We will notify you of any changes by posting the new Privacy Policy on this page. You are advised to review this Privacy Policy periodically for any changes. Changes to this Privacy Policy are effective when they are posted on this page.
                    </p>

                    <h2 className="text-2xl font-bold">7. Contact Us</h2>
                    <p>
                        If you have any questions about this Privacy Policy, you can contact us. However, as we do not collect any data, privacy-related inquiries are generally not applicable.
                    </p>
                </div>
            </div>
        </section>
    );
}
