import CommonBanner from "../../components/commonComponents/banner/CommonBanner"
// import img from '../../assets/HomePage_banner1.jpg'
import img1 from '../../assets/property_images/img_17.jpg'
import Parallax from "../../components/commonComponents/parallax/Parallax"

const About = () => {
    return (
        <section>
            <div>
                <CommonBanner image={img1} PageName={'About Us'} />
            </div>
            <div className="tracking-wide py-20 px-8 lg:px-32 flex flex-col gap-8 text-justify">
                {/* title */}
                <div>
                    <span className="text-4xl font-medium">Welcome to Gudai Bungalow</span>
                </div>

                {/* description */}
                <div className="text-base font-thin flex flex-col gap-6 px-4 sm:px-6 md:px-12 lg:px-16 xl:px-20 py-8 max-w-7xl mx-auto">
                    <p className="text-lg sm:text-xl font-semibold text-gray-900 text-center md:text-left">
                        Godai Bungalow – 4BHK Villa with Pool, Party Hall & Scenic Views
                    </p>

                    <p className="text-gray-700 text-justify">
                        Escape to nature at <strong>Godai Bungalow</strong>, a beautifully designed 4BHK
                        villa surrounded by lush hills and waterfalls, just minutes from{" "}
                        <strong>Bhaje Waterfall</strong>, <strong>Lohagad</strong>, and{" "}
                        <strong>Visapur Fort</strong>.
                    </p>

                    <ul className="text-gray-700 list-none space-y-3">
                        <li>✔ Private Swimming Pool with stunning views</li>
                        <li>✔ Spacious Living Room and Open Balcony for relaxing</li>
                        <li>✔ Large Party Hall – perfect for celebrations</li>
                        <li>✔ Small Garden – ideal for quiet strolls or family time</li>
                        <li>✔ Close to trekking spots and nature trails</li>
                    </ul>

                    <p className="text-gray-700 text-justify">
                        Perfect for families, friends, or small events, this villa offers comfort,
                        privacy, and breathtaking surroundings — all just a short drive from{" "}
                        <strong>Mumbai</strong> and <strong>Pune</strong>.
                    </p>

                    <p className="font-medium text-gray-800 text-center md:text-left mt-6">
                        Book your hillside getaway today!
                    </p>
                </div>
            </div>

            {/* Parallax  */}
            <div>
                <Parallax
                    image={img1}
                    title={'Godai Bungalow – Luxury Amidst the Hills of Lonavala'}
                    description={
                        'Discover the charm of Lonavala at Godai Bungalow, where modern elegance meets natural serenity. Nestled in the rolling hills, our property is perfect for relaxation, adventure, and unforgettable gatherings. From scenic views to warm hospitality, every moment here is crafted to make your stay truly special.'
                    }
                />
            </div>

        </section>
    )
}

export default About