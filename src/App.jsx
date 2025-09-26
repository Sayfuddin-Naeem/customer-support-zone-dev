import './App.css'
import NavbarDrawer from './components/sections/NavBarDrawer/NavBarDrawer';
import BodyContent from './components/BodyContent/BodyContent';
import Footer from './components/sections/Footer/Footer';


function App() {

  return (
    <>
      <NavbarDrawer children={<BodyContent />}></NavbarDrawer>
    </>
  )
}

export default App
