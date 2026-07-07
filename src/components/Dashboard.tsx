import {
  BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer,
  PieChart, Pie, Cell, Legend,
} from 'recharts';
import { ArrowUpRight, ArrowDownRight, Wallet } from 'lucide-react';
import type { Transaction } from '../types';
import { formatRupiah } from '../utils';

interface Props {
  transactions: Transaction[];
}

const PIE_COLORS = ['#f59e0b', '#ef4444', '#3b82f6', '#8b5cf6', '#ec4899', '#14b8a6', '#f97316', '#10b981'];

export default function Dashboard({ transactions }: Props) {
  const income = transactions.filter(t => t.type === 'income').reduce((s, t) => s + t.amount, 0);
  const expense = transactions.filter(t => t.type === 'expense').reduce((s, t) => s + t.amount, 0);
  const balance = income - expense;

  // Monthly bar - last 6 months
  const monthlyMap: Record<string, { income: number; expense: number }> = {};
  const now = new Date();
  for (let i = 5; i >= 0; i--) {
    const d = new Date(now.getFullYear(), now.getMonth() - i, 1);
    const key = d.toLocaleString('id-ID', { month: 'short' });
    monthlyMap[key] = { income: 0, expense: 0 };
  }
  transactions.forEach(t => {
    const d = new Date(t.date);
    const key = d.toLocaleString('id-ID', { month: 'short' });
    if (monthlyMap[key]) monthlyMap[key][t.type] += t.amount;
  });
  const barData = Object.entries(monthlyMap).map(([name, v]) => ({ name, ...v }));

  // Expense pie
  const catMap: Record<string, number> = {};
  transactions.filter(t => t.type === 'expense').forEach(t => {
    catMap[t.category] = (catMap[t.category] || 0) + t.amount;
  });
  const pieData = Object.entries(catMap)
    .map(([name, value]) => ({ name, value }))
    .sort((a, b) => b.value - a.value)
    .slice(0, 8);

  return (
    <div className="space-y-6">
      {/* Summary cards */}
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
        <SummaryCard
          label="Total Saldo"
          value={balance}
          icon={<Wallet size={18} />}
          accent={balance >= 0 ? '#f59e0b' : '#ef4444'}
          shadowColor={balance >= 0 ? 'rgba(245,158,11,0.15)' : 'rgba(239,68,68,0.15)'}
        />
        <SummaryCard
          label="Total Pemasukan"
          value={income}
          icon={<ArrowUpRight size={18} />}
          accent="#10b981"
          shadowColor="rgba(16,185,129,0.12)"
        />
        <SummaryCard
          label="Total Pengeluaran"
          value={expense}
          icon={<ArrowDownRight size={18} />}
          accent="#ef4444"
          shadowColor="rgba(239,68,68,0.12)"
        />
      </div>

      {transactions.length === 0 ? (
        <div
          className="rounded-2xl py-20 text-center text-sm"
          style={{ border: '2px dashed #e2e0dc', color: '#9ca3af' }}
        >
          <p className="text-base font-medium" style={{ color: '#6b7280' }}>Belum ada transaksi</p>
          <p className="mt-1">Tambah transaksi pertama untuk melihat laporan</p>
        </div>
      ) : (
        <div className="grid grid-cols-1 gap-5 lg:grid-cols-5">
          {/* Bar chart - wider */}
          <div
            className="lg:col-span-3 rounded-2xl bg-white p-6"
            style={{ boxShadow: '0 2px 8px rgba(15,32,39,0.06), 0 12px 28px rgba(15,32,39,0.04)' }}
          >
            <p className="mb-1 text-xs font-semibold tracking-widest uppercase" style={{ color: '#9ca3af' }}>
              Arus Kas
            </p>
            <p className="mb-5 text-sm font-medium" style={{ color: '#374151' }}>6 Bulan Terakhir</p>
            <ResponsiveContainer width="100%" height={220}>
              <BarChart data={barData} barCategoryGap="35%">
                <XAxis dataKey="name" tick={{ fontSize: 11, fill: '#9ca3af' }} axisLine={false} tickLine={false} />
                <YAxis
                  tickFormatter={v => `${(v / 1000).toFixed(0)}k`}
                  tick={{ fontSize: 10, fill: '#9ca3af' }}
                  axisLine={false}
                  tickLine={false}
                />
                <Tooltip
                  formatter={(v) => formatRupiah(Number(v))}
                  contentStyle={{
                    borderRadius: '12px',
                    border: 'none',
                    boxShadow: '0 8px 24px rgba(0,0,0,0.12)',
                    fontSize: '12px',
                    fontFamily: 'Outfit, sans-serif',
                  }}
                />
                <Bar dataKey="income" name="Pemasukan" fill="#10b981" radius={[5, 5, 0, 0]} />
                <Bar dataKey="expense" name="Pengeluaran" fill="#f87171" radius={[5, 5, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>

          {/* Pie chart - narrower */}
          {pieData.length > 0 && (
            <div
              className="lg:col-span-2 rounded-2xl bg-white p-6"
              style={{ boxShadow: '0 2px 8px rgba(15,32,39,0.06), 0 12px 28px rgba(15,32,39,0.04)' }}
            >
              <p className="mb-1 text-xs font-semibold tracking-widest uppercase" style={{ color: '#9ca3af' }}>
                Distribusi
              </p>
              <p className="mb-4 text-sm font-medium" style={{ color: '#374151' }}>Pengeluaran per Kategori</p>
              <ResponsiveContainer width="100%" height={220}>
                <PieChart>
                  <Pie
                    data={pieData}
                    dataKey="value"
                    nameKey="name"
                    cx="50%"
                    cy="45%"
                    outerRadius={72}
                    innerRadius={36}
                    paddingAngle={2}
                  >
                    {pieData.map((_, i) => <Cell key={i} fill={PIE_COLORS[i % PIE_COLORS.length]} />)}
                  </Pie>
                  <Tooltip
                    formatter={(v) => formatRupiah(Number(v))}
                    contentStyle={{
                      borderRadius: '12px',
                      border: 'none',
                      boxShadow: '0 8px 24px rgba(0,0,0,0.12)',
                      fontSize: '11px',
                      fontFamily: 'Outfit, sans-serif',
                    }}
                  />
                  <Legend iconType="circle" iconSize={8} wrapperStyle={{ fontSize: '11px', paddingTop: '8px' }} />
                </PieChart>
              </ResponsiveContainer>
            </div>
          )}
        </div>
      )}
    </div>
  );
}

function SummaryCard({
  label, value, icon, accent, shadowColor,
}: {
  label: string; value: number; icon: React.ReactNode; accent: string; shadowColor: string;
}) {
  return (
    <div
      className="rounded-2xl bg-white p-5 transition-transform duration-200 hover:-translate-y-0.5"
      style={{ boxShadow: `0 2px 8px ${shadowColor}, 0 16px 32px ${shadowColor}` }}
    >
      <div className="flex items-start justify-between">
        <p className="text-xs font-medium tracking-wide" style={{ color: '#9ca3af' }}>{label}</p>
        <div
          className="flex h-8 w-8 items-center justify-center rounded-xl"
          style={{ background: `${accent}20`, color: accent }}
        >
          {icon}
        </div>
      </div>
      <p
        className="mt-3 text-2xl font-semibold leading-none tracking-tight"
        style={{ color: value < 0 ? '#ef4444' : '#111827' }}
      >
        {formatRupiah(value)}
      </p>
      <div className="mt-4 h-0.5 rounded-full" style={{ background: accent, width: '28px' }} />
    </div>
  );
}
