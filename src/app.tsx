import { motion } from "framer-motion";
import { Code, Phone, Mail, MapPin, Linkedin, MessageCircle, ArrowDown } from "lucide-react";

const App = () => {
  const personalInfo = {
    name: "Yusuf YALÇINKAYA",
    title: "Mechanical Design Engineer",
    location: "Ankara, Türkiye",
    email: "yusufyky@msn.com",
    phone: "+90 507 356 88 62",
    linkedin: "www.linkedin.com/in/yusuf-yalcinkaya-03199778",
    photo: "https://placehold.co/400x400/3b82f6/ffffff?text=Yusuf+YALÇINKAYA"
  };

  const summary = "With over 10 years of experience as a results-driven and versatile Mechanical Design Engineer, I specialize in industrial applications including conveyor systems, custom machinery (press, packaging, roll-forming), and steel construction projects. I manage the entire project lifecycle from concept to detailed manufacturing drawings, BOM preparation, and assembly/commissioning processes using Autodesk Inventor and SolidWorks. Certified by MMO as an Elevator Engineer, I also bring expertise in maintenance, modernization, and supervision. I bridge the gap between design and field implementation, delivering engineering solutions focused on manufacturability and sustainability.";

  const experience = [
    {
      company: "Ingenyum Engineering",
      position: "Mechanical Design Engineer",
      period: "Feb 2024 - Dec 2025",
      location: "Ankara, Türkiye",
      responsibilities: [
        "Designed custom conveyor systems and special machines based on customer and field requirements",
        "Developed detailed 3D CAD models and assemblies using Autodesk Inventor",
        "Created comprehensive manufacturing drawings including part details, assembly views, BOMs, and exploded diagrams",
        "Collaborated actively with electrical and automation teams to ensure mechanical-electrical integration"
      ]
    },
    {
      company: "Rolline Engineering",
      position: "Mechanical Design Engineer",
      period: "Jun 2022 - Feb 2024",
      location: "Ankara, Türkiye",
      responsibilities: [
        "Designed custom press units, packaging systems, and roll-forming machines",
        "Prepared detailed manufacturing drawings and technical documentation using CAD tools",
        "Coordinated with workshop personnel and suppliers to ensure production; managed assembly and on-site installation processes"
      ]
    },
    {
      company: "Cemsan Machinery",
      position: "Mechanical Design Engineer",
      period: "Aug 2021 - Jun 2022",
      location: "Ankara, Türkiye",
      responsibilities: [
        "Designed conveyor systems and various special machines",
        "Developed steel structure projects including static elements and created manufacturing drawings",
        "Optimized all designs for manufacturability, structural integrity, and ease of assembly"
      ]
    },
    {
      company: "Valter Elevator & Cable Car Industry Inc.",
      position: "Modernization & Maintenance Supervisor",
      period: "Jan 2018 - Aug 2021",
      location: "Ankara, Türkiye",
      responsibilities: [
        "Supervised periodic and emergency elevator maintenance operations, leading technician teams",
        "Managed elevator modernization projects (dismantling, planning, installation, and testing)"
      ]
    }
  ];

  const skills = [
    { category: "Design Software", items: ["Autocad", "Autodesk Inventor", "Autodesk Vault", "Naviswork", "Solidworks"] },
    { category: "Technical Skills", items: ["Conveyor Systems", "Custom Machinery Design", "Steel Construction", "BOM Preparation", "Project Lifecycle Management"] },
    { category: "Certifications", items: ["Elevator Engineer Certificate (MMO - 2020)", "Elevator Preliminary Project Preparation Certificate (MMO - 2020)"] },
    { category: "Languages", items: ["Turkish (Native)", "English (Limited Working)"] }
  ];

  const projects = [
    {
      title: "Custom Conveyor System",
      description: "Designed and implemented a custom conveyor system for food processing industry with optimized throughput and minimal maintenance requirements.",
      technologies: ["Autodesk Inventor", "SolidWorks", "Steel Construction"],
      image: "https://placehold.co/400x300/60a5fa/ffffff?text=Conveyor+System"
    },
    {
      title: "Packaging Machine Design",
      description: "Developed a high-speed packaging machine for pharmaceutical products with integrated quality control sensors and automated material handling.",
      technologies: ["Autodesk Inventor", "Mechanical-Electrical Integration", "BOM Optimization"],
      image: "https://placehold.co/400x300/3b82f6/ffffff?text=Packaging+Machine"
    },
    {
      title: "Roll-Forming Machine",
      description: "Created a precision roll-forming machine for automotive components with adjustable parameters for different product specifications.",
      technologies: ["SolidWorks", "Manufacturing Optimization", "Assembly Documentation"],
      image: "https://placehold.co/400x300/2563eb/ffffff?text=Roll-Forming+Machine"
    },
    {
      title: "Elevator Modernization",
      description: "Led the modernization project for 15 elevators in a commercial complex, improving safety features and energy efficiency while minimizing downtime.",
      technologies: ["Elevator Systems", "Project Management", "On-site Installation"],
      image: "https://placehold.co/400x300/1d4ed8/ffffff?text=Elevator+Modernization"
    }
  ];

  const education = [
    {
      degree: "Bachelor of Science in Mechanical Engineering",
      institution: "Ömer Halisdemir University",
      period: "2009 - 2014",
      gpa: "2.91/4.00"
    },
    {
      degree: "Science High School",
      institution: "Yavuz Sultan Selim Anadolu Lisesi",
      period: "2005 - 2009",
      gpa: "75.41/100"
    }
  ];



  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-50 text-gray-800">
      {/* Header */}
      <header className="bg-white shadow-lg sticky top-0 z-50">
        <div className="container mx-auto px-6 py-4">
          <div className="flex flex-col md:flex-row justify-between items-center">
            <div className="flex items-center space-x-4 mb-4 md:mb-0">
              <img
                src={personalInfo.photo}
                alt={personalInfo.name}
                className="w-12 h-12 rounded-full border-2 border-blue-200"
              />
              <div>
                <h1 className="text-xl font-bold text-blue-800">{personalInfo.name}</h1>
                <p className="text-sm text-gray-600">{personalInfo.title}</p>
              </div>
            </div>
            <nav className="flex space-x-6">
              <a href="#home" className="text-blue-600 hover:text-blue-800 font-medium">Home</a>
              <a href="#experience" className="text-gray-600 hover:text-blue-800">Experience</a>
              <a href="#projects" className="text-gray-600 hover:text-blue-800">Projects</a>
              <a href="#skills" className="text-gray-600 hover:text-blue-800">Skills</a>
              <a href="#education" className="text-gray-600 hover:text-blue-800">Education</a>
              <a href="#contact" className="text-gray-600 hover:text-blue-800">Contact</a>
            </nav>
          </div>
        </div>
      </header>

      {/* Hero Section */}
      <section id="home" className="py-20 px-6 bg-gradient-to-r from-blue-600 to-indigo-600 text-white">
        <div className="container mx-auto flex flex-col md:flex-row items-center">
          <div className="md:w-1/2 mb-10 md:mb-0">
            <motion.div
              initial={{ opacity: 0, x: -100 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8 }}
            >
              <h2 className="text-4xl md:text-5xl font-bold mb-4">Hello, I'm {personalInfo.name}</h2>
              <p className="text-xl mb-6">{personalInfo.title} based in {personalInfo.location}</p>
              <p className="mb-8">{summary.substring(0, 200)}...</p>
              <div className="flex space-x-4">
                <a
                  href={`mailto:${personalInfo.email}`}
                  className="bg-white text-blue-600 px-6 py-3 rounded-lg font-semibold hover:bg-blue-50 transition-colors"
                >
                  Contact Me
                </a>
                <a
                  href={personalInfo.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="border-2 border-white text-white px-6 py-3 rounded-lg font-semibold hover:bg-white hover:text-blue-600 transition-colors"
                >
                  LinkedIn Profile
                </a>
              </div>
            </motion.div>
          </div>
          <div className="md:w-1/2 flex justify-center">
            <motion.div
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.8, delay: 0.2 }}
              className="relative"
            >
              <div className="w-80 h-80 rounded-full overflow-hidden border-4 border-white shadow-2xl">
                <img
                  src={personalInfo.photo}
                  alt={personalInfo.name}
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="absolute -bottom-4 -right-4 bg-blue-500 text-white p-3 rounded-full shadow-lg">
                <Phone size={20} />
              </div>
            </motion.div>
          </div>
        </div>
        <div className="flex justify-center mt-10">
          <motion.button
            initial={{ y: 20, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ delay: 1, duration: 0.5 }}
            className="animate-bounce text-white"
          >
            <ArrowDown size={32} />
          </motion.button>
        </div>
      </section>

      {/* Experience Section */}
      <section id="experience" className="py-20 px-6">
        <div className="container mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="text-center mb-16"
          >
            <h2 className="text-3xl font-bold text-blue-800 mb-4">Professional Experience</h2>
            <p className="text-gray-600 max-w-2xl mx-auto">Over 10 years of diverse experience across multiple industries, managing projects from concept to completion.</p>
          </motion.div>

          <div className="space-y-8">
            {experience.map((job, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, x: index % 2 === 0 ? -300 : 300 }}
                whileInView={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                className="bg-white rounded-xl shadow-lg p-6 hover:shadow-xl transition-shadow"
              >
                <div className="flex flex-col md:flex-row md:items-center justify-between mb-4">
                  <div>
                    <h3 className="text-xl font-bold text-blue-800">{job.position}</h3>
                    <p className="text-lg font-semibold text-gray-700">{job.company}</p>
                  </div>
                  <div className="mt-2 md:mt-0 text-sm text-gray-500">
                    <span>{job.period}</span> • <span>{job.location}</span>
                  </div>
                </div>
                <ul className="space-y-2">
                  {job.responsibilities.map((responsibility, idx) => (
                    <li key={idx} className="flex items-start">
                      <div className="w-2 h-2 bg-blue-500 rounded-full mt-2 mr-3 flex-shrink-0"></div>
                      <span>{responsibility}</span>
                    </li>
                  ))}
                </ul>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Projects Section */}
      <section id="projects" className="py-20 px-6 bg-blue-50">
        <div className="container mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="text-center mb-16"
          >
            <h2 className="text-3xl font-bold text-blue-800 mb-4">Featured Projects</h2>
            <p className="text-gray-600 max-w-2xl mx-auto">Selected projects showcasing my design expertise and problem-solving capabilities.</p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {projects.map((project, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                className="bg-white rounded-xl shadow-lg overflow-hidden hover:shadow-xl transition-shadow"
              >
                <div className="h-48 overflow-hidden">
                  <img
                    src={project.image}
                    alt={project.title}
                    className="w-full h-full object-cover transition-transform hover:scale-105"
                  />
                </div>
                <div className="p-6">
                  <h3 className="text-xl font-bold text-blue-800 mb-2">{project.title}</h3>
                  <p className="text-gray-600 mb-4">{project.description}</p>
                  <div className="flex flex-wrap gap-2">
                    {project.technologies.map((tech, idx) => (
                      <span key={idx} className="bg-blue-100 text-blue-800 px-2 py-1 rounded-full text-xs">
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Skills Section */}
      <section id="skills" className="py-20 px-6">
        <div className="container mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="text-center mb-16"
          >
            <h2 className="text-3xl font-bold text-blue-800 mb-4">Skills & Expertise</h2>
            <p className="text-gray-600 max-w-2xl mx-auto">A comprehensive range of technical skills and certifications that enable me to deliver exceptional engineering solutions.</p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {skills.map((skillCategory, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                className="bg-white rounded-xl shadow-lg p-6"
              >
                <h3 className="text-lg font-bold text-blue-800 mb-4 flex items-center">
                  <Code size={20} className="mr-2" />
                  {skillCategory.category}
                </h3>
                <ul className="space-y-2">
                  {skillCategory.items.map((item, idx) => (
                    <li key={idx} className="flex items-center">
                      <div className="w-2 h-2 bg-blue-500 rounded-full mr-3"></div>
                      <span className="text-gray-700">{item}</span>
                    </li>
                  ))}
                </ul>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Education Section */}
      <section id="education" className="py-20 px-6 bg-blue-50">
        <div className="container mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="text-center mb-16"
          >
            <h2 className="text-3xl font-bold text-blue-800 mb-4">Education</h2>
            <p className="text-gray-600 max-w-2xl mx-auto">Academic background that forms the foundation of my engineering expertise.</p>
          </motion.div>

          <div className="max-w-4xl mx-auto space-y-8">
            {education.map((edu, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, x: index % 2 === 0 ? -300 : 300 }}
                whileInView={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                className="bg-white rounded-xl shadow-lg p-6"
              >
                <div className="flex flex-col md:flex-row md:items-center justify-between mb-4">
                  <div>
                    <h3 className="text-xl font-bold text-blue-800">{edu.degree}</h3>
                    <p className="text-lg font-semibold text-gray-700">{edu.institution}</p>
                  </div>
                  <div className="mt-2 md:mt-0 text-sm text-gray-500">
                    <span>{edu.period}</span> • <span>GPA: {edu.gpa}</span>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="py-20 px-6">
        <div className="container mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="text-center mb-16"
          >
            <h2 className="text-3xl font-bold text-blue-800 mb-4">Get In Touch</h2>
            <p className="text-gray-600 max-w-2xl mx-auto">I'm always open to discussing new projects, creative ideas, or opportunities to be part of your vision.</p>
          </motion.div>

          <div className="max-w-4xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-12">
            <div>
              <h3 className="text-xl font-bold text-blue-800 mb-6">Contact Information</h3>
              <div className="space-y-4">
                <div className="flex items-center">
                  <Mail size={20} className="text-blue-600 mr-3" />
                  <span>{personalInfo.email}</span>
                </div>
                <div className="flex items-center">
                  <Phone size={20} className="text-blue-600 mr-3" />
                  <span>{personalInfo.phone}</span>
                </div>
                <div className="flex items-center">
                  <MapPin size={20} className="text-blue-600 mr-3" />
                  <span>{personalInfo.location}</span>
                </div>
                <div className="flex items-center">
                  <Linkedin size={20} className="text-blue-600 mr-3" />
                  <a href={personalInfo.linkedin} target="_blank" rel="noopener noreferrer" className="hover:text-blue-800">
                    LinkedIn Profile
                  </a>
                </div>
              </div>

              <div className="mt-8">
                <h4 className="font-semibold text-blue-800 mb-3">Preferred Contact Methods:</h4>
                <div className="flex space-x-4">
                  <div className="bg-green-100 text-green-800 px-4 py-2 rounded-lg flex items-center">
                    <MessageCircle size={16} className="mr-2" />
                    WhatsApp (Fast)
                  </div>
                  <div className="bg-blue-100 text-blue-800 px-4 py-2 rounded-lg flex items-center">
                    <Linkedin size={16} className="mr-2" />
                    LinkedIn (Normal)
                  </div>
                </div>
              </div>
            </div>

            <div className="bg-white rounded-xl shadow-lg p-6">
              <h3 className="text-xl font-bold text-blue-800 mb-6">Send Me a Message</h3>
              <form className="space-y-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Name</label>
                  <input
                    type="text"
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    placeholder="Your name"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Email</label>
                  <input
                    type="email"
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    placeholder="your.email@example.com"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Subject</label>
                  <input
                    type="text"
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    placeholder="What's this about?"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Message</label>
                  <textarea
                    rows={5}
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    placeholder="Tell me about your project or opportunity..."
                  ></textarea>
                </div>
                <button
                  type="submit"
                  className="w-full bg-blue-600 text-white py-3 rounded-lg font-semibold hover:bg-blue-700 transition-colors"
                >
                  Send Message
                </button>
              </form>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-gray-800 text-white py-10 px-6">
        <div className="container mx-auto">
          <div className="flex flex-col md:flex-row justify-between items-center">
            <div className="mb-4 md:mb-0">
              <p className="text-sm">© 2026 Yusuf YALÇINKAYA. All rights reserved.</p>
              <p className="text-xs text-gray-400 mt-1">Mechanical Design Engineer | Ankara, Türkiye</p>
            </div>
            <div className="flex space-x-6">
              <a href={`mailto:${personalInfo.email}`} className="hover:text-blue-400 transition-colors">
                <Mail size={20} />
              </a>
              <a href={personalInfo.linkedin} target="_blank" rel="noopener noreferrer" className="hover:text-blue-400 transition-colors">
                <Linkedin size={20} />
              </a>
              <a href={`tel:${personalInfo.phone}`} className="hover:text-blue-400 transition-colors">
                <Phone size={20} />
              </a>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default App;
