export type TransactionType = 'income' | 'expense';

export interface Transaction {
  id: string;
  date: string;
  title: string;
  amount: number;
  category: string;
  type: TransactionType;
}

export const generateMockTransactions = (): Transaction[] => {
  const categoriesActivity = ['Salary', 'Freelance', 'Investment', 'Other Income'];
  const categoriesExpense = ['Housing', 'Food', 'Transportation', 'Utilities', 'Entertainment', 'Healthcare', 'Shopping'];

  const transactions: Transaction[] = [];
  const now = new Date();
  
  for (let i = 0; i < 50; i++) {
    const isIncome = Math.random() > 0.7;
    const type: TransactionType = isIncome ? 'income' : 'expense';
    const categoryArray = isIncome ? categoriesActivity : categoriesExpense;
    const category = categoryArray[Math.floor(Math.random() * categoryArray.length)];
    
    let amount = isIncome 
      ? Math.floor(Math.random() * 4000) + 500 
      : Math.floor(Math.random() * 200) + 10;
      
    if (!isIncome && category === 'Housing') amount = Math.floor(Math.random() * 1000) + 800;
    
    const randomDaysAgo = Math.floor(Math.random() * 90);
    const date = new Date(now.getTime() - randomDaysAgo * 24 * 60 * 60 * 1000);
    
    transactions.push({
      id: `tx-${Math.random().toString(36).substring(2, 9)}`,
      date: date.toISOString().split('T')[0],
      title: `${category} ${isIncome ? 'Deposit' : 'Payment'}`,
      amount,
      category,
      type
    });
  }
  
  return transactions.sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime());
};

export const defaultTransactions = generateMockTransactions();
