import logo from "../src/assets/property_images/img_7.jpg";

// import img1 from './assets/HomePage_banner1.jpg'
// import img2 from './assets/HomePage_banner1.jpg'
// import img3 from './assets/HomePage_banner1.jpg'

// Property Images iIrastays 



// All Properties Data
export const propertyData = [
    {
        id: 1,
        property_name: "iIRA Stays - Ocean Bliss",
        property_description: "Welcome to our serene homestay, nestled along the rocky shores of Dighodi Beach in Alibaug. This peaceful retreat offers breathtaking sea views, cozy accommodations, and warm hospitality, making it the perfect getaway from city life. Whether you're looking for a relaxing beach vacation, a romantic escape, or an adventure-filled holiday, iIRA Stays - Ocean Bliss promises an unforgettable stay.",
        property_location: "Ocean Bliss, Near Dighodi cricket ground, Sasawane, Alibaug, Maharashtra 402204",
        // property_img: [iIra8, iIra24, iIra11, iIra1, iIra2, iIra3, iIra4, iIra5, iIra6, iIra7, iIra10, iIra11, iIra12, iIra13, iIra14, iIra15, iIra16, iIra17, iIra18, iIra19, iIra20, iIra21, iIra22, iIra23, iIra9,iIra25, iIra26, iIra27, iIra28, iIra29],
        // property_brandId: "194",
        property_amenities: [
            {
                amenities_type: "Rooms",
                amenities_count: 4,
                amenities_icon: "bed", // Changed to string identifier instead of React element
            },
            {
                amenities_type: "Parking",
                amenities_availablity: 'Available',
                amenities_icon: "car",
            },
            {
                amenities_type: "Pools",
                amenities_availablity: 'Unavailable',
                amenities_icon: "pool",
            },
            {
                amenities_type: "Internet",
                amenities_availablity: 'available',
                amenities_icon: "wifi",
            },
            {
                amenities_type: "Washrooms",
                amenities_availablity: 'Private',
                amenities_count: 4,
                amenities_icon: "shower",
            },
            {
                amenities_type: "Air condition",
                amenities_availablity: 'available',
                amenities_icon: "ac",
            }
        ],
        property_services: ["Free Parking", "24/7 Check-In", "Full-service laundry", "Housekeeping daily", "Mineral Water"],
        status: "Available",
        property_details: [
            {
                type: "Games room",
                value: "Unavailable"
            },
            {
                type: "Beach Access",
                value: "Available"
            }
        ],
        // property_aditional_details: [
        //     {
        //         type: "smoking",
        //         value: ""
        //     },
        //     {
        //         type: "Pets ",
        //         value: ""
        //     },
        // ],
        property_address: [
            {
                type: "Place",
                value: "Ocean Bliss, Near Dighodi cricket ground"
            },
            {
                type: "City",
                value: "Alibaug"
            },
            {
                type: "Area",
                value: "Sasawane"
            },
            {
                type: "State",
                value: "Maharashtra"
            },
            {
                type: "Postal Code",
                value: "402204"
            },
            {
                type: "Country",
                value: "India"
            }
        ]

    },

];


export const navbarData = {
    details: [
        {
            id: 1,
            icon: 'IoIosMail',
            data: 'SSGRANDSIRCILLA@gmail.com'
        },
        {
            id: 2,
            icon: 'IoIosCall',
            data: '9394607407'
        },
    ],
    logo: [
        {
            id: 1,
            image: logo, // Replace with the actual logo image path
            alt: "Company Logo"
        }
    ],
    navmenu: [
        {
            id: 1,
            title: "Home",
            link: "/",
            submenu: []
        },
        {
            id: 2,
            title: "About",
            link: "/about",
            submenu: []
        },
        // {
        //     id: 3,
        //     title: "Villas",
        //     link: "/",
        //     // submenu: [propertyData[0].property_name, propertyData[1].property_name, propertyData[2].property_name, propertyData[3].property_name, propertyData[4].property_name]   // Add the property names here
        // },
        {
            id: 3,
            title: "Contact",
            link: "/contact",
            submenu: []
        },

    ],
    button: [
        {
            id: 1,
            type: "primary",
            text: "Login"
        }

    ]
};


import {
    FaFacebook, FaTwitter, FaInstagram, FaYoutube
} from 'react-icons/fa';
import { ImGithub } from 'react-icons/im';
import { IoIosMail, IoIosCall, IoIosArrowForward } from 'react-icons/io';
// import ExclusiveService_Card from "./components/homepage_components/homepage_exclusiveservice/ExclusiveService_Card";

// Define icon keys as a union type
export type IconKey =
    | 'FaFacebook'
    | 'FaTwitter'
    | 'FaInstagram'
    | 'FaYoutube'
    | 'ImGithub'
    | 'IoIosMail'
    | 'IoIosCall'
    | 'IoIosArrowForward';

// Icon mapping interface
export interface IconMapping {
    [key: string]: React.ComponentType<{ className?: string }>;
}

// Social Links Interface
export interface SocialLink {
    icon: IconKey;
    link: string;
}

// Contact Info Interface
export interface ContactInfo {
    icon: IconKey;
    text: string;
}

// Villa Links Interface
export interface VillaLink {
    icon: IconKey;
    text: string;
    link: string;
}

// Footer Data Interface
export interface FooterDataInterface {
    socialLinks: SocialLink[];
    contactInfo: ContactInfo[];
    villaLinks: VillaLink[];
    mapSrc: string;
}

// Icon Mapping
export const iconMap: IconMapping = {
    FaFacebook,
    FaTwitter,
    FaInstagram,
    FaYoutube,
    ImGithub,
    IoIosMail,
    IoIosCall,
    IoIosArrowForward
};

export const footerData: FooterDataInterface = {
    socialLinks: [
        { icon: 'FaFacebook', link: 'https://facebook.com' },
        { icon: 'FaTwitter', link: 'https://twitter.com' },
        { icon: 'FaInstagram', link: 'https://instagram.com' },
        { icon: 'FaYoutube', link: 'https://youtube.com' },
    ],
    contactInfo: [
        { icon: 'IoIosMail', text: 'godai.bungalow@gmail.com' },
        { icon: 'IoIosCall', text: '+91 9324860381' },
    ],
    villaLinks: [
        { icon: 'IoIosArrowForward', text: 'iIra Stays - Ocean Bliss', link: '/' },
        // { icon: 'IoIosArrowForward', text: 'Casa 3 bhk', link: '/' },
        // { icon: 'IoIosArrowForward', text: 'Hotel Lotus', link: '/' },
        // { icon: 'IoIosArrowForward', text: 'Panchvati Resort', link: '/' },
    ],
    mapSrc: 'https://www.google.com/maps/embed?pb=!1m14!1m8!1m3!1d3778.291945394065!2d73.4786275!3d18.7404922!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3bc2abaa17667333%3A0xa426c5168e265e19!2sGodai%20Bungalow!5e0!3m2!1sen!2sin!4v1756817973034!5m2!1sen!2sin'
};
