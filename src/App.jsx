import { useState } from 'react'
import './App.css'

function App() {
  const [isLoginOpen, setIsLoginOpen] = useState(false)
  const [isRegisterOpen, setIsRegisterOpen] = useState(false)

  return (
    <>
      <button onClick={() => setIsLoginOpen(true)}>Open Login</button>
      <button onClick={() => setIsRegisterOpen(true)}>Open Register</button>

      {/* Login Modal */}
      {isLoginOpen && (
        <div className="overlay">
          <div className="modal">
            <h2>Login</h2>
            <input type="text" placeholder="Username" /><br />
            <input type="password" placeholder="Password" />
            <div className="actions">
              <button onClick={() => setIsLoginOpen(false)}>Cancel</button>
              <button>Login</button>
            </div>
          </div>
        </div>
      )}

      {/* Registration Modal */}
      {isRegisterOpen && (
        <div className="overlay">
          <div className="modal">
            <h2>Registeration</h2>
            <input type="text" placeholder="Username" /><br />
            <input type="email" placeholder="Email" /><br />
            <input type="password" placeholder="Password" /><br />
            <input type="password" placeholder="Confirm Password" />
            <div className="actions">
              <button onClick={() => setIsRegisterOpen(false)}>Cancel</button>
              <button>Registeration</button>
            </div>
          </div>
        </div>
      )}
    </>
  )
}

export default App