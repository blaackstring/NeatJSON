import { footercolors, footerData } from '@/constants/constants';
import Link from 'next/link';



const Footer = () => {
    return (
        <footer className={`  w-full border-t border-gray-600 bg-[${footercolors.mainPage}] text-white py-6 mt-10`}>
            <div className=" container mx-auto px-4 flex flex-col md:flex-row justify-between lg:items-center">
                <div className="mb-4 md:mb-0">
                    <span className={`text-[${footercolors.activePage}] text-xl font-bold font-mono`}>{`{ ${footerData.title} }`}</span>
                    <p className="text-gray-400 text-sm mt-1">
                        {footerData.description}
                    </p>
                </div>

                <div className="flex  lg:px-10  gap-4 lg:flex-row flex-row text-sm text-gray-300">
                    {footerData.links.map((link, index) => (
                        <Link key={index} href={link.href} className={`hover:text-[${footercolors.hoverPage}] transition-colors`}>
                            {link.title}
                        </Link>
                    ))}
                </div>
            </div>
            <div className="mt-6 text-center text-xs text-gray-500">
                &copy; {new Date().getFullYear()} {footerData.title}. All rights reserved.
            </div>
        </footer>
    );
};

export default Footer;
