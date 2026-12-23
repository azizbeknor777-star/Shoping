import './App.css'

function App() {
  return (
    <>
      {/* TITLE */}
      <div>
        <h1>SHOPPING</h1>
        <h2>Please Sign Up To Start Ordering</h2>
      </div>

      {/* LOGIN PAGE */}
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
        <button type="submit" className="h1color">
          SUBMIT
        </button>
      </div>
    </>
  )
}

export default App
