import Navbar from './Navbar'
import Footer from './Footer'

export default function Layout({ children }) {
  return (
    <>
      <Navbar />
      <main style={{ paddingTop: 68 }}>
        {children}
      </main>
      <Footer />
    </>
  )
}
