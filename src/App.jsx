import {Routes, Route} from 'react-router'
import Items from './pages/Items'
import AddProduct from './pages/AddProduct'
import Cart from './pages/Cart'
import Nav from './Component/Nav'
import './App.css'

function App() {

  return (
    <div>
      <Nav/>
      <Routes>
        <Route path = "/Items" element = {<Items/>}/>
        <Route path = "/AddProduct" element = {<AddProduct/>}/>
        <Route path = "/Cart" element =  {<Cart/>}/>
      </Routes>
    </div>
  )
}

export default App
