import { Swiper, SwiperSlide } from 'swiper/react';
import { Navigation, Pagination, Scrollbar, A11y, Autoplay } from 'swiper/modules';
import '../../../App.css';
import img1 from '../../../assets/property_images/img_14.jpg';
import img2 from '../../../assets/property_images/img_2.jpg';
import img3 from '../../../assets/property_images/img_17.jpg';
// import Homepage_form from '../homepage_form/Homepage_form';

const Slider = () => {

    const images = [
        { id: 1, src: img1, alt: 'Image 1' },
        { id: 2, src: img2, alt: 'Image 2' },
        { id: 3, src: img3, alt: 'Image 3' },
    ];

    return (
        <section className="relative text-black w-full flex justify-center items-center">
            <div className='md:h-screen w-full h-[70vh]'>
                <Swiper
                    modules={[Navigation, Pagination, Scrollbar, A11y, Autoplay]}
                    spaceBetween={10}
                    autoplay={{ delay: 3000, disableOnInteraction: false }}
                    loop={true}
                >
                    {images.map((image) => (
                        <SwiperSlide key={image.id}>
                            <div className="h-[70vh] md:h-screen w-full">
                                <img src={image.src} alt={image.alt} className="object-cover w-full h-full" />
                            </div>
                        </SwiperSlide>
                    ))}
                </Swiper>
            </div>
        </section>
    );
};

export default Slider;