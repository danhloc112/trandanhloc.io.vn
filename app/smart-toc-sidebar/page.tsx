import Link from 'next/link';
import Image from 'next/image';

export default function SmartTOCSidebar() {
    return (
        <section className="bg-white dark:bg-gray-900 pb-16">
             {/* Hero Section */}
            <div className="bg-gradient-to-b from-gray-50 to-white dark:from-gray-800 dark:to-gray-900 py-16 px-4 text-center lg:py-24 lg:px-12">
                 <h1 className="mb-4 text-5xl font-extrabold tracking-tight leading-none text-gray-900 md:text-6xl lg:text-7xl dark:text-white">
                    Smart TOC Sidebar
                </h1>
                <p className="mb-8 text-xl font-medium text-primary">Visual Navigation & Article Map</p>
                <p className="mb-8 text-lg font-normal text-gray-500 lg:text-xl sm:px-16 xl:px-48 dark:text-gray-400">
                    Transform your reading experience. Automatically generate a sleek, non-intrusive sidebar that visualizes any article's structure.
                </p>
            </div>

            {/* Feature Grid */}
            <div className="py-8 px-4 mx-auto max-w-screen-xl lg:py-16 lg:px-6">
                <div className="space-y-8 md:grid md:grid-cols-2 lg:grid-cols-3 md:gap-12 md:space-y-0 text-center">
                    
                    {/* Grid Item 1 */}
                     <div className="p-6 bg-white rounded-lg border border-gray-100 shadow-sm dark:bg-gray-800 dark:border-gray-700">
                        <div className="flex justify-center items-center mb-4 w-10 h-10 rounded-full bg-blue-100 lg:h-12 lg:w-12 dark:bg-blue-900 mx-auto">
                            <svg className="w-5 h-5 text-primary lg:w-6 lg:h-6 dark:text-blue-300" fill="currentColor" viewBox="0 0 20 20" xmlns="http://www.w3.org/2000/svg"><path d="M5 3a2 2 0 00-2 2v2a2 2 0 002 2h2a2 2 0 002-2V5a2 2 0 00-2-2H5zM5 11a2 2 0 00-2 2v2a2 2 0 002 2h2a2 2 0 002-2v-2a2 2 0 00-2-2H5zM11 5a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2h-2a2 2 0 01-2-2V5zM11 13a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2h-2a2 2 0 01-2-2v-2z"></path></svg>
                        </div>
                        <h3 className="mb-2 text-xl font-bold dark:text-white">Visual Timeline</h3>
                        <p className="text-gray-500 dark:text-gray-400">Headings become dashes of varying lengths, creating an instant visual map of the article.</p>
                    </div>

                     {/* Grid Item 2 */}
                     <div className="p-6 bg-white rounded-lg border border-gray-100 shadow-sm dark:bg-gray-800 dark:border-gray-700">
                        <div className="flex justify-center items-center mb-4 w-10 h-10 rounded-full bg-green-100 lg:h-12 lg:w-12 dark:bg-green-900 mx-auto">
                           <svg className="w-5 h-5 text-green-600 lg:w-6 lg:h-6 dark:text-green-300" fill="currentColor" viewBox="0 0 20 20" xmlns="http://www.w3.org/2000/svg"><path fillRule="evenodd" d="M11.3 1.046A1 1 0 0112 2v5h4a1 1 0 01.82 1.573l-7 10A1 1 0 018 18v-5H4a1 1 0 01-.82-1.573l7-10a1 1 0 011.12-.38z" clipRule="evenodd"></path></svg>
                        </div>
                        <h3 className="mb-2 text-xl font-bold dark:text-white">Smart Detection</h3>
                        <p className="text-gray-500 dark:text-gray-400">Intelligently hides on non-content pages. No clutter, just utility.</p>
                    </div>

                     {/* Grid Item 3 */}
                     <div className="p-6 bg-white rounded-lg border border-gray-100 shadow-sm dark:bg-gray-800 dark:border-gray-700">
                        <div className="flex justify-center items-center mb-4 w-10 h-10 rounded-full bg-purple-100 lg:h-12 lg:w-12 dark:bg-purple-900 mx-auto">
                            <svg className="w-5 h-5 text-purple-600 lg:w-6 lg:h-6 dark:text-purple-300" fill="currentColor" viewBox="0 0 20 20" xmlns="http://www.w3.org/2000/svg"><path fillRule="evenodd" d="M3 5a1 1 0 011-1h12a1 1 0 110 2H4a1 1 0 01-1-1zM3 10a1 1 0 011-1h12a1 1 0 110 2H4a1 1 0 01-1-1zM3 15a1 1 0 011-1h6a1 1 0 110 2H4a1 1 0 01-1-1z" clipRule="evenodd"></path></svg>
                        </div>
                        <h3 className="mb-2 text-xl font-bold dark:text-white">Interactive</h3>
                        <p className="text-gray-500 dark:text-gray-400">Hover to peek at headings. Click to smooth scroll. Reading long-form has never been easier.</p>
                    </div>
                </div>

                <div className="mt-16 bg-gray-50 dark:bg-gray-800 rounded-lg p-8 transform transition-all hover:scale-[1.01]">
                    <div className="flex flex-col md:flex-row items-center justify-between gap-8 text-left">
                        <div className="md:w-1/2">
                            <h2 className="text-3xl font-bold mb-4 dark:text-white">Respects Your Space</h2>
                            <p className="text-gray-600 dark:text-gray-300 mb-4">
                                Includes a domain blacklist feature. Don't want it on specific sites? Just add them to the list.
                            </p>
                             <p className="text-gray-600 dark:text-gray-300">
                                Customizable position, colors, and offset ensures it fits your reading style seamlessly.
                            </p>
                        </div>
                        <div className="md:w-1/2 bg-white dark:bg-gray-900 w-full rounded-lg shadow-inner flex items-center justify-center p-4">
                              <Image 
                                src="/images/smart-toc-settings.png" 
                                alt="Customization Interface" 
                                width={600} 
                                height={400} 
                                className="rounded shadow-md w-full h-auto"
                            />
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
}
