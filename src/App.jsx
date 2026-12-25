import { useState } from 'react'
import './App.css'
import Product from './product.jsx'

function App() {
  const [showProduct, setShowProduct] = useState(false)

  if (showProduct) {
    return <Product />
  }

  function checkLogin() {
    const user = document.getElementById('user').value
    const pass = document.getElementById('pass').value

    if (user === 'Aziz123' && pass === '1234') {
      setShowProduct(true)
    } else {
      alert('Wrong username or password!')
    }
  }

  return (
    <>
      <div>
        <h1>SHOPPING</h1>
        <h2>Please Sign Up To Start Ordering</h2>
      </div>

      <div className="div2">
        <input id="user" placeholder="USERNAME" />
        <input id="pass" placeholder="PASSWORD" type="password" />
      </div>

      <div className="divout">
        <button className="buttonlog" onClick={checkLogin}>
          SUBMIT
        </button>
      </div>
    </>
  )
}

export default App
