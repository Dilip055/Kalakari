import { Outlet } from 'react-router'
import { ToastContainer } from 'react-toastify'


function App() {
 

  return (
    <>

        <ToastContainer
          position="top-left"
          autoClose={5000}
          hideProgressBar={false}
          newestOnTop={false}
          closeOnClick={true}
          rtl={false}
          pauseOnFocusLoss={true}
          draggable={true}
          pauseOnHover={true}
          theme="light"
          
              />
   <Outlet />
    </>
  )
}

export default App
