import { Outlet, ScrollRestoration } from 'react-router-dom'
import Header from '../components/Header'
import Footer from '../components/Footer'
import usePageMeta from '../hooks/usePageMeta'

export default function Layout() {
  usePageMeta()
  return (
    <div className="min-h-screen bg-white text-[#101010]">
      <Header />
      <main id="conteudo">
        <Outlet />
      </main>
      <Footer />
      <ScrollRestoration />
    </div>
  )
}
