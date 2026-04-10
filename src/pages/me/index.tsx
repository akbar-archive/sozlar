import { useState } from 'react'
import { Link } from 'react-router-dom'
import { ArrowLeft, LogOut, UserRound } from 'lucide-react'
import Button from '../../components/ui/Button'
import Modal from '../../components/ui/Modal'
import { useAuth } from '../../hooks/useAuth'

export default function MePage() {
  const { user, logout } = useAuth()
  const [showLogoutConfirm, setShowLogoutConfirm] = useState(false)

  return (
    <main className="page-shell">
      <div className="card-surface mx-auto max-w-xl p-6">
        <h1 className="flex items-center gap-2 font-display text-3xl font-semibold text-slate-900">
          <UserRound size={28} />
          My profile
        </h1>
        <div className="mt-5 space-y-2 rounded-2xl border border-slate-200 bg-white p-4">
          <p className="text-sm text-slate-500">Name</p>
          <p className="text-lg font-semibold text-slate-900">{user?.name || '-'}</p>
          <p className="mt-3 text-sm text-slate-500">Username</p>
          <p className="text-lg font-semibold text-slate-900">{user?.username || '-'}</p>
        </div>
        <div className="mt-4 flex flex-wrap gap-2">
          <Link to="/dashboard" className="inline-block">
            <Button variant="ghost">
              <span className="inline-flex items-center gap-2">
                <ArrowLeft size={16} />
                Back to dashboard
              </span>
            </Button>
          </Link>
          <Button
            variant="danger"
            onClick={() => {
              setShowLogoutConfirm(true)
            }}
          >
            <span className="inline-flex items-center gap-2">
              <LogOut size={16} />
              Logout
            </span>
          </Button>
        </div>
      </div>

      <Modal
        open={showLogoutConfirm}
        title="Are you sure you want to log out?"
        confirmLabel="Log out"
        cancelLabel="Stay"
        onClose={() => setShowLogoutConfirm(false)}
        onConfirm={() => {
          logout()
          setShowLogoutConfirm(false)
        }}
      />
    </main>
  )
}
