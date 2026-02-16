import { 
  FaHtml5, FaCss3Alt, FaJsSquare, FaReact, FaGitAlt, FaGithub, FaGitlab,
  FaWordpress, FaBootstrap, FaPhp, FaJava, FaPython, FaDatabase
} from "react-icons/fa";

import {
  SiSpringboot, SiRedux, SiMysql, SiOracle, SiTypescript, SiPostman, SiTrello, SiTailwindcss  
} from "react-icons/si";

    const tools = [
        { name: "HTML5", icon: FaHtml5, color: "text-orange-500" },
        { name: "CSS3", icon: FaCss3Alt, color: "text-blue-500" },
        { name: "JavaScript", icon: FaJsSquare, color: "text-yellow-400" },
        { name: "TypeScript", icon: SiTypescript, color: "text-blue-400" },
        { name: "React", icon: FaReact, color: "text-blue-400" },
        { name: "Redux", icon: SiRedux, color: "text-purple-500" },
        { name: "PHP", icon: FaPhp, color: "text-indigo-400" },
        { name: "Java", icon: FaJava, color: "text-red-500" },
        // { name: "Python", icon: FaPython, color: "text-yellow-400" },
        // { name: "C#", icon: FaJava, color: "text-green-500" }, 
        { name: "Spring Boot", icon: SiSpringboot, color: "text-green-500" },
        { name: "Git", icon: FaGitAlt, color: "text-orange-600" },
        { name: "GitHub", icon: FaGithub, color: "text-gray-300" },
        { name: "GitLab", icon: FaGitlab, color: "text-orange-500" },
        { name: "WordPress", icon: FaWordpress, color: "text-blue-400" },
        { name: "Bootstrap", icon: FaBootstrap, color: "text-purple-400" },
        { name: "Tailwid", icon: SiTailwindcss, color: "text-blue-400" },
        { name: "REST API", icon: FaDatabase, color: "text-gray-300" },
        { name: "MySQL", icon: SiMysql, color: "text-blue-300" },
        { name: "Oracle SQL", icon: SiOracle, color: "text-red-500" },
        { name: "Postman", icon: SiPostman, color: "text-orange-500" },
        { name: "Trello", icon: SiTrello, color: "text-blue-500" }
    ];


const Skills = () => {
    return (     
    <section id="Skills" class="py-20 bg-slate-900">
        <div className="container relative mx-auto px-6 z-10">
            <div class="text-center mb-16">
                <h2 class="text-3xl md:text-4xl font-bold mb-4">My <span className="text-sky-600"> Skills </span></h2>
            </div>
            
            <div className="">
                 <p class="text-white text-center mb-12 max-w-3xl mx-auto">
                    I enjoy building backend services, optimizing systems, and working with tools that make development faster and more efficient. 
                    My goal is to create software that is stable, scalable, and maintainable.
                </p>
            </div>
            
            {/* Tools & Technologies */}
            <div class="mt-16">
                <h3 class="text-2xl font-bold mb-8 text-center">Tools & <span class="text-sky-600">Technologies</span></h3>
                
                <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-6">
                    {
                        tools.map(({ name, icon: Icon, color }, index) => (
                            <div key={index} className="flex flex-col items-center p-6 bg-slate-800 rounded-lg 
                            transform transition-all duration-300 ease-in-out
                            hover:-translate-y-2 hover:scale-105 hover:shadow-2xl
                            hover:bg-slate-700">
                                <Icon className={`text-4xl mb-2 ${color}`} />
                                <span>{name}</span>
                            </div>
                        ))
                    }
                </div>

            </div>
        </div>
    </section> );
}
 
export default Skills;