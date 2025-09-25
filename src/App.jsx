import './App.css'
import NavbarDrawer from './components/sections/NavBarDrawer/NavBarDrawer';

import StatesCounter from './components/sections/StatesCounter/StatesCounter';


function App() {

  return (
    <>
      <NavbarDrawer children={<StatesCounter />}></NavbarDrawer>
    </>
  )
}

export default App
