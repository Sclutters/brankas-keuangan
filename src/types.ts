export type TransactionType = 'income' | 'expense';

export const CATEGORIES = {
  income: ['Gaji', 'Freelance', 'Investasi', 'Bonus', 'Lainnya'],
  expense: ['Makanan', 'Transportasi', 'Belanja', 'Kesehatan', 'Hiburan', 'Tagihan', 'Pendidikan', 'Lainnya'],
} as const;

export interface Transaction {
  id: string;
  type: TransactionType;
  amount: number;
  category: string;
  date: string; // ISO date string YYYY-MM-DD
  note: string;
}
