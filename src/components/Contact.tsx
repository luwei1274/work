import { motion } from 'framer-motion'
import { Mail, Github, Linkedin, Twitter } from 'lucide-react'

// Contact 组件
export default function Contact() {
  return (
    <section id="contact" className="py-20">
      <div className="container mx-auto px-6 text-center">
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-4xl font-bold mb-12"
        >
          联系我
        </motion.h2>
        <div className="flex justify-center gap-6 mb-8">
          <a
            href="mailto:your@email.com"
            className="p-4 bg-gray-800 rounded-full hover:bg-primary transition-colors"
            aria-label="Email"
          >
            <Mail size={24} />
          </a>
          <a
            href="https://github.com/yourusername"
            target="_blank"
            rel="noopener noreferrer"
            className="p-4 bg-gray-800 rounded-full hover:bg-primary transition-colors"
            aria-label="GitHub"
          >
            <Github size={24} />
          </a>
          <a
            href="https://linkedin.com/in/yourusername"
            target="_blank"
            rel="noopener noreferrer"
            className="p-4 bg-gray-800 rounded-full hover:bg-primary transition-colors"
            aria-label="LinkedIn"
          >
            <Linkedin size={24} />
          </a>
          <a
            href="https://twitter.com/yourusername"
            target="_blank"
            rel="noopener noreferrer"
            className="p-4 bg-gray-800 rounded-full hover:bg-primary transition-colors"
            aria-label="Twitter"
          >
            <Twitter size={24} />
          </a>
        </div>
        <p className="text-gray-400">
          期待与你的合作！
        </p>
      </div>
    </section>
  )
}
