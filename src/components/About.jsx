import Profile from '../assets/cartoon-profile2.png';

const listAboutMe = [
    {
        num: "1", title: "Who I Am",
        desc: "Software developer working across backend and frontend technologies."
    },
    {
        num: "2", title: "What I Do",
        desc: "Build efficients APIs and improve systems for better performance."
    },
    {
        num: "3", title: "How I Work",
        desc: "Clean code, practical solutions, and clear communication."
    },
    {
        num: "4", title: "My Goal",
        desc: "Create meaningful software that solves real problems."
    }
];

const About = () =>{

    return (
        <section id="About" className="relative py-32 overflow-hidden">
            <div className="container relative mx-auto px-6 z-10">
                <div className="grid lg:grid-cols-2 gap-16 justify-center">
                    {/* Left Column */}
                    <div>

                            <h2 className="text-3xl md:text-4xl font-bold mb-4">
                            About <span className="text-sky-600">Me</span>
                            </h2>

                            <p className="text-white mb-12 max-w-md">
                            I create and build web or software applications that are efficient, scalable, and easy to maintain.
                            </p>

                            <div className="grid grid-cols-2 gap-x-8 gap-y-10">
                                {listAboutMe.map((about, index) =>{
                                    return (
                                        <div key={index} className='glass p-4 h-40 flex flex-col'>
                                            <h3 className="text-3xl font-bold text-sky-600 mb-2">
                                                {about.num}.
                                            </h3>
                                            <h4 className="font-semibold text-sky-300 mb-1">{about.title}</h4>
                                            <p className="text-sm text-gray-400">{about.desc}</p>
                                        </div>
                                    );
                                })}
                             </div>

                            

                    </div>
                    
                    {/* Right Column */}
                    {/* <div className="grid grid-cols-2 gap-4">
                        <img className="rounded-lg object-cover w-full row-span-1" src={Profile} alt="" />
                        <img className="rounded-lg object-cover w-full row-span-2" src={Profile} alt="" />
                        <img className="rounded-lg object-cover w-full row-span-2" src={Profile} alt="" />
                        <img className="rounded-lg object-cover w-full row-span-1" src={Profile} alt="" />
                    </div> */}

                    <div className='max-w-md mx-auto relative'>
                        <img src={Profile} alt="Hero Image" className='w-full rounded-full object-cover' />
                    </div>


                    {/* <div className="relative aspect-square items-center">
                        <div className="absolute inset-0 rounded-full border-3 border-sky-600 border-t-transparent border-b-transparent animate-spin-slow"></div>
                        <div className="absolute inset-5 rounded-full overflow-hidden">
                            <img src={Profile} alt="Hero Image" className='w-full rounded-full object-cover' />
                        </div>
                    </div> */}
                      
                </div>
            </div>
        </section>
    );
}

export default About;