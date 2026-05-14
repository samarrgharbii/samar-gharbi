import './index.css'
import Home from './pages/home'

function App() {
  return (
    <div className="relative min-h-screen">
      {/* Background animé */}
      <div className="animated-bg"></div>
      <div className="overlay"></div>

      {/* Contenu */}
      <div className="relative z-10">
        <Home />
      </div>
    </div>
  )
}

export default App