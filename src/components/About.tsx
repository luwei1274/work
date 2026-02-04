import { motion } from 'framer-motion'
import { skills } from '../data/skills'

// About 组件
export default function About() {
  return (
    <section id="about" className="py-20">
      <div className="container mx-auto px-6">
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-4xl font-bold text-center mb-12"
        >
          关于我
        </motion.h2>
        <div className="max-w-3xl mx-auto">
          <p className="text-gray-400 mb-8 text-lg leading-relaxed">
            我是一名充满激情的开发者，专注于构建高质量的 Web 应用。
            拥有多年开发经验，熟悉现代前端技术栈。
          </p>
          <h3 className="text-2xl font-semibold mb-6">技能栈</h3>
          <div className="flex flex-wrap gap-4">
            {skills.map((skill, index) => (
              <motion.span
                key={skill.name}
                initial={{ opacity: 0, scale: 0.8 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="px-4 py-2 bg-gray-800 rounded-lg flex items-center gap-2"
              >
                <span>{skill.icon}</span>
                {skill.name}
              </motion.span>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
