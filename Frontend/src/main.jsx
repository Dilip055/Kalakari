
import { createRoot } from 'react-dom/client'
import './index.css'
import { BrowserRouter } from 'react-router'
import Routing from './Routing/Routing.jsx'
import { Provider } from 'react-redux'
import MyStore from './Redux/Store.js'

createRoot(document.getElementById('root')).render(
  <BrowserRouter>
  <Provider store={MyStore}>
    <Routing />
    </Provider>
  </BrowserRouter>,
)
