import Navbar from './Navbar';
import HeroImg from '../assets/hero-image.png';
import Profile from '../assets/profile.png';


const Hero = () => {
  return (
    <section id='Home' className='relative min-h-screen flex items-center overflow-hidden bg-slate-900'>
      {/* Background Image */}
      <div className='absolute inset-0'>
        <img src={HeroImg} alt="background image" className='w-full h-full object-cover opacity-40'/>
      </div>

      {/* Content  */}
      <div className='container mx-auto px-6 pt-32 pb-20 relative z-10'>
        <div className='grid lg:grid-cols-2 gap-12 items-center'>
          
          {/* Left Column */}
          <div className='relative text-center md:text-left'>
            {/* Headline */}
            <div>
              <h1 className="text-5xl lg:text-6xl font-bold text-white">
                Hi, I’m Raphael Mallari
              </h1>
              <p className="mt-4 text-lg md:text-xl text-gray-300 typing">
                <a href="">
                  Designing backend logic, optimizing systems, and delivering quality software.
                </a>
              </p>

              <br />
            {/* Specialization */}
            <div className='fade-in'>
              <div className='inline-flex items-center gap-2 px-4 py-2 rounded-full glass'>
                <span className='w-2 h-2 bg-sky-800 rounded-full animate-pulse'/> Software Developer | Programmer Analyst
              </div>
            </div>

            {/* Buttons */}
              <div className="mt-6 flex justify-center md:justify-start space-x-4">
                <button className="bg-sky-800 text-white px-6 py-3 rounded-md hover:bg-sky-600 transition">
                  <a href="#Project">View My Projects</a>
                </button>
                <button className="bg-transparent border border-sky-800 text-sky-500 px-6 py-3 rounded-md hover:bg-sky-600 hover:text-white transition">
                  <a href="/resume.pdf" download="Raphael_Mallari_Resume.pdf">
                    Download Resume
                  </a>                
                </button>
              </div>
            </div>
          </div>

          {/* Right Column */}
          <div className='relative'>

            {/* Profile Image */}
            <div className='max-w-md mx-auto'>
              <img src={Profile} alt="Hero Image" className='w-full as object-cover rounded-full opacity-80' />
            </div>

          </div>

        </div>
      </div>

    </section>

  );
};


export default Hero;
