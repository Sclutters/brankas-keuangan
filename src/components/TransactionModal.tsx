import { useState, useEffect } from 'react';
import { X } from 'lucide-react';
import type { Transaction, TransactionType } from '../types';
import { CATEGORIES } from '../types';

interface Props {
  initial?: Transaction;
  onSave: (tx: Omit<Transaction, 'id'> & { id?: string }) => void;
  onClose: () => void;
}

const empty = {
  type: 'expense' as TransactionType,
  amount: '',
  category: '',
  date: new Date().toISOString().slice(0, 10),
  note: '',
};

const inputStyle = {
  width: '100%',
  borderRadius: '12px',
  border: '1.5px solid #e5e7eb',
  padding: '10px 16px',
  fontSize: '14px',
  color: '#111827',
  background: '#fafaf9',
  outline: 'none',
  transition: 'border-color 0.15s',
  fontFamily: 'Outfit, sans-serif',
};

export default function TransactionModal({ initial, onSave, onClose }: Props) {
  const [form, setForm] = useState({
    type: initial?.type ?? empty.type,
    amount: initial ? String(initial.amount) : empty.amount,
    category: initial?.category ?? empty.category,
    date: initial?.date ?? empty.date,
    note: initial?.note ?? empty.note,
  });

  const cats = CATEGORIES[form.type];

  useEffect(() => {
    if (!cats.includes(form.category as never)) {
      setForm(f => ({ ...f, category: '' }));
    }
  }, [form.type]);

  function submit(e: React.FormEvent) {
    e.preventDefault();
    if (!form.category) return;
    onSave({
      ...(initial ? { id: initial.id } : {}),
      type: form.type,
      amount: Number(form.amount),
      category: form.category,
      date: form.date,
      note: form.note,
    });
    onClose();
  }

  return (
    <div
      className="fixed inset-0 z-50 flex items-end sm:items-center justify-center p-4"
      style={{ background: 'rgba(15,32,39,0.6)', backdropFilter: 'blur(4px)' }}
      onClick={e => e.target === e.currentTarget && onClose()}
    >
      <div
        className="w-full max-w-md rounded-2xl bg-white"
        style={{ boxShadow: '0 24px 64px rgba(15,32,39,0.20)' }}
      >
        {/* Header */}
        <div
          className="flex items-center justify-between px-6 py-5"
          style={{ borderBottom: '1px solid #f3f4f6' }}
        >
          <div>
            <h2 className="text-base font-semibold" style={{ color: '#111827' }}>
              {initial ? 'Edit Transaksi' : 'Tambah Transaksi'}
            </h2>
            <p className="text-xs mt-0.5" style={{ color: '#9ca3af' }}>
              {initial ? 'Perbarui data transaksi' : 'Catat pemasukan atau pengeluaran baru'}
            </p>
          </div>
          <button
            onClick={onClose}
            className="rounded-xl p-2 transition-colors"
            style={{ color: '#9ca3af' }}
            onMouseOver={e => { e.currentTarget.style.background = '#f7f6f3'; }}
            onMouseOut={e => { e.currentTarget.style.background = 'transparent'; }}
          >
            <X size={18} />
          </button>
        </div>

        <form onSubmit={submit} className="space-y-4 p-6">
          {/* Type toggle */}
          <div className="flex rounded-2xl p-1" style={{ background: '#f7f6f3' }}>
            {(['expense', 'income'] as TransactionType[]).map(t => (
              <button
                key={t}
                type="button"
                onClick={() => setForm(f => ({ ...f, type: t }))}
                className="flex-1 rounded-xl py-2.5 text-sm font-semibold transition-all duration-200"
                style={
                  form.type === t
                    ? t === 'income'
                      ? { background: '#10b981', color: '#fff', boxShadow: '0 2px 8px rgba(16,185,129,0.3)' }
                      : { background: '#ef4444', color: '#fff', boxShadow: '0 2px 8px rgba(239,68,68,0.3)' }
                    : { background: 'transparent', color: '#9ca3af' }
                }
              >
                {t === 'income' ? 'Pemasukan' : 'Pengeluaran'}
              </button>
            ))}
          </div>

          {/* Amount */}
          <div>
            <label className="mb-1.5 block text-xs font-semibold tracking-wide uppercase" style={{ color: '#6b7280' }}>
              Nominal (Rp)
            </label>
            <input
              type="number"
              min="1"
              required
              value={form.amount}
              onChange={e => setForm(f => ({ ...f, amount: e.target.value }))}
              placeholder="0"
              style={inputStyle}
              onFocus={e => (e.currentTarget.style.borderColor = '#f59e0b')}
              onBlur={e => (e.currentTarget.style.borderColor = '#e5e7eb')}
            />
          </div>

          {/* Category */}
          <div>
            <label className="mb-1.5 block text-xs font-semibold tracking-wide uppercase" style={{ color: '#6b7280' }}>
              Kategori
            </label>
            <select
              required
              value={form.category}
              onChange={e => setForm(f => ({ ...f, category: e.target.value }))}
              style={{ ...inputStyle, cursor: 'pointer' }}
              onFocus={e => (e.currentTarget.style.borderColor = '#f59e0b')}
              onBlur={e => (e.currentTarget.style.borderColor = '#e5e7eb')}
            >
              <option value="">Pilih kategori</option>
              {cats.map(c => <option key={c} value={c}>{c}</option>)}
            </select>
          </div>

          {/* Date */}
          <div>
            <label className="mb-1.5 block text-xs font-semibold tracking-wide uppercase" style={{ color: '#6b7280' }}>
              Tanggal
            </label>
            <input
              type="date"
              required
              value={form.date}
              onChange={e => setForm(f => ({ ...f, date: e.target.value }))}
              style={inputStyle}
              onFocus={e => (e.currentTarget.style.borderColor = '#f59e0b')}
              onBlur={e => (e.currentTarget.style.borderColor = '#e5e7eb')}
            />
          </div>

          {/* Note */}
          <div>
            <label className="mb-1.5 block text-xs font-semibold tracking-wide uppercase" style={{ color: '#6b7280' }}>
              Catatan <span style={{ color: '#d1d5db', fontWeight: 400, textTransform: 'none' }}>(opsional)</span>
            </label>
            <textarea
              value={form.note}
              onChange={e => setForm(f => ({ ...f, note: e.target.value }))}
              placeholder="Tambahkan catatan..."
              rows={2}
              style={{ ...inputStyle, resize: 'none' }}
              onFocus={e => (e.currentTarget.style.borderColor = '#f59e0b')}
              onBlur={e => (e.currentTarget.style.borderColor = '#e5e7eb')}
            />
          </div>

          {/* Actions */}
          <div className="flex gap-3 pt-1">
            <button
              type="button"
              onClick={onClose}
              className="flex-1 rounded-xl py-3 text-sm font-semibold transition-colors"
              style={{ border: '1.5px solid #e5e7eb', color: '#6b7280', background: 'white' }}
              onMouseOver={e => { e.currentTarget.style.background = '#f7f6f3'; }}
              onMouseOut={e => { e.currentTarget.style.background = 'white'; }}
            >
              Batal
            </button>
            <button
              type="submit"
              className="flex-1 rounded-xl py-3 text-sm font-semibold transition-all active:scale-98"
              style={{
                background: '#0f2027',
                color: '#f59e0b',
                boxShadow: '0 4px 12px rgba(15,32,39,0.2)',
              }}
              onMouseOver={e => { e.currentTarget.style.background = '#1a3344'; }}
              onMouseOut={e => { e.currentTarget.style.background = '#0f2027'; }}
            >
              {initial ? 'Simpan Perubahan' : 'Tambah Transaksi'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
