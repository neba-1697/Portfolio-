import React, { useState } from 'react';
import Head from 'next/head';
import { motion } from 'framer-motion';
import { FaGithub, FaLinkedin, FaEnvelope, FaExternalLinkAlt, FaStar } from 'react-icons/fa';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import ProjectCard from '../components/ProjectCard';

const projects = [
  {
    id: 1,
    title: 'E-Commerce Platform',
    description: 'Full-featured e-commerce platform with product catalog, shopping cart, checkout, and order management. Integrated with Stripe for secure payments.',
    image: '/projects/ecommerce.jpg',
    tags: ['Next.js', 'MongoDB', 'Stripe', 'Express.js', 'JWT'],
    link: '/projects/ecommerce',
    github: 'https://github.com/neba-1697/ecommerce-platform',
    demo: 'https://ecommerce-demo.vercel.app',
    features: ['Product search & filters', 'Shopping cart', 'Secure checkout', 'Order tracking', 'Admin dashboard']
  },
  {
    id: 2,
    title: 'Task Management App',
    description: 'Kanban-style task management with real-time updates, drag-and-drop functionality, team collaboration, and deadline tracking.',
    image: '/projects/taskmanager.jpg',
    tags: ['React', 'Socket.io', 'MongoDB', 'Tailwind CSS', 'Zustand'],
    link: '/projects/taskmanager',
    github: 'https://github.com/neba-1697/task-management-app',
    demo: 'https://taskmanager-demo.vercel.app',
    features: ['Kanban boards', 'Real-time sync', 'Team collaboration', 'Deadline tracking', 'Comments & attachments']
  },
  {
    id: 3,
    title: 'Weather Dashboard',
    description: 'Real-time weather information with multi-city support, hourly forecasts, weather alerts, and beautiful visualizations.',
    image: '/projects/weather.jpg',
    tags: ['Next.js', 'OpenWeather API', 'Geolocation', 'Charts.js', 'Tailwind CSS'],
    link: '/projects/weather',
    github: 'https://github.com/neba-1697/weather-dashboard',
    demo: 'https://weather-demo.vercel.app',
    features: ['Current weather', 'Multi-day forecast', 'City search', 'Weather alerts', 'Historical data']
  },
  {
    id: 4,
    title: 'Real-time Chat Application',
    description: 'Instant messaging platform with user presence, typing indicators, message history, and group chat support.',
    image: '/projects/chat.jpg',
    tags: ['Socket.io', 'MongoDB', 'Express.js', 'React', 'JWT'],
    link: '/projects/chat',
    github: 'https://github.com/neba-1697/chat-application',
    demo: 'https://chat-demo.vercel.app',
    features: ['Direct messaging', 'Group chats', 'Typing indicators', 'Online status', 'Message history']
  },
  {
    id: 5,
    title: 'Blog Platform with CMS',
    description: 'Complete blogging platform with rich text editor, comments, tags, search functionality, and admin dashboard for content management.',
    image: '/projects/blog.jpg',
    tags: ['Next.js', 'MongoDB', 'MDX', 'Tailwind CSS', 'React Hook Form'],
    link: '/projects/blog',
    github: 'https://github.com/neba-1697/blog-platform',
    demo: 'https://blog-demo.vercel.app',
    features: ['Rich text editor', 'Comments system', 'Tag filtering', 'SEO optimized', 'Admin dashboard']
  },
  {
    id: 6,
    title: 'Expense Tracker',
    description: 'Personal finance management tool with expense tracking, budget planning, visual analytics, and monthly reports.',
    image: '/projects/expenses.jpg',
    tags: ['React', 'MongoDB', 'Chart.js', 'Express.js', 'Tailwind CSS'],
    link: '/projects/expenses',
    github: 'https://github.com/neba-1697/expense-tracker',
    demo: 'https://expenses-demo.vercel.app',
    features: ['Expense logging', 'Budget planning', 'Charts & reports', 'Category tracking', 'Export data']
  },
  {
    id: 7,
    title: 'Social Media Feed',
    description: 'Social networking platform with user profiles, posts, likes, comments, follows, and real-time feed updates.',
    image: '/projects/social.jpg',
    tags: ['Next.js', 'MongoDB', 'Socket.io', 'Express.js', 'Zustand'],
    link: '/projects/social',
    github: 'https://github.com/neba-1697/social-media-feed',
    demo: 'https://social-demo.vercel.app',
    features: ['User profiles', 'Post creation', 'Like system', 'Comments', 'Follow/Unfollow']
  },
  {
    id: 8,
    title: 'Video Streaming Platform',
    description: 'Video streaming application with HLS support, playlists, watch history, video recommendations, and adaptive bitrate.',
    image: '/projects/video.jpg',
    tags: ['Next.js', 'MongoDB', 'HLS', 'Express.js', 'React Player'],
    link: '/projects/video',
    github: 'https://github.com/neba-1697/video-streaming',
    demo: 'https://video-demo.vercel.app',
    features: ['Video player', 'Playlists', 'Watch history', 'Recommendations', 'Quality selection']
  },
  {
    id: 9,
    title: 'Fitness Tracker App',
    description: 'Comprehensive fitness tracking with workout logging, progress charts, calorie counting, and personalized recommendations.',
    image: '/projects/fitness.jpg',
    tags: ['React', 'MongoDB', 'Chart.js', 'Express.js', 'Tailwind CSS'],
    link: '/projects/fitness',
    github: 'https://github.com/neba-1697/fitness-tracker',
    demo: 'https://fitness-demo.vercel.app',
    features: ['Workout logging', 'Progress tracking', 'Calorie counter', 'Charts & analytics', 'Goals setting']
  },
  {
    id: 10,
    title: 'Code Snippets Manager',
    description: 'Developer tool for saving, organizing, and sharing code snippets with syntax highlighting, tagging, and search.',
    image: '/projects/snippets.jpg',
    tags: ['Next.js', 'MongoDB', 'Prism.js', 'Express.js', 'TypeScript'],
    link: '/projects/snippets',
    github: 'https://github.com/neba-1697/code-snippets-manager',
    demo: 'https://snippets-demo.vercel.app',
    features: ['Code highlighting', 'Snippet tagging', 'Search & filter', 'Copy to clipboard', 'Share snippets']
  }
];

export default function Home() {
  const [hoveredProject, setHoveredProject] = useState<number | null>(null);

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
        delayChildren: 0.2,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.5,
        ease: 'easeOut',
      },
    },
  };

  return (
    <>
      <Head>
        <title>Nebil Shebab - Full Stack Web Developer</title>
        <meta name="description" content="Professional portfolio showcasing 10 fully functional projects built with modern web technologies." />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <meta property="og:title" content="Nebil Shebab - Full Stack Web Developer" />
        <meta property="og:description" content="Professional portfolio with 10 complete projects" />
        <meta property="og:type" content="website" />
        <link rel="icon" href="/favicon.ico" />
      </Head>

      <Navbar />

      <main className="min-h-screen bg-gradient-to-b from-dark via-primary to-dark">
        {/* Hero Section */}
        <section className="min-h-screen flex items-center justify-center px-4 py-20">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="text-center max-w-4xl mx-auto"
          >
            <motion.div
              initial={{ scale: 0.8 }}
              animate={{ scale: 1 }}
              transition={{ duration: 0.5 }}
              className="mb-6"
            >
              <div className="w-32 h-32 mx-auto mb-8 rounded-full bg-gradient-to-br from-secondary to-accent p-1">
                <div className="w-full h-full rounded-full bg-dark flex items-center justify-center text-4xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-secondary to-accent">
                  NS
                </div>
              </div>
            </motion.div>

            <h1 className="text-5xl md:text-7xl font-bold text-white mb-6 leading-tight">
              Full Stack Developer & Digital Innovator
            </h1>
            
            <p className="text-xl md:text-2xl text-gray-300 mb-8 leading-relaxed">
              Building modern, scalable web applications with cutting-edge technologies. Self-taught developer with a passion for creating beautiful, functional digital experiences.
            </p>

            <div className="flex flex-col sm:flex-row gap-4 justify-center mb-12">
              <motion.a
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                href="#projects"
                className="px-8 py-4 bg-secondary text-white rounded-lg font-semibold text-lg hover:bg-blue-600 transition-colors"
              >
                Explore Projects
              </motion.a>
              <motion.a
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                href="#contact"
                className="px-8 py-4 border-2 border-secondary text-secondary rounded-lg font-semibold text-lg hover:bg-secondary hover:text-white transition-colors"
              >
                Get In Touch
              </motion.a>
            </div>

            <div className="flex justify-center gap-6 text-3xl">
              <motion.a
                whileHover={{ scale: 1.2, rotate: 10 }}
                href="https://github.com/neba-1697"
                target="_blank"
                rel="noopener noreferrer"
                className="text-gray-400 hover:text-secondary transition-colors"
              >
                <FaGithub />
              </motion.a>
              <motion.a
                whileHover={{ scale: 1.2, rotate: 10 }}
                href="https://linkedin.com/in/nebil-shebab"
                target="_blank"
                rel="noopener noreferrer"
                className="text-gray-400 hover:text-secondary transition-colors"
              >
                <FaLinkedin />
              </motion.a>
              <motion.a
                whileHover={{ scale: 1.2, rotate: 10 }}
                href="mailto:nebil@example.com"
                className="text-gray-400 hover:text-secondary transition-colors"
              >
                <FaEnvelope />
              </motion.a>
            </div>
          </motion.div>
        </section>

        {/* Projects Section */}
        <section id="projects" className="py-20 px-4">
          <div className="max-w-7xl mx-auto">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              className="text-center mb-16"
            >
              <h2 className="text-4xl md:text-5xl font-bold text-white mb-4">Featured Projects</h2>
              <p className="text-gray-400 text-lg">10 complete, fully functional projects showcasing my skills</p>
            </motion.div>

            <motion.div
              variants={containerVariants}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, amount: 0.2 }}
              className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-2 gap-8"
            >
              {projects.map((project) => (
                <motion.div
                  key={project.id}
                  variants={itemVariants}
                  onMouseEnter={() => setHoveredProject(project.id)}
                  onMouseLeave={() => setHoveredProject(null)}
                >
                  <ProjectCard project={project} isHovered={hoveredProject === project.id} />
                </motion.div>
              ))}
            </motion.div>
          </div>
        </section>

        {/* Stats Section */}
        <section className="py-20 px-4 bg-black/30">
          <div className="max-w-6xl mx-auto">
            <div className="grid grid-cols-1 md:grid-cols-4 gap-8 text-center">
              <motion.div
                whileInView={{ scale: 1.05 }}
                transition={{ duration: 0.3 }}
              >
                <div className="text-4xl font-bold text-secondary mb-2">10+</div>
                <p className="text-gray-400">Complete Projects</p>
              </motion.div>
              <motion.div
                whileInView={{ scale: 1.05 }}
                transition={{ duration: 0.3 }}
              >
                <div className="text-4xl font-bold text-secondary mb-2">50K+</div>
                <p className="text-gray-400">Lines of Code</p>
              </motion.div>
              <motion.div
                whileInView={{ scale: 1.05 }}
                transition={{ duration: 0.3 }}
              >
                <div className="text-4xl font-bold text-secondary mb-2">100%</div>
                <p className="text-gray-400">Responsive Design</p>
              </motion.div>
              <motion.div
                whileInView={{ scale: 1.05 }}
                transition={{ duration: 0.3 }}
              >
                <div className="text-4xl font-bold text-secondary mb-2">A+</div>
                <p className="text-gray-400">Code Quality</p>
              </motion.div>
            </div>
          </div>
        </section>

        {/* Skills Section */}
        <section className="py-20 px-4">
          <div className="max-w-6xl mx-auto">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              className="text-center mb-16"
            >
              <h2 className="text-4xl md:text-5xl font-bold text-white mb-4">Technical Skills</h2>
            </motion.div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              <motion.div
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.6 }}
                className="p-8 rounded-lg bg-gradient-to-br from-secondary/10 to-accent/10 border border-secondary/20"
              >
                <h3 className="text-2xl font-bold text-secondary mb-6">Frontend</h3>
                <ul className="space-y-3 text-gray-300">
                  <li>• React & Next.js</li>
                  <li>• TypeScript</li>
                  <li>• Tailwind CSS</li>
                  <li>• Framer Motion</li>
                  <li>• Responsive Design</li>
                </ul>
              </motion.div>

              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.1 }}
                className="p-8 rounded-lg bg-gradient-to-br from-accent/10 to-secondary/10 border border-accent/20"
              >
                <h3 className="text-2xl font-bold text-accent mb-6">Backend</h3>
                <ul className="space-y-3 text-gray-300">
                  <li>• Node.js & Express.js</li>
                  <li>• MongoDB</li>
                  <li>• REST APIs</li>
                  <li>• Authentication (JWT)</li>
                  <li>• WebSockets (Socket.io)</li>
                </ul>
              </motion.div>

              <motion.div
                initial={{ opacity: 0, x: 20 }}
                whileInView={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.6 }}
                className="p-8 rounded-lg bg-gradient-to-br from-purple-900/20 to-pink-900/20 border border-purple-500/20"
              >
                <h3 className="text-2xl font-bold text-pink-400 mb-6">Tools & Services</h3>
                <ul className="space-y-3 text-gray-300">
                  <li>• Git & GitHub</li>
                  <li>• Stripe Integration</li>
                  <li>• API Integration</li>
                  <li>• Deployment (Vercel, Heroku)</li>
                  <li>• Performance Optimization</li>
                </ul>
              </motion.div>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </>
  );
}
