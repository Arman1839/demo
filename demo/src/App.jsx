
import './App.css'
import Header from './components/Header'
import Navbar from './components/Navbar'
import Footer from './components/Footer'
function App() {
const y = [2024, 2025, 2026];
const c = {name : "KIET", location : "Ghaziabad"};
  return (
    <div>
      <Navbar/>
      <h1>Hello</h1>
      <Header title = "My last react app"/>
      <Header title = "Thanks"/>
      <h2>Thanks</h2>
      <Footer year = {y} company = {c}/>
    </div>
  )
}

export default App
