import Link from 'next/link';

const Extensions = () => {
    return (
        <section className="bg-white dark:bg-gray-900">
            <div className="py-8 px-4 mx-auto max-w-screen-xl lg:py-16 lg:px-6">
                 <div className="mx-auto max-w-screen-md text-center mb-8 lg:mb-12">
                    <h2 className="mb-4 text-4xl tracking-tight font-extrabold text-gray-900 dark:text-white">Chrome Extensions</h2>
                    <p className="mb-5 font-light text-gray-500 sm:text-xl dark:text-gray-400">Productivity tools designed to enhance your browsing experience.</p>
                </div>
                <div className="grid gap-8 mb-6 lg:mb-16 md:grid-cols-2">
                    <div className="items-center bg-gray-50 rounded-lg shadow-sm sm:flex dark:bg-gray-800 dark:border-gray-700">
                        <div className="p-5">
                            <h3 className="text-xl font-bold tracking-tight text-gray-900 dark:text-white">
                                <Link href="/ai-chat-navigator" className="hover:text-primary underline">AI Chat Navigator</Link>
                            </h3>
                            <p className="mt-3 mb-4 font-light text-gray-500 dark:text-gray-400">Navigate AI chats like a pro. Jump buttons, visual timeline, and more for ChatGPT, Claude, and Gemini.</p>
                             <Link href="/ai-chat-navigator" className="inline-flex items-center font-medium text-primary hover:underline">
                                Learn More
                                <svg className="ml-2 w-4 h-4" fill="currentColor" viewBox="0 0 20 20" xmlns="http://www.w3.org/2000/svg"><path fillRule="evenodd" d="M10.293 3.293a1 1 0 011.414 0l6 6a1 1 0 010 1.414l-6 6a1 1 0 01-1.414-1.414L14.586 11H3a1 1 0 110-2h11.586l-4.293-4.293a1 1 0 010-1.414z" clipRule="evenodd"></path></svg>
                            </Link>
                        </div>
                    </div>
                    <div className="items-center bg-gray-50 rounded-lg shadow-sm sm:flex dark:bg-gray-800 dark:border-gray-700">
                         <div className="p-5">
                            <h3 className="text-xl font-bold tracking-tight text-gray-900 dark:text-white">
                                <Link href="/smart-toc-sidebar" className="hover:text-primary underline">Smart TOC Sidebar</Link>
                            </h3>
                            <p className="mt-3 mb-4 font-light text-gray-500 dark:text-gray-400">Visual navigation & article map. Automatically generates a sleek sidebar table of contents.</p>
                             <Link href="/smart-toc-sidebar" className="inline-flex items-center font-medium text-primary hover:underline">
                                Learn More
                                <svg className="ml-2 w-4 h-4" fill="currentColor" viewBox="0 0 20 20" xmlns="http://www.w3.org/2000/svg"><path fillRule="evenodd" d="M10.293 3.293a1 1 0 011.414 0l6 6a1 1 0 010 1.414l-6 6a1 1 0 01-1.414-1.414L14.586 11H3a1 1 0 110-2h11.586l-4.293-4.293a1 1 0 010-1.414z" clipRule="evenodd"></path></svg>
                            </Link>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
}

export default Extensions;
