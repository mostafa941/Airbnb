
import Footer from "./Component/Footer/Footer"
import Nav from "./Component/Nav/Nav"

import { Outlet } from "react-router-dom"



function App() {

  return (
    <div style={{ display: 'flex', flexDirection: 'column', minHeight: '100vh' }}>
      <Nav/>
      <div style={{ flex: 1 }}>
        <Outlet/>
      </div>
      <Footer/>
    </div>
  )
}

export default App
