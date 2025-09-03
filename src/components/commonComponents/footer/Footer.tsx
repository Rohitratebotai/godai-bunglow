// import { Link } from 'react-router-dom';
import logo from '../../../assets/property_images/img_7.jpg';
import {
    FaFacebook, FaTwitter, FaYoutube, FaInstagram
} from 'react-icons/fa';
import { ImGithub } from 'react-icons/im';
import {
    IoIosMail, IoIosCall,
    IoIosArrowForward
} from "react-icons/io";
import { footerData } from '../../../data';

const iconMap = {
    ImGithub,
    FaTwitter,
    FaFacebook,
    FaInstagram,
    FaYoutube,
    IoIosMail,
    IoIosCall,
    IoIosArrowForward
};

const Footer = () => {
    return (
        <footer className="py-12 px-6 bg-black text-[#b3b3b3]">
            <div className="max-w-screen-xl mx-auto grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10">

                {/* Logo & Socials */}
                <div className="flex flex-col items-center lg:items-start gap-6">
                    <img className="w-28 rounded-xl shadow-md" src={logo} alt="brand logo" />
                    <div className="flex text-2xl gap-6">
                        {footerData.socialLinks.map(({ icon, link }, index) => {
                            const IconComponent = iconMap[icon];
                            return (
                                <a
                                    key={index}
                                    href={link}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="hover:text-white transition-colors duration-300"
                                >
                                    <IconComponent />
                                </a>
                            );
                        })}
                    </div>
                </div>

                {/* Contact Information */}
                <div className="text-center lg:text-left">
                    <h2 className="text-xl font-semibold text-white mb-4 border-b border-gray-700 pb-2">Contact Us</h2>
                    <div className="flex flex-col gap-3">
                        {footerData.contactInfo.map(({ icon, text }, index) => {
                            const IconComponent = iconMap[icon];
                            return (
                                <p
                                    key={index}
                                    className="flex items-center justify-center lg:justify-start gap-2 hover:text-white transition-colors duration-300"
                                >
                                    <IconComponent className="text-lg" />
                                    <span>{text}</span>
                                </p>
                            );
                        })}
                    </div>
                </div>

                {/* Google Map */}
                <div className="flex flex-col items-center lg:items-start">
                    <h2 className="text-xl font-semibold text-white mb-4 border-b border-gray-700 pb-2">Find Us</h2>
                    <iframe
                        src={footerData.mapSrc}
                        loading="lazy"
                        className="w-full h-48 rounded-lg shadow-md"
                    ></iframe>
                </div>
            </div>

            {/* Bottom Copyright */}
            <div className="mt-12 text-center text-sm text-gray-400 border-t border-gray-800 pt-6">
                © {new Date().getFullYear()} The Godai Bungalow — All rights reserved | Designed by <a href='https://ratebotai.com/' className="text-white font-medium">RateBotAi</a>
            </div>
        </footer>
    );
};

export default Footer;
