import { useState } from 'react';
import { Pencil, Trash2, Search, Filter } from 'lucide-react';
import type { Transaction, TransactionType } from '../types';
import { CATEGORIES } from '../types';
import { formatRupiah, formatDate } from '../utils';

interface Props {
  transactions: Transaction[];
  onEdit: (tx: Transaction) => void;
  onDelete: (id: string) => void;
}

export default function TransactionList({ transactions, onEdit, onDelete }: Props) {
  const [search, setSearch] = useState('');
  const [filterType, setFilterType] = useState<TransactionType | 'all'>('all');
  const [filterCat, setFilterCat] = useState('');
  const [confirmDelete, setConfirmDelete] = useState<string | null>(null);

  const allCats = [...CATEGORIES.income, ...CATEGORIES.expense].filter((v, i, a) => a.indexOf(v) === i);

  const filtered = transactions.filter(t => {
    if (filterType !== 'all' && t.type !== filterType) return false;
    if (filterCat && t.category !== filterCat) return false;
    if (search) {
      const q = search.toLowerCase();
      return t.category.toLowerCase().includes(q) || t.note.toLowerCase().includes(q) || String(t.amount).includes(q);
    }
    return true;
  });

  function handleDelete(id: string) {
    if (confirmDelete === id) { onDelete(id); setConfirmDelete(null); }
    else setConfirmDelete(id);
  }

  return (
    <div className="space-y-5">
      {/* Search + filter */}
      <div
        className="flex flex-wrap gap-3 rounded-2xl bg-white p-4"
        style={{ boxShadow: '0 2px 8px rgba(15,32,39,0.06)' }}
      >
        <div className="relative flex-1 min-w-48">
          <Search size={14} className="absolute left-3.5 top-1/2 -translate-y-1/2" style={{ color: '#9ca3af' }} />
          <input
            type="text"
            placeholder="Cari transaksi..."
            value={search}
            onChange={e => setSearch(e.target.value)}
            className="w-full rounded-xl py-2.5 pl-9 pr-4 text-sm outline-none transition-all"
            style={{
              background: '#f7f6f3',
              color: '#111827',
              border: '1.5px solid transparent',
            }}
            onFocus={e => (e.currentTarget.style.borderColor = '#f59e0b')}
            onBlur={e => (e.currentTarget.style.borderColor = 'transparent')}
          />
        </div>
        <div className="flex items-center gap-2">
          <Filter size={13} style={{ color: '#9ca3af' }} />
          <select
            value={filterType}
            onChange={e => { setFilterType(e.target.value as TransactionType | 'all'); setFilterCat(''); }}
            className="rounded-xl py-2.5 px-3 text-sm outline-none cursor-pointer"
            style={{ background: '#f7f6f3', color: '#374151', border: '1.5px solid transparent' }}
          >
            <option value="all">Semua Tipe</option>
            <option value="income">Pemasukan</option>
            <option value="expense">Pengeluaran</option>
          </select>
          <select
            value={filterCat}
            onChange={e => setFilterCat(e.target.value)}
            className="rounded-xl py-2.5 px-3 text-sm outline-none cursor-pointer"
            style={{ background: '#f7f6f3', color: '#374151', border: '1.5px solid transparent' }}
          >
            <option value="">Semua Kategori</option>
            {(filterType === 'all' ? allCats : CATEGORIES[filterType]).map(c => (
              <option key={c} value={c}>{c}</option>
            ))}
          </select>
        </div>
      </div>

      {/* Count */}
      <p className="text-xs font-medium" style={{ color: '#9ca3af' }}>
        {filtered.length} transaksi{search || filterType !== 'all' || filterCat ? ' ditemukan' : ''}
      </p>

      {/* List */}
      {filtered.length === 0 ? (
        <div
          className="rounded-2xl py-16 text-center text-sm"
          style={{ border: '2px dashed #e2e0dc', color: '#9ca3af' }}
        >
          Tidak ada transaksi yang cocok.
        </div>
      ) : (
        <div className="space-y-2">
          {filtered.map(tx => (
            <div
              key={tx.id}
              className="flex items-center gap-4 rounded-2xl bg-white px-5 py-4 transition-all duration-200 hover:-translate-y-0.5"
              style={{ boxShadow: '0 1px 3px rgba(15,32,39,0.06), 0 4px 12px rgba(15,32,39,0.04)' }}
            >
              {/* Color dot */}
              <div
                className="h-2.5 w-2.5 flex-shrink-0 rounded-full"
                style={{ background: tx.type === 'income' ? '#10b981' : '#ef4444' }}
              />

              {/* Info */}
              <div className="flex-1 min-w-0">
                <div className="flex items-center gap-2">
                  <span
                    className="text-xs font-semibold px-2.5 py-0.5 rounded-full"
                    style={
                      tx.type === 'income'
                        ? { background: '#d1fae5', color: '#065f46' }
                        : { background: '#fee2e2', color: '#991b1b' }
                    }
                  >
                    {tx.category}
                  </span>
                  <span className="text-xs" style={{ color: '#9ca3af' }}>{formatDate(tx.date)}</span>
                </div>
                {tx.note && (
                  <p className="mt-1 truncate text-sm" style={{ color: '#6b7280' }}>{tx.note}</p>
                )}
              </div>

              {/* Amount */}
              <span
                className="font-semibold text-sm flex-shrink-0"
                style={{ color: tx.type === 'income' ? '#10b981' : '#ef4444' }}
              >
                {tx.type === 'income' ? '+' : '−'}{formatRupiah(tx.amount)}
              </span>

              {/* Actions */}
              <div className="flex gap-1 flex-shrink-0">
                <button
                  onClick={() => onEdit(tx)}
                  className="rounded-xl p-2 transition-all duration-150"
                  style={{ color: '#9ca3af' }}
                  onMouseOver={e => {
                    e.currentTarget.style.background = '#fef3c7';
                    e.currentTarget.style.color = '#92400e';
                  }}
                  onMouseOut={e => {
                    e.currentTarget.style.background = 'transparent';
                    e.currentTarget.style.color = '#9ca3af';
                  }}
                >
                  <Pencil size={14} />
                </button>
                <button
                  onClick={() => handleDelete(tx.id)}
                  className="rounded-xl p-2 transition-all duration-150"
                  style={{
                    background: confirmDelete === tx.id ? '#fee2e2' : 'transparent',
                    color: confirmDelete === tx.id ? '#dc2626' : '#9ca3af',
                  }}
                  onMouseOver={e => {
                    if (confirmDelete !== tx.id) {
                      e.currentTarget.style.background = '#fee2e2';
                      e.currentTarget.style.color = '#dc2626';
                    }
                  }}
                  onMouseOut={e => {
                    if (confirmDelete !== tx.id) {
                      e.currentTarget.style.background = 'transparent';
                      e.currentTarget.style.color = '#9ca3af';
                    }
                  }}
                  title={confirmDelete === tx.id ? 'Klik lagi untuk konfirmasi hapus' : 'Hapus'}
                >
                  <Trash2 size={14} />
                </button>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
