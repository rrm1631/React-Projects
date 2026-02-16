import React from "react";
import Jeron from '../assets/jeron-travel.png';
import Gigant from '../assets/gigant.png';
import Coky from '../assets/coky-poultry.png';
import Metrobank from '../assets/metrobank.png';
import { FaExternalLinkAlt } from "react-icons/fa";

const projects = [
  {
    id: 1,
    title: "Jeron Travels and Tours",
    desc: "Full-service travel agency that arranges local and international trips, booking, customized tour packages, corporate travel solutions, visa assistance, and specialized services.",
    image: Jeron,
    tech: ["Wordpress", "PHP", "Bootstrap", "HTML", "CSS", "Javascript"],
    demo: "https://jerontravel.com/",
    code: "#",
  },
  {
    id: 2,
    title: "Gigant",
    desc: "Website that offers professional IT consulting and services, with a focus on providing expert advice and services to clients.",
    image: Gigant,
    tech: ["Wordpress", "PHP", "TailwindCSS", "HTML", "CSS", "Javascript"],
    demo: "https://gigant.com.ph/",
    code: "#",
  },
  {
    id: 3,
    title: "Coky Poultry Supply",
    desc: "An inventory management system focuses on the inventory of the chicken feeds, pet foods, and items in general.",
    image: Coky,
    tech: ["PHP", "HTML", "CSS", "Javascript", "JQuery", "Bootstrap"],
    demo: null,
    code: "#",
  },
   {
    id: 4,
    title: "Metrobank Customer and Account Systems",
    desc: "Customer and account system used by bank tellers that deals with customer and account related services.",
    image: Metrobank,
    tech: ["Java", "Springboot", "Swagger", "Rest API", "Spring JPA", "Trello", "Websphere", "Postman", "React", "Typescript", "Javascript", "Oracle SQL"],
    demo: null,
    code: "#",
  },
];

const Project = () => {
  return (
    <section id="Project" className="py-20 px-8 text-white">
      <h2 className="text-3xl md:text-4xl font-bold text-center mb-16">
        My <span className="text-blue-400">Projects</span>
      </h2>
      <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
        {projects.map((project) => (
          <div
            key={project.id}
            className="bg-gray-800 rounded-xl overflow-hidden shadow-lg hover:scale-105 transform transition-all duration-300"
          >
            <img
              src={project.image}
              alt={project.title}
              className="w-full h-48 object-cover"
            />
            <div className="p-6">
              <h3 className="text-xl font-semibold mb-2">{project.title}</h3>
              <p className="text-gray-300 mb-4">{project.desc}</p>
              <div className="flex flex-wrap gap-2 mb-4">
                {project.tech.map((tech, index) => (
                  <span
                    key={index}
                    className="bg-gray-700 text-gray-200 px-3 py-1 rounded-full text-sm"
                  >
                    {tech}
                  </span>
                ))}
              </div>
              <div className="flex gap-4">
                {
                  project.demo && 
                  <a
                    href={project.demo}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-blue-400 hover:underline text-sm flex items-center gap-1"
                  >
                    <FaExternalLinkAlt className="text-blue-500"/> Live
                  </a>
                }
                
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};

export default Project;