import { useState } from 'react'
import './App.css'
import Product from './product.jsx'

function App() {
  const [showProduct, setShowProduct] = useState(false)
  const [username, setUsername] = useState('')
  const [password, setPassword] = useState('')


  if (showProduct) {
    return <Product />
  }

  return (
    <>
      <div>
        <h1>SHOPPING</h1>
        <h2>Please Sign Up To Start Ordering</h2>
      </div>

      <form className="div2" onSubmit={(e) => e.preventDefault()}>
          <input
          placeholder="USERNAME"
          type="text"
          value={username}
          onChange={(e) => setUsername(e.target.value)}
          required
        />

        <input
          placeholder="PASSWORD"
          type="password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          required
        />
      </form>

         <div className="divout">
        <button
          type="submit"
          className="buttonlog"
          onClick={() => {
            if (username === 'Azizbek' && password === '123') {
              setShowProduct(true)
            }
          }}
        >
          SUBMIT
        </button>
      </div>


    </>
  )
}

export default App
