import { LockKeyhole, LogIn } from 'lucide-react'
import { useState } from 'react'
import { roleLabel } from '../utils/formatters'

export function Login({ users, onLogin }) {
  const [email, setEmail] = useState(users[0]?.email || '')
  const [password, setPassword] = useState(users[0]?.password || '')
  const [error, setError] = useState('')

  function handleSubmit(event) {
    event.preventDefault()
    const user = users.find((item) => item.email === email && item.password === password && item.active)
    if (!user) {
      setError('Usuario demo invalido ou inativo.')
      return
    }
    onLogin(user)
  }

  function fillUser(user) {
    setEmail(user.email)
    setPassword(user.password)
    setError('')
  }

  return (
    <main className="login-page">
      <section className="login-panel">
        <div className="login-copy">
          <div className="brand-mark large"><LockKeyhole size={28} /></div>
          <h1>MedSupply Fretes</h1>
          <p>Painel operacional para conferencia de fretes, CTEs, divergencias e indicadores.</p>
        </div>

        <form className="login-form" onSubmit={handleSubmit}>
          <div>
            <h2>Acesso demo</h2>
            <p>Perfis temporarios para validar fluxo antes do Supabase Auth.</p>
          </div>
          <label>
            <span>Email</span>
            <input autoComplete="username" onChange={(event) => setEmail(event.target.value)} type="email" value={email} />
          </label>
          <label>
            <span>Senha</span>
            <input autoComplete="current-password" onChange={(event) => setPassword(event.target.value)} type="password" value={password} />
          </label>
          {error ? <p className="form-error">{error}</p> : null}
          <button className="btn btn-primary" type="submit">
            <LogIn size={16} />
            Entrar
          </button>
        </form>
      </section>

      <section className="demo-users">
        {users.map((user) => (
          <button className="demo-user-card" key={user.id} onClick={() => fillUser(user)} type="button">
            <strong>{user.name}</strong>
            <span>{roleLabel(user.role)}</span>
            <small>{user.email}</small>
          </button>
        ))}
      </section>
    </main>
  )
}
