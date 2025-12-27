import Link from 'next/link';
import Image from 'next/image';

export default function AIChatNavigator() {
    return (
        <section className="bg-white dark:bg-gray-900 pb-16">
             {/* Hero Section */}
            <div className="bg-gradient-to-b from-blue-50 to-white dark:from-gray-800 dark:to-gray-900 py-16 px-4 text-center lg:py-24 lg:px-12">
                 <h1 className="mb-4 text-5xl font-extrabold tracking-tight leading-none text-gray-900 md:text-6xl lg:text-7xl dark:text-white">
                    Navigate AI Chats <span className="text-primary">Like a Pro</span>
                </h1>
                <p className="mb-8 text-lg font-normal text-gray-500 lg:text-xl sm:px-16 xl:px-48 dark:text-gray-400">
                    Stop scrolling endlessly. AI Chat Navigator gives you smart jump buttons and a visual timeline for ChatGPT, Gemini, Claude, and Perplexity.
                </p>
                 <div className="flex flex-col mb-8 lg:mb-16 space-y-4 sm:flex-row sm:justify-center sm:space-y-0 sm:space-x-4">
                    <a href="https://chromewebstore.google.com/detail/ai-chat-navigator/fpldhnjbojkmnjkhkoffghmpcdhkmeal" target="_blank" className="inline-flex justify-center items-center py-3 px-5 text-base font-medium text-center text-white rounded-lg bg-primary hover:bg-blue-700 focus:ring-4 focus:ring-blue-300 dark:focus:ring-blue-900 transition-transform hover:scale-105">
                        Add to Chrome - It's Free
                        <svg className="ml-2 -mr-1 w-5 h-5" fill="currentColor" viewBox="0 0 20 20" xmlns="http://www.w3.org/2000/svg"><path fillRule="evenodd" d="M10.293 3.293a1 1 0 011.414 0l6 6a1 1 0 010 1.414l-6 6a1 1 0 01-1.414-1.414L14.586 11H3a1 1 0 110-2h11.586l-4.293-4.293a1 1 0 010-1.414z" clipRule="evenodd"></path></svg>
                    </a>
                </div>
            </div>

            {/* Feature Blocks */}
            <div className="py-8 px-4 mx-auto max-w-screen-xl lg:py-16 lg:px-6">
                <div className="space-y-16">
                     {/* Feature 1 */}
                    <div className="grid gap-8 lg:grid-cols-2 lg:gap-16 items-center">
                        <div>
                             <h2 className="mb-4 text-3xl font-extrabold tracking-tight text-gray-900 dark:text-white">Instant Quick Jumps</h2>
                            <p className="mb-6 font-light text-gray-500 dark:text-gray-400 md:text-lg">
                                Never lose your place again. Instantly jump to the <strong>First</strong>, <strong>Last</strong>, <strong>Next</strong>, or <strong>Previous</strong> user message with a single click. Smooth scrolling makes navigation satisfying.
                            </p>
                            <ul className="space-y-4 text-gray-500 dark:text-gray-400">
                                <li className="flex items-center space-x-3">
                                    <svg className="flex-shrink-0 w-5 h-5 text-green-500" fill="currentColor" viewBox="0 0 20 20" xmlns="http://www.w3.org/2000/svg"><path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd"></path></svg>
                                    <span>Works on ChatGPT, Gemini, Claude, Perplexity</span>
                                </li>
                                <li className="flex items-center space-x-3">
                                    <svg className="flex-shrink-0 w-5 h-5 text-green-500" fill="currentColor" viewBox="0 0 20 20" xmlns="http://www.w3.org/2000/svg"><path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd"></path></svg>
                                    <span>Keyboard shortcuts support</span>
                                </li>
                            </ul>
                        </div>
                        <div className="bg-gray-100 dark:bg-gray-800 p-4 rounded-lg flex items-center justify-center">
                            <Image 
                                src="/images/ai-chat-navigator-jump.png" 
                                alt="Quick Jump Feature" 
                                width={600} 
                                height={400} 
                                className="rounded shadow-lg w-full h-auto"
                            />
                        </div>
                    </div>

                    {/* Feature 2 */}
                    <div className="grid gap-8 lg:grid-cols-2 lg:gap-16 items-center lg:flex-row-reverse">
                         <div className="lg:order-2">
                             <h2 className="mb-4 text-3xl font-extrabold tracking-tight text-gray-900 dark:text-white">Contextual Visual Timeline</h2>
                            <p className="mb-6 font-light text-gray-500 dark:text-gray-400 md:text-lg">
                                See your entire conversation structure at a glance. The timeline represents your prompts, allowing you to hover for a sneak peek and click to travel through time.
                            </p>
                        </div>
                        <div className="lg:order-1 bg-gray-100 dark:bg-gray-800 p-4 rounded-lg flex items-center justify-center">
                             <Image 
                                src="/images/ai-chat-navigator-timeline.png" 
                                alt="Timeline Feature" 
                                width={600} 
                                height={400} 
                                className="rounded shadow-lg w-full h-auto"
                            />
                        </div>
                    </div>

                      {/* Feature 3 */}
                      <div className="grid gap-8 lg:grid-cols-2 lg:gap-16 items-center">
                        <div>
                             <h2 className="mb-4 text-3xl font-extrabold tracking-tight text-gray-900 dark:text-white">Fully Customizable</h2>
                            <p className="mb-6 font-light text-gray-500 dark:text-gray-400 md:text-lg">
                                Make it yours. Access the modern settings popup to adjust colors, opacity, position, and visibility.
                            </p>
                        </div>
                        <div className="bg-gray-100 dark:bg-gray-800 p-4 rounded-lg flex items-center justify-center">
                            <Image 
                                src="/images/ai-chat-navigator-settings.png" 
                                alt="Settings Feature" 
                                width={600} 
                                height={400} 
                                className="rounded shadow-lg w-full h-auto"
                            />
                        </div>
                    </div>
                </div>
            </div>

             <div className="text-center mt-12">
                 <p className="mb-6 text-xl text-gray-500 dark:text-gray-400">Ready to upgrade your AI workflow?</p>
                 <a href="https://chromewebstore.google.com/detail/ai-chat-navigator/fpldhnjbojkmnjkhkoffghmpcdhkmeal" target="_blank" className="inline-flex justify-center items-center py-4 px-8 text-base font-bold text-center text-white rounded-full bg-primary hover:bg-blue-700 shadow-lg hover:shadow-xl transition-all">
                        Install AI Chat Navigator
                </a>
            </div>
        </section>
    );
}
