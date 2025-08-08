'use client';

import { motion, LazyMotion, domAnimation } from 'framer-motion';
import { 
  Github, 
  Linkedin, 
  Mail, 
  ExternalLink, 
  Download,
  Code,
  Database,
  Globe,
  Smartphone,
  Cloud,
  Zap,
  ArrowRight,
  Sparkles,
  Star
} from 'lucide-react';
import Navigation from '@/components/Navigation';

export default function Home() {
  const skills = [
    { name: 'React', icon: Code, description: 'Frontend Development' },
    { name: 'Next.js', icon: Globe, description: 'Full Stack Framework' },
    { name: 'TypeScript', icon: Code, description: 'Type Safety' },
    { name: 'Node.js', icon: Database, description: 'Backend Development' },
    { name: 'PostgreSQL', icon: Database, description: 'Database' },
    { name: 'MongoDB', icon: Database, description: 'NoSQL Database' },
    { name: 'AWS', icon: Cloud, description: 'Cloud Infrastructure' },
    { name: 'Docker', icon: Cloud, description: 'Containerization' },
    { name: 'GraphQL', icon: Zap, description: 'API Development' },
    { name: 'React Native', icon: Smartphone, description: 'Mobile Development' },
    { name: 'Tailwind CSS', icon: Code, description: 'Styling Framework' },
    { name: 'Python', icon: Code, description: 'Backend & Automation' },
  ];

  const projects = [
    {
      title: 'E-Commerce Platform',
      description: 'Full-stack e-commerce solution with real-time inventory, payment processing, and admin dashboard.',
      image: '/api/placeholder/400/250',
      tech: ['Next.js', 'TypeScript', 'Stripe', 'PostgreSQL', 'Tailwind'],
      liveUrl: '#',
      githubUrl: '#',
      featured: true
    },
    {
      title: 'Task Management App',
      description: 'Collaborative task management platform with real-time updates, drag-and-drop interface, and team features.',
      image: '/api/placeholder/400/250',
      tech: ['React', 'Node.js', 'Socket.io', 'MongoDB', 'Express'],
      liveUrl: '#',
      githubUrl: '#',
      featured: true
    },
    {
      title: 'AI Chat Application',
      description: 'Real-time chat application with AI-powered responses, sentiment analysis, and message encryption.',
      image: '/api/placeholder/400/250',
      tech: ['React', 'OpenAI API', 'WebSocket', 'Node.js', 'Redis'],
      liveUrl: '#',
      githubUrl: '#',
      featured: true
    },
    {
      title: 'Weather Dashboard',
      description: 'Interactive weather dashboard with location-based forecasts, historical data, and beautiful visualizations.',
      image: '/api/placeholder/400/250',
      tech: ['Next.js', 'Chart.js', 'OpenWeather API', 'TypeScript', 'Tailwind'],
      liveUrl: '#',
      githubUrl: '#',
      featured: false
    },
    {
      title: 'Portfolio Website',
      description: 'Modern, responsive portfolio website with smooth animations and SEO optimization.',
      image: '/api/placeholder/400/250',
      tech: ['Next.js', 'Framer Motion', 'Tailwind CSS', 'TypeScript'],
      liveUrl: '#',
      githubUrl: '#',
      featured: false
    },
    {
      title: 'Fitness Tracker',
      description: 'Mobile-first fitness tracking app with workout plans, progress analytics, and social features.',
      image: '/api/placeholder/400/250',
      tech: ['React Native', 'Firebase', 'Redux', 'Expo', 'TypeScript'],
      liveUrl: '#',
      githubUrl: '#',
      featured: false
    }
  ];

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1
      }
    }
  };

  const itemVariants = {
    hidden: { y: 20, opacity: 0 },
    visible: {
      y: 0,
      opacity: 1,
      transition: {
        duration: 0.5
      }
    }
  };

  return (
    <LazyMotion features={domAnimation}>
      <main className="min-h-screen bg-white dark:bg-[#0F1117] transition-colors duration-300">
        <Navigation />
        
        {/* Hero Section */}
        <section id="home" className="section hero-gradient relative overflow-hidden">
          <div className="container">
            <div className="flex flex-col items-center text-center max-w-4xl mx-auto">
              {/* Floating sparkles */}
              <motion.div
                className="absolute top-20 left-10 opacity-30"
                animate={{ rotate: 360 }}
                transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
              >
                <Sparkles className="w-6 h-6 text-[#6366F1]" />
              </motion.div>
              
              <motion.div
                className="absolute top-32 right-10 opacity-20"
                animate={{ rotate: -360 }}
                transition={{ duration: 25, repeat: Infinity, ease: "linear" }}
              >
                <Star className="w-4 h-4 text-[#14B8A6]" />
              </motion.div>

              {/* Avatar */}
              <motion.div
                className="mb-8"
                initial={{ opacity: 0, scale: 0.5 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.6, delay: 0.2 }}
              >
                <div className="w-24 h-24 sm:w-32 sm:h-32 rounded-full bg-gradient-to-br from-[#6366F1] to-[#14B8A6] flex items-center justify-center shadow-2xl animate-float">
                  <span className="text-2xl sm:text-4xl font-bold text-white">UP</span>
                </div>
              </motion.div>

              {/* Main heading */}
              <motion.h1 
                className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-bold mb-6 gradient-text"
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: 0.4 }}
              >
                Umer Patel
              </motion.h1>
              
              {/* Role */}
              <motion.h2 
                className="text-xl sm:text-2xl md:text-3xl font-semibold mb-6 text-gray-700 dark:text-gray-300"
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: 0.6 }}
              >
                Full Stack Developer
              </motion.h2>
              
              {/* Tagline */}
              <motion.p 
                className="text-lg sm:text-xl md:text-2xl text-gray-600 dark:text-gray-400 mb-8 max-w-2xl leading-relaxed"
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: 0.8 }}
              >
                Crafting exceptional digital experiences with modern technologies. 
                Passionate about clean code, user-centric design, and scalable solutions.
              </motion.p>
              
              {/* CTA Buttons */}
              <motion.div 
                className="flex flex-col sm:flex-row gap-4"
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: 1.0 }}
              >
                <a 
                  href="#projects" 
                  aria-label="View projects"
                  className="btn-gradient group flex items-center justify-center space-x-2"
                >
                  <span>View Projects</span>
                  <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform duration-300" />
                </a>
                <a 
                  href="#contact" 
                  aria-label="Contact me"
                  className="btn-secondary"
                >
                  Contact Me
                </a>
              </motion.div>
            </div>
          </div>
        </section>

        {/* About Section */}
        <section id="about" className="section">
          <div className="container">
            <motion.div 
              className="text-center mb-16"
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8 }}
              viewport={{ once: true }}
            >
              <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold mb-6 gradient-text">About Me</h2>
              <div className="w-24 h-1 bg-gradient-to-r from-[#6366F1] to-[#14B8A6] mx-auto rounded-full"></div>
            </motion.div>
            
            <div className="grid lg:grid-cols-2 gap-12 items-center">
              <motion.div 
                className="space-y-6"
                initial={{ opacity: 0, x: -30 }}
                whileInView={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.8, delay: 0.2 }}
                viewport={{ once: true }}
              >
                <p className="text-lg text-gray-700 dark:text-gray-300 leading-relaxed">
                  I&apos;m a passionate full-stack developer with a deep love for creating innovative digital solutions. 
                  My journey in tech began with curiosity and has evolved into a mission to build applications that 
                  make a real impact on people&apos;s lives.
                </p>
                <p className="text-lg text-gray-700 dark:text-gray-300 leading-relaxed">
                  With expertise in modern web technologies, I specialize in building scalable, performant applications 
                  that deliver exceptional user experiences. From concept to deployment, I enjoy every step of the 
                  development process.
                </p>
                <p className="text-lg text-gray-700 dark:text-gray-300 leading-relaxed">
                  When I&apos;m not coding, you&apos;ll find me exploring new technologies, contributing to open-source projects, 
                  or sharing knowledge with the developer community. I believe in continuous learning and staying 
                  ahead of industry trends.
                </p>
              </motion.div>
              
              <motion.div 
                className="glass-card p-8"
                initial={{ opacity: 0, x: 30 }}
                whileInView={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.8, delay: 0.4 }}
                viewport={{ once: true }}
              >
                <h3 className="text-2xl font-bold mb-6 text-gray-800 dark:text-gray-200">Core Skills</h3>
                <div className="flex flex-wrap gap-3">
                  <span className="skill-badge">React</span>
                  <span className="skill-badge">Next.js</span>
                  <span className="skill-badge">TypeScript</span>
                  <span className="skill-badge">Node.js</span>
                  <span className="skill-badge">PostgreSQL</span>
                  <span className="skill-badge">MongoDB</span>
                  <span className="skill-badge">AWS</span>
                  <span className="skill-badge">Docker</span>
                  <span className="skill-badge">GraphQL</span>
                  <span className="skill-badge">Tailwind CSS</span>
                </div>
              </motion.div>
            </div>
          </div>
        </section>

        {/* Projects Section */}
        <section id="projects" className="section bg-gray-50 dark:bg-gray-900/50">
          <div className="container">
            <motion.div 
              className="text-center mb-16"
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8 }}
              viewport={{ once: true }}
            >
              <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold mb-6 gradient-text">Featured Projects</h2>
              <div className="w-24 h-1 bg-gradient-to-r from-[#6366F1] to-[#14B8A6] mx-auto rounded-full"></div>
            </motion.div>
            
            <motion.div 
              className="grid-projects"
              variants={containerVariants}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
            >
              {projects.map((project) => (
                <motion.div
                  key={project.title}
                  variants={itemVariants}
                  className={`project-card ${project.featured ? 'lg:col-span-2' : ''}`}
                >
                  <div className="h-48 bg-gradient-to-br from-[#6366F1] to-[#14B8A6] flex items-center justify-center relative overflow-hidden">
                    <div className="absolute inset-0 bg-black/20"></div>
                    <div className="text-white text-2xl font-bold opacity-20 relative z-10">Project</div>
                  </div>
                  
                  <div className="p-6">
                    <h3 className="text-xl font-bold mb-3 text-gray-800 dark:text-gray-200">{project.title}</h3>
                    <p className="text-gray-600 dark:text-gray-400 mb-4 leading-relaxed">{project.description}</p>
                    
                    <div className="flex flex-wrap gap-2 mb-6">
                      {project.tech.map((tech) => (
                        <span 
                          key={tech}
                          className="px-3 py-1 bg-gray-100 dark:bg-gray-800 text-gray-700 dark:text-gray-300 text-sm rounded-full"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>
                    
                    <div className="flex gap-3">
                      <a 
                        href={project.liveUrl}
                        aria-label={`View live demo of ${project.title}`}
                        className="btn-gradient text-sm px-4 py-2"
                      >
                        <ExternalLink className="w-4 h-4 mr-2" />
                        Live Demo
                      </a>
                      <a 
                        href={project.githubUrl}
                        aria-label={`View source code of ${project.title} on GitHub`}
                        className="btn-secondary text-sm px-4 py-2"
                      >
                        <Github className="w-4 h-4 mr-2" />
                        Code
                      </a>
                    </div>
                  </div>
                </motion.div>
              ))}
            </motion.div>
          </div>
        </section>

        {/* Skills Section */}
        <section id="skills" className="section">
          <div className="container">
            <motion.div 
              className="text-center mb-16"
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8 }}
              viewport={{ once: true }}
            >
              <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold mb-6 gradient-text">Skills & Technologies</h2>
              <div className="w-24 h-1 bg-gradient-to-r from-[#6366F1] to-[#14B8A6] mx-auto rounded-full"></div>
            </motion.div>
            
            <motion.div 
              className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-6"
              variants={containerVariants}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
            >
              {skills.map((skill) => (
                <motion.div
                  key={skill.name}
                  variants={itemVariants}
                  className="glass-card p-6 text-center group cursor-pointer hover:scale-105 transition-transform duration-300"
                >
                  <div className="w-12 h-12 mx-auto mb-4 flex items-center justify-center bg-gradient-to-br from-[#6366F1] to-[#14B8A6] rounded-lg group-hover:scale-110 transition-transform duration-300">
                    <skill.icon className="w-6 h-6 text-white" />
                  </div>
                  <h3 className="font-semibold text-gray-800 dark:text-gray-200 mb-2">{skill.name}</h3>
                  <p className="text-sm text-gray-600 dark:text-gray-400">{skill.description}</p>
                </motion.div>
              ))}
            </motion.div>
          </div>
        </section>

        {/* Contact Section */}
        <section id="contact" className="section bg-gray-50 dark:bg-gray-900/50">
          <div className="container">
            <motion.div 
              className="text-center mb-16"
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8 }}
              viewport={{ once: true }}
            >
              <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold mb-6 gradient-text">Get In Touch</h2>
              <div className="w-24 h-1 bg-gradient-to-r from-[#6366F1] to-[#14B8A6] mx-auto rounded-full"></div>
                             <p className="text-lg text-gray-600 dark:text-gray-400 mt-6 max-w-2xl mx-auto">
                 I&apos;m always open to discussing new opportunities, interesting projects, or just having a chat about technology.
               </p>
            </motion.div>
            
            <div className="grid lg:grid-cols-2 gap-12">
              {/* Contact Form */}
              <motion.div 
                className="glass-card p-8"
                initial={{ opacity: 0, x: -30 }}
                whileInView={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.8, delay: 0.2 }}
                viewport={{ once: true }}
              >
                <h3 className="text-2xl font-bold mb-6 text-gray-800 dark:text-gray-200">Send a Message</h3>
                <form className="space-y-6" onSubmit={(e) => e.preventDefault()}>
                  <div>
                    <label htmlFor="name" className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">Name</label>
                    <input 
                      id="name"
                      name="name"
                      type="text" 
                      required
                      aria-required="true"
                      className="w-full px-4 py-3 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-800 text-gray-900 dark:text-white focus:ring-2 focus:ring-[#6366F1] focus:border-transparent transition-all duration-300"
                      placeholder="Your name"
                    />
                  </div>
                  <div>
                    <label htmlFor="email" className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">Email</label>
                    <input 
                      id="email"
                      name="email"
                      type="email" 
                      required
                      aria-required="true"
                      className="w-full px-4 py-3 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-800 text-gray-900 dark:text-white focus:ring-2 focus:ring-[#6366F1] focus:border-transparent transition-all duration-300"
                      placeholder="your.email@example.com"
                    />
                  </div>
                  <div>
                    <label htmlFor="message" className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">Message</label>
                    <textarea 
                      id="message"
                      name="message"
                      rows={4}
                      required
                      aria-required="true"
                      className="w-full px-4 py-3 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-800 text-gray-900 dark:text-white focus:ring-2 focus:ring-[#6366F1] focus:border-transparent transition-all duration-300"
                      placeholder="Your message..."
                    ></textarea>
                  </div>
                  <button 
                    type="submit"
                    aria-label="Send message"
                    className="btn-gradient w-full"
                  >
                    Send Message
                  </button>
                </form>
              </motion.div>
              
              {/* Contact Info */}
              <motion.div 
                className="space-y-8"
                initial={{ opacity: 0, x: 30 }}
                whileInView={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.8, delay: 0.4 }}
                viewport={{ once: true }}
              >
                <div>
                                     <h3 className="text-2xl font-bold mb-6 text-gray-800 dark:text-gray-200">Let&apos;s Connect</h3>
                                     <p className="text-lg text-gray-600 dark:text-gray-400 mb-8">
                     I&apos;m currently available for freelance work and full-time opportunities. 
                     Feel free to reach out if you&apos;d like to discuss a project or just say hello!
                   </p>
                </div>
                
                <div className="space-y-4">
                  <a 
                    href="mailto:umer.patel@example.com"
                    aria-label="Send email to Umer Patel"
                    className="flex items-center space-x-3 p-4 glass-card hover:scale-105 transition-transform duration-300"
                  >
                    <Mail className="w-5 h-5 text-[#6366F1] flex-shrink-0" />
                    <span className="text-gray-700 dark:text-gray-300">umer.patel@example.com</span>
                  </a>
                  
                  <a 
                    href="https://linkedin.com/in/umerpatel"
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label="Visit Umer Patel's LinkedIn profile"
                    className="flex items-center space-x-3 p-4 glass-card hover:scale-105 transition-transform duration-300"
                  >
                    <Linkedin className="w-5 h-5 text-[#6366F1] flex-shrink-0" />
                    <span className="text-gray-700 dark:text-gray-300">LinkedIn</span>
                  </a>
                  
                  <a 
                    href="https://github.com/umerpatel"
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label="Visit Umer Patel's GitHub profile"
                    className="flex items-center space-x-3 p-4 glass-card hover:scale-105 transition-transform duration-300"
                  >
                    <Github className="w-5 h-5 text-gray-800 dark:text-gray-200 flex-shrink-0" />
                    <span className="text-gray-700 dark:text-gray-300">GitHub</span>
                  </a>
                </div>
                
                <div className="pt-6">
                  <a 
                    href="/resume.pdf"
                    aria-label="Download Umer Patel's resume"
                    className="btn-secondary inline-flex items-center space-x-2"
                  >
                    <Download className="w-5 h-5" />
                    <span>Download Resume</span>
                  </a>
                </div>
              </motion.div>
            </div>
          </div>
        </section>

        {/* Footer */}
        <footer className="py-8 border-t border-gray-200 dark:border-gray-800">
          <div className="container text-center">
            <p className="text-gray-600 dark:text-gray-400">
              © 2024 Umer Patel. Built with Next.js, Tailwind CSS, and Framer Motion.
            </p>
          </div>
        </footer>
      </main>
    </LazyMotion>
  );
}
