import { motion } from 'framer-motion'

// Hero 组件
export default function Hero() {
  return (
    <section className="min-h-screen flex items-center justify-center pt-16">
      <div className="container mx-auto px-6 text-center">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
        >
          <div className="w-32 h-32 mx-auto mb-6 rounded-full bg-gradient-to-br from-primary to-secondary flex items-center justify-center text-4xl">
            👨‍💻
          </div>
          <h1 className="text-5xl font-bold mb-4">
            你好，我是 <span className="bg-gradient-to-r from-primary to-secondary bg-clip-text text-transparent">开发者</span>
          </h1>
          <p className="text-xl text-gray-400 mb-8 max-w-2xl mx-auto">
            我是一名全栈开发者，热爱创造精美的用户体验。
          </p>
          <a
            href="#projects"
            className="inline-block px-8 py-3 bg-gradient-to-r from-primary to-secondary rounded-full font-semibold hover:opacity-90 transition-opacity"
          >
            查看我的作品
          </a>
        </motion.div>
      </div>
    </section>
  )
}
