import './App.css'
import Kategoria from './components/Kategoria'
import TermekKartya from './components/TermekKartya'
import AppC from './components/App'

function App() {

  const termekek = [
  {
    nev: "Nike Air Max",
    ar: 30000,
    akcio: 20,
    akciosAr: 24000,
    ertekeles: 4.5,
    keszlet: 12
  },
  {
    nev: "Adidas Superstar",
    ar: 25000,
    akcio: 0,
    akciosAr: null,
    ertekeles: 3.9,
    keszlet: 0
  },
  {
    nev: "Puma RS-X",
    ar: 28000,
    akcio: 0,
    akciosAr: null,
    ertekeles: 5.0,
    keszlet: 3
  },
  {
    nev: "Reebok Classic",
    ar: 22000,
    akcio: 15,
    akciosAr: 18700,
    ertekeles: 4.2,
    keszlet: 8
  },
  {
    nev: "Converse Chuck Taylor",
    ar: 18000,
    akcio: 0,
    akciosAr: null,
    ertekeles: 3.6,
    keszlet: 4
  }];

  return (
    <>
      <Kategoria />
      <TermekKartya />
      <AppC />
    </>
  )
}

export default App

