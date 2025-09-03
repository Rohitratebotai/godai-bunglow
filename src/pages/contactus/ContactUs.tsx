import CommonBanner from "../../components/commonComponents/banner/CommonBanner"
import img from '../../assets/property_images/img_23.jpg';

const contactInfo = [
    {
        icon: "📍",
        text: " Alibaug, Maharashtra, India",
    },
    { icon: "📞", text: "+91-9324860381" },
    { icon: "✉️", text: "godai.bungalow@gmail.com" },
];

const ContactUs = () => {
    return (
        <section className=''>
            {/* Banner  */}
            <div>
                <CommonBanner image={img} PageName={'Contact Us'} />
            </div>
            {/* Contact Info Section  */}
            <div className="flex flex-col md:flex-row gap-8 px-4 lg:px-20 py-8">
                {/* Left Section */}
                <div className="md:w-1/2 text-gray-600 text-lg leading-relaxed">
                    <span>
                        Discover the perfect blend of luxury and tranquility at <strong>Gudai Bungalow</strong>, nestled in the lush hills of <strong>Lonavala</strong>. Whether you’re looking for a peaceful hillside retreat or an adventure-filled getaway, our exquisite property promises an unforgettable stay.
                        <br /><br />
                        Enjoy premium amenities, including spacious accommodations, scenic valley views, high-speed WiFi, 24/7 security, and personalized services to make your experience seamless. Escape to serenity and book your stay at <strong>Gudai Bungalow</strong> today!
                    </span>
                </div>


                {/* Right Section */}
                <div className="md:w-1/2 text-gray-800 text-lg leading-relaxed space-y-4">
                    {contactInfo.map((info, index) => (
                        <div key={index} className="flex items-start">
                            <span className="text-orange-500 mr-4">{info.icon}</span>
                            <span>{info.text}</span>
                        </div>
                    ))}
                </div>
            </div>

          
        </section>
    )
}

export default ContactUs