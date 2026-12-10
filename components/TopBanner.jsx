const TopBanner = () => {
    const bannerItems = [
        "Get a treatment plan made for you ✨",
        "Get a braces plan designed for your smile and bite ✨",
        "Know your problem. Understand your options. Choose your treatment ✨",
        "Don’t delay the dental care you need because of cost ✨",
        "Get complete dental care under one roof ✨",
        "Get treated with care, comfort, and confidence ✨",
    ];

    return (
        <div className="sticky top-0 z-50 w-full overflow-hidden bg-[#30243F] text-white shadow-2xl">
            <div className="flex w-max animate-marquee whitespace-nowrap">
                {[...bannerItems, ...bannerItems].map((item, index) => (
                    <div key={index} className="flex shrink-0 items-center">
                        <span className="px-6 py-2 text-xs font-medium tracking-wide">
                            {item}
                        </span>
                        <span className="text-[10px] text-[#E8A6BD]/80">✦</span>
                    </div>
                ))}
            </div>
        </div>
    );
};

export default TopBanner;