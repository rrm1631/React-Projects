import { FaMapMarkerAlt, FaEnvelope, FaPhone, FaGithub, FaLinkedin, FaTwitter, FaDribbble } from "react-icons/fa";

const Contact = () => {
  return (
    <section id="Contact" className="bg-gray-900 text-gray-100 py-20">
        <div className="container relative mx-auto px-6 z-10">
            
            <div className="mb-12 md:mb-24">
                <h2 className="text-3xl text-center md:text-4xl font-bold mb-4">
                    Contact <span className="text-sky-600">Me</span>
                </h2>
            </div>

            <div className="grid lg:grid-cols-2 gap-16 justify-center">
                {/* Left Column */}
                <div className="space-y-4">
                    <h2 className="text-3xl font-bold">
                        Contact <span className="text-blue-500">Information</span>
                    </h2>
                    <p>
                        Feel free to reach out to me for any questions or opportunities. I'm always open 
                        to discussing new projects, creative ideas or opportunities to be part of your vision.
                    </p>

                    <div className="space-y-4 mt-6">
                        <div className="flex items-center gap-4">
                            <FaMapMarkerAlt className="text-blue-500 text-xl"/>
                            <div>
                                <p className="font-semibold">Location</p>
                                <p>--- --- ---</p>
                            </div>
                        </div>

                        <div className="flex items-center gap-4">
                            <FaEnvelope className="text-blue-500 text-xl"/>
                            <div>
                                <p className="font-semibold">Email</p>
                                <p>--- --- ---</p>
                            </div>
                        </div>

                        <div className="flex items-center gap-4">
                            <FaPhone className="text-blue-500 text-xl"/>
                            <div>
                                <p className="font-semibold">Phone</p>
                                <p>--- --- ---</p>
                            </div>
                        </div>

                        <div className="mt-6">
                            <p className="font-semibold mb-2">Follow Me</p>
                            <div className="flex gap-4 text-2xl">
                            {/* <a href="#"><FaGithub className="hover:text-blue-500 transition" /></a> */}
                            <a href="https://www.linkedin.com/in/rrm1631/" target="_blank"><FaLinkedin className="hover:text-blue-500 transition" /></a>
                            {/* <a href="#"><FaTwitter className="hover:text-blue-500 transition" /></a> */}
                            {/* <a href="#"><FaDribbble className="hover:text-blue-500 transition" /></a> */}
                            </div>
                        </div>
                    </div>
                </div>

                {/* Right Column */}
                <div>
                    <form className="space-y-4">
                        <div className="flex gap-4">
                            <input 
                                type="text" 
                                placeholder="Your Name" 
                                className="w-1/2 p-3 rounded bg-gray-800 border border-gray-700 focus:outline-none focus:border-blue-500" 
                            />
                            <input 
                                type="email" 
                                placeholder="Your Email" 
                                className="w-1/2 p-3 rounded bg-gray-800 border border-gray-700 focus:outline-none focus:border-blue-500" 
                            />
                        </div>

                        <input 
                            type="text" 
                            placeholder="Subject" 
                            className="w-full p-3 rounded bg-gray-800 border border-gray-700 focus:outline-none focus:border-blue-500" 
                        />

                        <textarea 
                            rows="5" 
                            placeholder="Message" 
                            className="w-full p-3 rounded bg-gray-800 border border-gray-700 focus:outline-none focus:border-blue-500">
                        </textarea>

                        <button 
                            type="submit" 
                            className="w-full py-3 bg-sky-600 rounded text-white font-semibold flex justify-center items-center gap-2 hover:opacity-90 transition">
                            Send Message
                        </button>
                    </form>
                </div>
            </div>
        </div>
    </section>
  );
};

export default Contact;
