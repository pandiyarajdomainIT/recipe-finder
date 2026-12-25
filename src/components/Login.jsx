import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'

function Login({ onAuthenticate }) {
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const navigate = useNavigate()

  function handleLogin(event) {
    event.preventDefault()
    onAuthenticate(email.trim())
    navigate('/recipes')
  }

  return (
    <section className="auth-page">
      <div className="auth-card">
        <p className="eyebrow">Welcome back</p>
        <h1>Come on in.</h1>
        <p className="auth-intro">Sign in to keep exploring great food.</p>
        <p className="demo-notice">
          Demo only: there is no authentication backend. Your details are not saved.
        </p>

        <form onSubmit={handleLogin} className="auth-form">
          <div className="form-field">
            <label htmlFor="login-email">Email address</label>
            <input
              id="login-email"
              type="email"
              autoComplete="email"
              value={email}
              onChange={(event) => setEmail(event.target.value)}
              placeholder="you@example.com"
              required
            />
          </div>
          <div className="form-field">
            <label htmlFor="login-password">Password</label>
            <input
              id="login-password"
              type="password"
              autoComplete="current-password"
              value={password}
              onChange={(event) => setPassword(event.target.value)}
              placeholder="Enter your password"
              required
            />
          </div>
          <button type="submit" className="button auth-submit">Log in</button>
        </form>

        <p className="auth-switch">
          New to Simmer? <Link to="/signup">Create an account</Link>
        </p>
      </div>
    </section>
  )
}

export default Login
