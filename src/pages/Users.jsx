import { Plus, Save } from 'lucide-react'
import { useState } from 'react'
import { Badge } from '../components/Badge'
import { roleLabel } from '../utils/formatters'
import { statusTone } from '../utils/status'

const EMPTY_USER = { name: '', email: '', password: '', role: 'read', active: true }

export function Users({ users, onSaveUser }) {
  const [draft, setDraft] = useState(EMPTY_USER)

  function submit(event) {
    event.preventDefault()
    onSaveUser({ ...draft, id: draft.id || `u-${Date.now()}` })
    setDraft(EMPTY_USER)
  }

  function updateUser(user, patch) {
    onSaveUser({ ...user, ...patch })
  }

  return (
    <div className="page-stack">
      <header className="page-header">
        <div>
          <p className="eyebrow">Power user</p>
          <h1>Usuarios demo</h1>
        </div>
      </header>

      <section className="content-grid">
        <form className="panel user-form" onSubmit={submit}>
          <h2>Criar usuario</h2>
          <label><span>Nome</span><input onChange={(event) => setDraft({ ...draft, name: event.target.value })} required value={draft.name} /></label>
          <label><span>Email</span><input onChange={(event) => setDraft({ ...draft, email: event.target.value })} required type="email" value={draft.email} /></label>
          <label><span>Senha demo</span><input onChange={(event) => setDraft({ ...draft, password: event.target.value })} required value={draft.password} /></label>
          <label><span>Perfil</span><select onChange={(event) => setDraft({ ...draft, role: event.target.value })} value={draft.role}><option value="read">Leitura</option><option value="write">Leitura e escrita</option><option value="power">Power user</option></select></label>
          <button className="btn btn-primary" type="submit"><Plus size={16} />Criar usuario</button>
        </form>

        <div className="panel">
          <h2>Usuarios cadastrados</h2>
          <div className="user-list">
            {users.map((user) => (
              <article className="user-row" key={user.id}>
                <div>
                  <strong>{user.name}</strong>
                  <span>{user.email}</span>
                </div>
                <select onChange={(event) => updateUser(user, { role: event.target.value })} value={user.role}>
                  <option value="read">Leitura</option>
                  <option value="write">Leitura e escrita</option>
                  <option value="power">Power user</option>
                </select>
                <button className="btn btn-secondary" onClick={() => updateUser(user, { active: !user.active })} type="button">
                  {user.active ? 'Desativar' : 'Ativar'}
                </button>
                <Badge tone={statusTone(user.active ? 'Ativo' : 'Inativo')}>{user.active ? 'Ativo' : 'Inativo'}</Badge>
                <small>{roleLabel(user.role)}</small>
              </article>
            ))}
          </div>
          <p className="hint"><Save size={14} /> Alteracoes ficam em localStorage no MVP demo.</p>
        </div>
      </section>
    </div>
  )
}
