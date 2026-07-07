import { useState } from 'react';
import { Plus, LayoutDashboard, List } from 'lucide-react';
import { useTransactions } from './store';
import type { Transaction } from './types';
import Dashboard from './components/Dashboard';
import TransactionList from './components/TransactionList';
import TransactionModal from './components/TransactionModal';

type Tab = 'dashboard' | 'transactions';

export default function App() {
  const { transactions, add, update, remove } = useTransactions();
  const [tab, setTab] = useState<Tab>('dashboard');
  const [modal, setModal] = useState<'add' | Transaction | null>(null);

  function handleSave(tx: Omit<Transaction, 'id'> & { id?: string }) {
    if (tx.id) update(tx as Transaction);
    else add(tx);
  }

  return (
    <div className="min-h-screen" style={{ background: '#f7f6f3' }}>
      {/* Header */}
      <header style={{ background: '#0f2027' }} className="sticky top-0 z-40">
        <div className="mx-auto flex max-w-5xl items-center justify-between px-5 py-4">
          {/* Brand */}
          <div className="flex items-center gap-3">
            <div
              className="flex h-9 w-9 items-center justify-center rounded-xl text-sm font-bold tracking-tight"
              style={{ background: '#f59e0b', color: '#0f2027' }}
            >
              B
            </div>
            <div>
              <p className="text-base font-semibold leading-none tracking-tight text-white">Brankas</p>
              <p className="mt-0.5 text-[10px] font-normal tracking-wide" style={{ color: '#94a3b8' }}>
                Pencatatan Keuangan
              </p>
            </div>
          </div>

          {/* CTA */}
          <button
            onClick={() => setModal('add')}
            className="flex items-center gap-2 rounded-xl px-4 py-2 text-sm font-semibold transition-all active:scale-95 hover:brightness-110"
            style={{ background: '#f59e0b', color: '#0f2027' }}
          >
            <Plus size={15} strokeWidth={2.5} />
            <span>Tambah</span>
          </button>
        </div>

        {/* Tabs */}
        <div
          className="mx-auto flex max-w-5xl gap-0 px-5"
          style={{ borderTop: '1px solid rgba(255,255,255,0.06)' }}
        >
          {([
            { id: 'dashboard', label: 'Dashboard', icon: <LayoutDashboard size={13} /> },
            { id: 'transactions', label: 'Transaksi', icon: <List size={13} /> },
          ] as { id: Tab; label: string; icon: React.ReactNode }[]).map(t => (
            <button
              key={t.id}
              onClick={() => setTab(t.id)}
              className="flex items-center gap-1.5 border-b-2 px-4 pb-3.5 pt-3 text-xs font-semibold tracking-wider transition-all"
              style={{
                borderBottomColor: tab === t.id ? '#f59e0b' : 'transparent',
                color: tab === t.id ? '#f59e0b' : '#64748b',
              }}
            >
              {t.icon}
              {t.label.toUpperCase()}
            </button>
          ))}
        </div>
      </header>

      {/* Content */}
      <main className="mx-auto max-w-5xl px-5 py-8">
        {tab === 'dashboard' ? (
          <Dashboard transactions={transactions} />
        ) : (
          <TransactionList
            transactions={transactions}
            onEdit={tx => setModal(tx)}
            onDelete={remove}
          />
        )}
      </main>

      {modal && (
        <TransactionModal
          initial={modal === 'add' ? undefined : modal}
          onSave={handleSave}
          onClose={() => setModal(null)}
        />
      )}

      <footer className="pb-10 pt-4 text-center text-xs" style={{ color: '#9ca3af' }}>
        © 2026 Brankas · Kelompok 4 - Fadhal Hidayat & Hidayat Setya Indrayana
      </footer>
    </div>
  );
}
