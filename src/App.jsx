import Nav from './components/Nav'
import Home from './pages/Home'

export default function App() {
  return (
    <>
      <a
        href="#main"
        className="fixed left-4 top-4 z-[110] -translate-y-24 rounded-full bg-ink px-4 py-2.5 text-[13px] font-medium text-white transition-transform duration-200 focus:translate-y-0"
      >
        Skip to content
      </a>

      <Nav />

      <main id="main">
        <Home />
      </main>
    </>
  )
}
