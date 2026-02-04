// Footer 组件
export default function Footer() {
  return (
    <footer className="py-6 border-t border-gray-800">
      <div className="container mx-auto px-6 text-center text-gray-500">
        <p>© {new Date().getFullYear()} 我的作品集. All rights reserved.</p>
      </div>
    </footer>
  )
}
