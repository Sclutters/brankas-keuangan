import { useState, useEffect } from 'react';
import type { Transaction } from './types';

const KEY = 'brankas_transactions';

function load(): Transaction[] {
  try {
    return JSON.parse(localStorage.getItem(KEY) || '[]');
  } catch {
    return [];
  }
}

function save(txs: Transaction[]) {
  localStorage.setItem(KEY, JSON.stringify(txs));
}

export function useTransactions() {
  const [transactions, setTransactions] = useState<Transaction[]>(load);

  useEffect(() => {
    save(transactions);
  }, [transactions]);

  function add(tx: Omit<Transaction, 'id'>) {
    setTransactions(prev => [{ ...tx, id: crypto.randomUUID() }, ...prev]);
  }

  function update(tx: Transaction) {
    setTransactions(prev => prev.map(t => (t.id === tx.id ? tx : t)));
  }

  function remove(id: string) {
    setTransactions(prev => prev.filter(t => t.id !== id));
  }

  return { transactions, add, update, remove };
}
