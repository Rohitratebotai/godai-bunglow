import img1 from '../../../assets/property_images/img_13.jpg'
import img4 from '../../../assets/property_images/img_16.jpg'
import img2 from '../../../assets/property_images/img_18.jpg'
import img3 from '../../../assets/property_images/img_19.jpg'

interface Room {
    title: string,
    thumbnail: string,
    description: string,
}

const ExclusiveService_Card = () => {
    //  Card Data 
    const data: Room[] = [
        {
            title: "Welcome to Gudai Bungalow",
            thumbnail: img1,
            description: "Nestled in the heart of Lonavala, Gudai Bungalow offers a luxurious escape surrounded by scenic hills and refreshing greenery."
        },
        {
            title: "Your Home in Lonavala",
            thumbnail: img2,
            description: "Experience comfort and elegance at Gudai Bungalow — a perfect getaway that feels like home, yet far from the ordinary."
        },
        {
            title: "Relax, Refresh, Rejuvenate",
            thumbnail: img3,
            description: "Unwind with serene views, cozy corners, and refreshing beverages that make every moment at Gudai Bungalow special."
        },
        {
            title: "Celebrate Life’s Best Moments",
            thumbnail: img4,
            description: "From intimate gatherings to grand celebrations, Gudai Bungalow in Lonavala sets the perfect backdrop for memories that last forever."
        },
    ];


    return (
        <section>
            <div className='h-full w-full'>
                {/* mapping Card  */}
                <div className='grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10 px-6 '>
                    {data?.map((item) => {
                        return (
                            <div
                                key={item.title}
                                className="group relative h-[50vh] md:h-[72vh] w-full mb-3  rounded-lg overflow-hidden"
                            >
                                <img
                                    className="object-cover h-4/6 w-full  rounded-lg "
                                    src={item.thumbnail}
                                    alt="BackgroundImage"
                                />
                                <div className="h-2/6 flex flex-col justify-start items-center gap-1 text-center px-5 py-4">
                                    <p className="text-base font-light lg:text-xl ">{item.description}</p>
                                </div>
                                <span className="cursor-pointer text-xl md:text-2xl font-bold absolute inset-0 flex justify-center items-center text-white  text-center group-hover:-top-20 transform duration-200 px-4 py-[6px]">
                                    {item.title}
                                </span>
                            </div>
                        )
                    })}
                </div>
            </div>
        </section>
    )
}

export default ExclusiveService_Card;
