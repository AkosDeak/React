import './App.css'
import Footer from './components/Footer'
import Header from './components/Header'
import Nevjegy from './components/Nevjegy'
import Keszsegek from './components/Keszsegek'

function App() {
  const nevjegy = {
    "nev" : "Minta Máté",
    "osztaly" : "13.C",
    "kor" : `${new Date().getFullYear() - 2008} éves`,
    "email" : "mintamate@mail.com",
    "bemutatkozas" : "csá"
  }

  const keszsegek = {
    "keszseg" : ["készség1","készség2","készség3"]
  }

  return (
    <>
      <Header />
      <Nevjegy nev = {nevjegy.nev} osztaly = {nevjegy.osztaly} kor = {nevjegy.kor} email = {nevjegy.email} bemutatkozas = {nevjegy.bemutatkozas} />
      <Keszsegek keszsegek = {keszsegek}/>
      <Footer nev = {nevjegy.nev}/>
    </>
  )
}

export default App
