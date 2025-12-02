import Navbar from './Navbar'
import Footer from './Footer'

const Layout = ({ children, isDark, toggleDarkMode }) => {
  return (
    <div className="min-h-screen flex flex-col">
      <Navbar isDark={isDark} toggleDarkMode={toggleDarkMode} />
      <main className="flex-grow pt-16 md:pt-20">
        {children}
      </main>
      <Footer />
    </div>
  )
}

export default Layout