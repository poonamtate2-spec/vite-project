import { StrictMode } from 'react'

import { createRoot } from 'react-dom/client'
import './index.css'
import { BrowserRouter } from "react-router";
import App from './App.jsx';
//import Nav from './Nav.jsx';
import Demo from './Abc.jsx';
import Ex1 from './Exersiz1.jsx';



createRoot(document.getElementById('root')).render(
  <StrictMode>
      <BrowserRouter>

  
<App/>
{/* <Nav/> */}
<Demo/>
<Ex1/>


   
      </BrowserRouter>

  </StrictMode>,
)
