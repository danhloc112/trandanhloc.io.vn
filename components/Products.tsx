const Products = () => {
    const platforms = [
        {
            name: "Shopify Apps",
            description: "Powerful apps optimized for Shopify merchants to boost sales and productivity.",
            icon: (
                <svg className="w-10 h-10 mb-2 text-green-500" fill="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                   <path d="M17.8182 3.81818L19.4545 10.3636H24L20.1818 20.1818L12 16.9091L3.81818 20.1818L0 10.3636H4.54545L6.18182 3.81818L12 6.54545L17.8182 3.81818ZM12 8.72727L8.72727 7.27273L7.63636 11.6364H16.3636L15.2727 7.27273L12 8.72727Z" />
                </svg>
            )
        },
        {
            name: "Wix Apps",
            description: "Custom solutions integrated seamlessly into the Wix ecosystem.",
            icon: (
                 <svg className="w-10 h-10 mb-2 text-blue-500" fill="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                    <path d="M7.41982 7.76636L4.01891 18.0002H0.25L4.44564 5.37891H8.09918L9.93327 12.022L11.751 5.37891H15.0256L15.8234 8.70782L16.2736 5.37891H19.5109L18.4282 18.0002H15.1189L15.4805 13.9109L14.7747 18.0002H11.2323L9.04364 9.07009L7.41982 7.76636ZM21.9442 5.37891H23.75V18.0002H21.9442V5.37891Z" />
                </svg>
            )
        },
        {
             name: "Shopline Apps",
             description: "Enhancing the Shopline experience with tailored applications.",
             icon: (
                <svg className="w-10 h-10 mb-2 text-orange-500" fill="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                   <path d="M12 2L2 7L12 12L22 7L12 2Z" />
                   <path d="M2 17L12 22L22 17" />
                   <path d="M2 12L12 17L22 12" />
                </svg>
             )
        }
    ];

    return (
        <section id="products" className="bg-gray-50 dark:bg-gray-800">
            <div className="py-8 px-4 mx-auto max-w-screen-xl lg:py-16 lg:px-6">
                <div className="mx-auto max-w-screen-md text-center mb-8 lg:mb-12">
                    <h2 className="mb-4 text-4xl tracking-tight font-extrabold text-gray-900 dark:text-white">Products</h2>
                    <p className="mb-5 font-light text-gray-500 sm:text-xl dark:text-gray-400">Solutions built for various e-commerce and web platforms.</p>
                </div>
                <div className="space-y-8 md:grid md:grid-cols-2 lg:grid-cols-3 md:gap-12 md:space-y-0">
                    {platforms.map((platform, index) => (
                        <div key={index} className="flex flex-col items-center justify-center p-6 text-center bg-white rounded-lg border border-gray-100 shadow-sm dark:border-gray-600 xl:p-8 dark:bg-gray-900 dark:text-white">
                           {platform.icon}
                            <h3 className="mb-2 text-xl font-bold">{platform.name}</h3>
                            <p className="font-light text-gray-500 dark:text-gray-400">{platform.description}</p>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
}

export default Products;
