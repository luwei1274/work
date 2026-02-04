import { useState, useEffect } from 'react'
import { Link } from 'react-router-dom'

// Header 组件
export default function Header() {
  const [scrolled, setScrolled] = useState(false)

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50)
    }
    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled ? 'bg-background/80 backdrop-blur-md py-4' : 'bg-transparent py-6'
      }`}
    >
      <nav className="container mx-auto px-6 flex justify-between items-center">
        <Link to="/" className="text-2xl font-bold bg-gradient-to-r from-primary to-secondary bg-clip-text text-transparent">
          Portfolio
        </Link>
        <div className="flex gap-6">
          <Link to="#about" className="hover:text-primary transition-colors">关于我</Link>
          <Link to="#projects" className="hover:text-primary transition-colors">项目</Link>
          <Link to="#contact" className="hover:text-primary transition-colors">联系</Link>
        </div>
      </nav>
    </header>
  )
}
