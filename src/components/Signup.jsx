import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'

function Signup({ onAuthenticate }) {
  const [name, setName] = useState('')
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [confirmPassword, setConfirmPassword] = useState('')
  const [error, setError] = useState('')
  const navigate = useNavigate()

  function handleSignup(event) {
    event.preventDefault()

    if (password !== confirmPassword) {
      setError('Your passwords do not match.')
      return
    }

    if (password.length < 6) {
      setError('Use at least 6 characters for your password.')
      return
    }

    onAuthenticate(email.trim())
    navigate('/recipes')
  }

  return (
    <section className="auth-page">
      <div className="auth-card">
        <p className="eyebrow">Join the table</p>
        <h1>Make yourself at home.</h1>
        <p className="auth-intro">Create an account and find something delicious.</p>
        <p className="demo-notice">
          Demo only: there is no authentication backend. Your details are not saved.
        </p>

        <form onSubmit={handleSignup} className="auth-form">
          <div className="form-field">
            <label htmlFor="signup-name">Full name</label>
            <input
              id="signup-name"
              type="text"
              autoComplete="name"
              value={name}
              onChange={(event) => setName(event.target.value)}
              placeholder="Your name"
              required
            />
          </div>
          <div className="form-field">
            <label htmlFor="signup-email">Email address</label>
            <input
              id="signup-email"
              type="email"
              autoComplete="email"
              value={email}
              onChange={(event) => setEmail(event.target.value)}
              placeholder="you@example.com"
              required
            />
          </div>
          <div className="form-field">
            <label htmlFor="signup-password">Password</label>
            <input
              id="signup-password"
              type="password"
              autoComplete="new-password"
              value={password}
              onChange={(event) => setPassword(event.target.value)}
              placeholder="At least 6 characters"
              minLength={6}
              required
            />
          </div>
          <div className="form-field">
            <label htmlFor="signup-confirm-password">Confirm password</label>
            <input
              id="signup-confirm-password"
              type="password"
              autoComplete="new-password"
              value={confirmPassword}
              onChange={(event) => setConfirmPassword(event.target.value)}
              placeholder="Enter your password again"
              required
            />
          </div>
          {error && <p className="error-message form-error" role="alert">{error}</p>}
          <button type="submit" className="button auth-submit">Create account</button>
        </form>

        <p className="auth-switch">
          Already have an account? <Link to="/login">Log in</Link>
        </p>
      </div>
    </section>
  )
}

export default Signup
