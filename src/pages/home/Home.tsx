import Parallax from "../../components/commonComponents/parallax/Parallax"
import Amenities from "../../components/homepage_components/amenities/Amenities"
import Homepage_ExclusiveService from "../../components/homepage_components/homepage_exclusiveservice/Homepage_ExclusiveService"
import Homepage_LetUsGuide from "../../components/homepage_components/homepage_letusguide/Homepage_LetUsGuide"
// import Homepage_Properties from "../../components/homepage_components/homepage_Properties/Homepage_Properties"
import Homepage_Testimonial from "../../components/homepage_components/homepage_testimonial/Homepage_Testimonial"
import Homepage_WhyChoose from "../../components/homepage_components/homepage_whychoose/Homepage_WhyChoose"
import Slider from "../../components/homepage_components/slider/Slider"
import img from '../../assets/property_images/img_12.jpg'

const Home = () => {
    // Slider Images 
    return (
        <section className="relative font-roboto">
            <div className="w-full">
                <Slider />
            </div>
            {/* <div>
                <Homepage_Properties />
            </div> */}
            <div className=" px-4 lg:px-20 ">
                <Amenities />
            </div>
            <div>
                <Parallax
                    image={img}
                    title={'Escape to Godai Bungalow – Your Serene Lonavala Retreat'}
                    description={
                        'Tucked away in the lush green hills of Lonavala, Godai Bungalow offers the perfect blend of luxury, comfort, and tranquility. Surrounded by scenic valleys and fresh mountain air, it is an ideal escape for family getaways, celebrations, or peaceful retreats. Experience unmatched hospitality and create memories in the heart of nature.'
                    }
                />
            </div>
            <div className="">
                <Homepage_LetUsGuide />
            </div>
            <div className="">
                <Homepage_ExclusiveService />
            </div>
            <div className="">
                <Homepage_WhyChoose />
            </div>
            <div className="">
                <Homepage_Testimonial />
            </div>
        </section>
    )
}

export default Home