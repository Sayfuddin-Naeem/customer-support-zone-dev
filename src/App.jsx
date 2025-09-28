import './App.css';
import { ToastContainer } from 'react-toastify';
import NavbarDrawer from './components/sections/NavBarDrawer/NavBarDrawer';
import BodyContent from './components/BodyContent/BodyContent';


function App() {

  return (
    <>
      <NavbarDrawer children={<BodyContent />}></NavbarDrawer>
      <ToastContainer
        position="top-right"
        autoClose={3000}
        hideProgressBar={false}
        newestOnTop={true}
        closeOnClick
        rtl={false}
        pauseOnFocusLoss
        draggable
        pauseOnHover
        theme="colored"
      />
    </>
  )
}

export default App
