import { createRoot } from 'react-dom/client'
import { BrowserRouter, useRoutes } from "react-router-dom";
import './index.css'
import App from './App.jsx'
import { Provider } from 'react-redux'
import { store } from './redux/app/store.js'
import Navbar from './components/layouts/Navbar.jsx'
import Footer from './components/layouts/Footer.jsx'
import { routes } from './routes.jsx';

function AppRoutes(){
  const element=useRoutes(routes);
  return element;
}

createRoot(document.getElementById('root')).render(
  <Provider store={store}>
    <BrowserRouter>
    <Navbar/>
    <AppRoutes/>
    <Footer/>
    </BrowserRouter>
  </Provider>,
)
