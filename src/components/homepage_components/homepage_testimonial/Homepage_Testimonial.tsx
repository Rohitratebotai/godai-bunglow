import { Swiper, SwiperSlide } from 'swiper/react';
import { Navigation, Pagination, Scrollbar, A11y, Autoplay } from 'swiper/modules';
import { MdOutlineNavigateNext } from "react-icons/md";
import { GrFormPrevious } from "react-icons/gr";
import img1 from '../../../assets/testionial_reviewSection/review1.png';
import img2 from '../../../assets/testionial_reviewSection/review2.png';
import img3 from '../../../assets/testionial_reviewSection/review3.png';
import img4 from '../../../assets/testionial_reviewSection/review4.png';
import img5 from '../../../assets/testionial_reviewSection/review5.png';
import img6 from '../../../assets/testionial_reviewSection/review6.png';
import Heading from '../../commonComponents/heading/Heading';
import logo from '../../../assets/property_images/img_7.jpg';

interface reviews {
    icon: any;
    review: string;
    clientName: string;
    thumbnail: string;
    rating: number;
}

const Homepage_Testimonial = () => {
    const data: reviews[] = [
        { icon: logo, review: "Really enjoyed our stay here. The location is convenient, the food is great, and everything was well-maintained. Would love to visit again!", clientName: 'Rahul Bhavikatti', thumbnail: img1, rating: 4.5 },
        { icon: logo, review: "Our group of 8 friends and 1 toddler spent a weekend in Lonavala, staying at Godai Bungalow for 2 nights. The experience was truly relaxing.", clientName: 'Pankhuri Juyal', thumbnail: img2, rating: 5 },
        { icon: logo, review: "Visited this amazing comfort place with my Infosys group of 7 friends in Lonavala and our group is in love with this place..it has vintage vibes so comfy has all the best facilities and pool as well.", clientName: 'Ritika Tiwari', thumbnail: img3, rating: 4.7 },
        { icon: logo, review: "Bungalow is super clean & neat . Well furnished & design.Perfect location , perfect for family & friends weekend outing . Food is very tasty . All members are very co-operative . Owner is very kind & helpful .", clientName: 'Archana Keny', thumbnail: img4, rating: 4.5 },
        { icon: logo, review: "Good play to hang out with family and friends", clientName: 'Kalyan Ram', thumbnail: img5, rating: 4.8 },
        { icon: logo, review: "Excellent experience !😀 When I visited this superb Place first time it was absolutely mind refreshing experience i felt ,right from their Food , environment and most importantly their service .", clientName: 'Siddhesh Parab', thumbnail: img6, rating: 5 },
    ];

    return (
        <div className=''>
            <span className='text-center'>
                <Heading title='Hear What Our Happy Guests Are Saying' />
            </span>
            <div className="relative w-full h-full px-4 sm:px-6 lg:px-10 pb-10 ">
                <Swiper
                    modules={[Navigation, Pagination, Scrollbar, A11y, Autoplay]}
                    spaceBetween={10}
                    slidesPerView={1}
                    navigation={{ nextEl: '.NextElement', prevEl: '.PrevElement' }}
                    autoplay={{ delay: 2500, disableOnInteraction: false }}
                    breakpoints={{
                        468: { slidesPerView: 2, spaceBetween: 15 },
                        768: { slidesPerView: 2, spaceBetween: 20 },
                        1024: { slidesPerView: 4, spaceBetween: 30 }
                    }}
                    className="w-full"
                >
                    {data.map((item, index) => (
                        <SwiperSlide key={index}>
                            <div className="w-full max-w-sm md:max-w-md lg:max-w-lg xl:max-w-xl border-2 bg-[#576328] shadow-lg rounded-lg p-4 lg:p-6 flex flex-col gap-4 transform transition duration-300 h-[300px] md:h-[350px]">
                                {/* Logo Section */}
                                <div className="flex items-center gap-3">
                                    <img className="w-12 h-12 md:w-16 md:h-16 border rounded-full bg-black" src={logo} alt="Logo" />
                                </div>

                                {/* ⭐ Rating Section */}
                                <div className="flex items-center gap-1 text-yellow-500">
                                    {Array.from({ length: 5 }, (_, i) => (
                                        <span key={i}>{i + 1 <= Math.floor(item.rating) ? '★' : '☆'}</span>
                                    ))}
                                    <span className="text-white text-sm">({item.rating})</span>
                                </div>

                                {/* Review Text */}
                                <p className="text-sm text-white lg:text-lg leading-relaxed">
                                    {item.review.substring(0, 100)}...
                                </p>

                                {/* Client Info */}
                                <div className="flex items-center justify-between border-t pt-3">
                                    <p className="font-medium text-sm lg:text-base text-white">{item.clientName}</p>
                                    <img className="w-10 h-10 lg:w-14 lg:h-14 rounded-full border" src={item.thumbnail} alt="Client Image" />
                                </div>
                            </div>
                        </SwiperSlide>
                    ))}
                </Swiper>
                <div className='absolute top-1/2 left-0 right-0 z-20 flex justify-between items-center px-1 md:px-5 transform -translate-y-1/2'>
                    <div className='PrevElement flex text-xl md:text-2xl border justify-center items-center bg-white cursor-pointer h-10 w-10 md:h-14 md:w-14 rounded-full text-black'>
                        <GrFormPrevious />
                    </div>
                    <div className='NextElement flex text-xl md:text-2xl border justify-center items-center bg-white cursor-pointer h-10 w-10 md:h-14 md:w-14 rounded-full text-black'>
                        <MdOutlineNavigateNext />
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Homepage_Testimonial;
