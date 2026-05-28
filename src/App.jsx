import { useCallback, useEffect, useMemo, useState } from 'react'
import { Layout } from './components/Layout'
import { DEMO_RECORDS, DEMO_USERS } from './data/demoData'
import { isDemoMode, supabase } from './lib/supabase'
import { Dashboard } from './pages/Dashboard'
import { FreightRecords } from './pages/FreightRecords'
import { Login } from './pages/Login'
import { Settings } from './pages/Settings'
import { Users } from './pages/Users'

const STORAGE_KEYS = {
  records: 'medsupply.freight_records',
  users: 'medsupply.demo_users',
  session: 'medsupply.session_user',
}

function readStorage(key, fallback) {
  try {
    const value = localStorage.getItem(key)
    return value ? JSON.parse(value) : fallback
  } catch {
    return fallback
  }
}

function App() {
  const [records, setRecords] = useState(() => readStorage(STORAGE_KEYS.records, DEMO_RECORDS))
  const [users, setUsers] = useState(() => readStorage(STORAGE_KEYS.users, DEMO_USERS))
  const [currentUser, setCurrentUser] = useState(() => readStorage(STORAGE_KEYS.session, null))
  const [activePage, setActivePage] = useState('dashboard')

  useEffect(() => {
    localStorage.setItem(STORAGE_KEYS.records, JSON.stringify(records))
  }, [records])

  useEffect(() => {
    localStorage.setItem(STORAGE_KEYS.users, JSON.stringify(users))
  }, [users])

  useEffect(() => {
    if (currentUser) localStorage.setItem(STORAGE_KEYS.session, JSON.stringify(currentUser))
    else localStorage.removeItem(STORAGE_KEYS.session)
  }, [currentUser])

  useEffect(() => {
    if (isDemoMode) return
    let isMounted = true
    async function loadRecords() {
      const { data, error } = await supabase.from('freight_records').select('*').order('date', { ascending: false }).limit(500)
      if (!error && isMounted && data?.length) setRecords(data)
    }
    loadRecords()
    return () => {
      isMounted = false
    }
  }, [])

  const canWrite = currentUser?.role === 'write' || currentUser?.role === 'power'
  const isPower = currentUser?.role === 'power'

  const handleSaveRecord = useCallback(async (record) => {
    const savedRecord = {
      ...record,
      id: record.id || crypto.randomUUID(),
      updated_at: new Date().toISOString(),
      updated_by: currentUser?.email || 'demo',
      created_at: record.created_at || new Date().toISOString(),
      created_by: record.created_by || currentUser?.email || 'demo',
    }

    setRecords((current) => {
      const exists = current.some((item) => item.id === savedRecord.id)
      return exists ? current.map((item) => (item.id === savedRecord.id ? savedRecord : item)) : [savedRecord, ...current]
    })

    if (!isDemoMode) {
      await supabase.from('freight_records').upsert(savedRecord)
    }
  }, [currentUser])

  const handleSaveUser = useCallback((user) => {
    setUsers((current) => {
      const exists = current.some((item) => item.id === user.id)
      return exists ? current.map((item) => (item.id === user.id ? user : item)) : [user, ...current]
    })
  }, [])

  const page = useMemo(() => {
    if (activePage === 'records') return <FreightRecords canWrite={canWrite} onSave={handleSaveRecord} records={records} />
    if (activePage === 'users' && isPower) return <Users onSaveUser={handleSaveUser} users={users} />
    if (activePage === 'settings' && isPower) return <Settings />
    return <Dashboard records={records} />
  }, [activePage, canWrite, handleSaveRecord, handleSaveUser, isPower, records, users])

  if (!currentUser) {
    return <Login onLogin={(user) => { setCurrentUser(user); setActivePage('dashboard') }} users={users.filter((user) => user.active)} />
  }

  return (
    <Layout
      activePage={activePage}
      onLogout={() => setCurrentUser(null)}
      onPageChange={setActivePage}
      user={currentUser}
    >
      {page}
    </Layout>
  )
}

export default App
