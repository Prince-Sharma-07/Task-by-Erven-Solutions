import BenefitCard from './BenefitCard';
import ContentCard from './ContentCard';
import CTAButton from './CTAButton';
import FeatureCard from './FeatureCard';
import QACard from './QACard';
import ReviewCard from './ReviewCard';
import VideoCard from './VideoCard';

export default function FeaturedSection() {


    const FeaturesData = [
        {
            title: "Wellness Retreats",
            description: "Rejuvenate your mind, body, and spirit with curated wellness experiences",
            image: "/feature1.png"
        },
        {
            title: "Wellness Retreats",
            description: "Rejuvenate your mind, body, and spirit with curated wellness experiences",
            image: "/feature2.png"
        },
        {
            title: "Wellness Retreats",
            description: "Rejuvenate your mind, body, and spirit with curated wellness experiences",
            image: "/feature3.png"
        },
        {
            title: "Wellness Retreats",
            description: "Rejuvenate your mind, body, and spirit with curated wellness experiences",
            image: "/feature4.png"
        }
    ]

    const BenefitsData = [
        {
            title: "Blending Nature & Nurture",
            description: "Thoughtfully designed experiences that combine wellness, adventure, and reflection.",
            image: "/benefit1.svg"
        },
        {
            title: "Tailored to Your Needs",
            description: "Customized corporate offsites, wellness escapes, and community journeys crafted for lasting impact.",
            image: "/benefit2.svg"
        },
        {
            title: "Care at Every Step",
            description: "From planning to execution, we bring warmth, attention, and personal touch.",
            image: "/benefit3.svg"
        },
        {
            title: "Strengthening Bonds",
            description: "Experiences designed to deepen team trust, build connections, and spark collaboration.",
            image: "/benefit4.svg"
        },
        {
            title: "Transforming Work & Life",
            description: "Retreats that recharge individuals, elevate teams, and fuel organizational growth.",
            image: "/benefit5.svg"
        },
        {
            title: "Driven by Purpose",
            description: "Creating experiences that go beyond relaxation—designed to inspire, energize, and empower.",
            image: "/benefit6.svg"
        }
    ];

    const FAQs = [
        {
            Q: "1. What is the Traveon Wellness Festival?",
            A: "India’s first workplace and institutional wellness festival—a joyful celebration of mind, body, heart, and soul. It brings teams together through holistic wellness experiences, unique and powerful healing tools, and mindful collective activities, creating lasting happiness and well-being."
        },
        {
            Q: "2. Why does my organization need a Wellness Festival?",
            A: "India’s first workplace and institutional wellness festival—a joyful celebration of mind, body, heart, and soul. It brings teams together through holistic wellness experiences, unique and powerful healing tools, and mindful collective activities, creating lasting happiness and well-being."
        },
        {
            Q: "3. What kind of activities are included in the Wellness Festival?",
            A: "India’s first workplace and institutional wellness festival—a joyful celebration of mind, body, heart, and soul. It brings teams together through holistic wellness experiences, unique and powerful healing tools, and mindful collective activities, creating lasting happiness and well-being."
        },
        {
            Q: "4. Can the festival be customized for my organization?",
            A: "India’s first workplace and institutional wellness festival—a joyful celebration of mind, body, heart, and soul. It brings teams together through holistic wellness experiences, unique and powerful healing tools, and mindful collective activities, creating lasting happiness and well-being."
        },
        {
            Q: "5. Can we integrate company values into the festival?",
            A: "India’s first workplace and institutional wellness festival—a joyful celebration of mind, body, heart, and soul. It brings teams together through holistic wellness experiences, unique and powerful healing tools, and mindful collective activities, creating lasting happiness and well-being."
        },
        {
            Q: "6. What if our team is remote or hybrid?",
            A: "India’s first workplace and institutional wellness festival—a joyful celebration of mind, body, heart, and soul. It brings teams together through holistic wellness experiences, unique and powerful healing tools, and mindful collective activities, creating lasting happiness and well-being."
        },
    ]

    return (
        <section className='bg-white flex flex-col gap-10 items-center pt-[80px]'>

            <div className='text-center flex flex-col gap-3 max-w-2xl'>
                <h2 className='text-[40px] font-bold'>Experience the <em className="bg-gradient-to-r from-[#00C5C5] to-[#009F26] text-transparent bg-clip-text font-[cormorant] text-[48px]">Transformation</em></h2>
                <p className='text-lg text-[#6D7472]'>Whether seeking personal renewal, team growth, cultural connection, or business excellence, we create experiences that leave lasting impact.</p>
            </div>

            <img src="/RectDots.svg" alt="dots" className='absolute z-0 left-22 top-187' />

            <div className='grid grid-cols-2 gap-4'>
                {FeaturesData.map((feature) => <FeatureCard feature={feature} />)}
            </div>

            <div className='bg-gradient-to-b from-[#ECF5EF] to-[#DBF3E0] w-full '>
                <img src="/Subtract2.svg" alt="" />
                <div className='py-10 flex flex-col items-center gap-10'>
                    <div className='flex flex-col gap-2 items-center text-center'>
                        <h2 className='font-bold text-4xl font-[arial]'>Why Retreats by <em className='bg-gradient-to-r from-[#00C5C5] to-[#009F26] text-transparent bg-clip-text font-[cormorant] text-[48px]'>Traveon?</em></h2>
                        <p className='text-[18px] text-[#6D7472]'>Not just retreats, but transformative journeys<br /> that inspire growth and connection</p>
                    </div>
                    <div className='grid grid-cols-3 gap-4'>
                        {BenefitsData.map((benefit) => <BenefitCard benefit={benefit} />)}
                    </div>
                </div>
                <div className='bg-gradient-to-b from-[#DBF3E0] via-[#F8FDF9] to-[#FFFFFF] relative'>
                    <img src="/CTAImage.svg" alt="cta_image" />
                    <div className='absolute z-10 top-40 left-135 flex flex-col items-center gap-6'>
                        <h2 className='text-3xl text-white text-center leading-8 text-[32px]'><strong className='font-[arial]'>Creating a legacy of </strong><em className='font-[cormorant] text-[38px]'> Happiness, <br /> Wellness & Belongingness</em> </h2>
                        <CTAButton />
                    </div>
                </div>
            </div>

            <div className='flex flex-col gap-10 py-8'>
                <div className='text-center'>
                    <h2 className='font-medium text-[40px]'>From Our <em className='bg-gradient-to-r to-[#009F26] from-[#00C5C5] text-transparent bg-clip-text font-[cormorant]'>Guests</em>, In Their Own <em className='bg-[#009F26] text-transparent bg-clip-text font-[cormorant]'>Words</em></h2>
                    <p className='text-[#6D7472] text-[18px] '>Genuine stories from our guests, captured in<br /> their own words and experiences</p>
                </div>
                <div className='flex gap-3 px-3'>
                    {[1, 2, 3, 4, 5].map(() => <VideoCard />)}
                </div>
            </div>

            <div className='flex flex-col items-center relative pt-8'>
                <div className='text-center absolute'>
                    <h2 className='font-medium text-[40px]'>Heartfelt <em className='bg-gradient-to-r to-[#009F26] from-[#00C5C5] text-transparent bg-clip-text font-[cormorant]'>Words</em> From Our <em className='bg-[#009F26] text-transparent bg-clip-text font-[cormorant]'>Happy</em> Guests</h2>
                    <p className='text-[#6D7472] text-[18px] '>Real experiences from guests who found renewal, teams that discovered synergy,<br /> and travelers who connected with purpose.</p>
                </div>
                <img src="/Testimonial-bg.svg" alt="" className='' />
                <div className='flex flex-col absolute top-65 gap-10 items-center'>
                    <div className='flex gap-10'>
                        {[1, 2, 3, 4].map(() => <ReviewCard />)}
                    </div>
                    <div className='flex gap-14 text-white'>
                        <div className='flex flex-col mt-4 items-center'>
                            <span className='font-bold text-[40px] flex items-center'>4.9 <img src="/star.svg" alt="Star" className='mt-1'/></span>
                            <span className='text-[#FFFFFF]/80'>Average Rating</span>
                        </div>
                        <img src="/seperator.svg" alt=""/>
                        <div className='flex flex-col mb-5 items-center'>
                            <span className='font-bold text-[40px]'>95%</span>
                            <span className='text-[#FFFFFF]/80'>Would Recommend</span>
                        </div>
                        <img src="/seperator.svg" alt=""/>
                        <div className='flex flex-col mb-5 items-center'>
                            <span className='font-bold text-[40px]'>500+</span>
                            <span className='text-[#FFFFFF]/80'>5-Star Reviews</span>
                        </div>
                        <img src="/seperator.svg" alt=""/>
                        <div className='flex flex-col mt-4 items-center'>
                            <span className='font-bold text-[40px]'>2500+</span>
                            <span className='text-[#FFFFFF]/80'>Lives Transformed</span>
                        </div>
                    </div>
                    <CTAButton />
                </div>
                <img src="/curve.svg" alt="" className='absolute bottom-0' />
            </div>


            <div className='text-center flex flex-col gap-12 items-center w-full pb-4'>
                <h2 className='text-[40px] font-medium'>Frequently <em className='bg-gradient-to-r to-[#009F26] from-[#00C5C5] text-transparent bg-clip-text font-[cormorant]'>Asked Questions</em></h2>
                <div className='w-[70%] flex flex-col gap-4'>
                    {
                        FAQs.map((faq) => <QACard faq={faq} />)
                    }
                </div>
            </div>

            <div className='bg-[#DBF3E0] flex flex-col items-center pb-20'>
                <img src="/Subtract2.svg" alt="" />
                <div className='flex flex-col gap-8 items-center py-4 '>
                    <h2 className='text-[40px] font-medium'>Latest from <em className='bg-[#009F26] text-transparent bg-clip-text font-[cormorant]'>Traveon</em></h2>
                    <div className='flex gap-4 overflow-auto'>
                        {[1, 2, 3, 4].map(() => <ContentCard />)}
                    </div>
                </div>
            </div>

        </section>
    )
}
