import { useState } from 'react'
import './App.css'
import Product from './product.jsx'

function App() {
  const [showProduct, setShowProduct] = useState(false)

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
          type="email"
          required
        />

        <input
          placeholder="PASSWORD"
          type="password"
          required
        />
      </form>

      <div className="divout">
        <button
          type="submit"
          className="buttonlog"
          onClick={() => setShowProduct(true)}
        >
          SUBMIT
        </button>
      </div>
    </>
  )
}

export default App

