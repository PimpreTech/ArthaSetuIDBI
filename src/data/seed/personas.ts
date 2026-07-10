import type {
  Customer, Account, Transaction, Investment, Goal,
  Recommendation, Notification, RiskProfile, UserSettings, WellnessScore,
} from '../../lib/types/index';

export interface PersonaSummary {
  id: string;
  name: string;
  age: number;
  occupation: string;
  city: string;
  segment: 'mass' | 'affluent' | 'hni';
  description: string;
  avatarEmoji: string;
}

export interface PersonaData {
  customer: Customer;
  accounts: Account[];
  transactions: Transaction[];
  investments: Investment[];
  goals: Goal[];
  recommendations: Recommendation[];
  notifications: Notification[];
  riskProfile: RiskProfile;
  settings: UserSettings;
}

export const ALL_PERSONAS: PersonaSummary[] = [
  { id: 'rohan', name: 'Rohan Sharma', age: 24, occupation: 'Software Engineer', city: 'Pune', segment: 'mass', description: 'Impulsive spender, zero investments, new to finance', avatarEmoji: '👨‍💻' },
  { id: 'ananya', name: 'Ananya Mehta', age: 32, occupation: 'Marketing Manager', city: 'Bangalore', segment: 'affluent', description: 'Disciplined saver with scattered SIPs across platforms', avatarEmoji: '👩‍💼' },
  { id: 'vikram', name: 'Vikram Patel', age: 45, occupation: 'Textile Trader', city: 'Surat', segment: 'affluent', description: 'Business owner with irregular cash flow, FD-heavy', avatarEmoji: '👨‍💼' },
  { id: 'meera', name: 'Meera Devi', age: 63, occupation: 'Retired Govt. Employee', city: 'Lucknow', segment: 'mass', description: 'Retired, capital preservation focus, pension/FD income', avatarEmoji: '👵' },
  { id: 'priya', name: 'Dr. Priya Rajan', age: 29, occupation: 'Doctor', city: 'Chennai', segment: 'affluent', description: 'High income but under-invested, research-oriented', avatarEmoji: '👩‍⚕️' },
  { id: 'karan', name: 'Karan Singh', age: 21, occupation: 'College Intern', city: 'Jaipur', segment: 'mass', description: 'First-time investor, minimal history, needs education', avatarEmoji: '🧑‍🎓' },
  { id: 'arjun', name: 'Arjun Kapoor', age: 52, occupation: 'Company Director', city: 'Mumbai', segment: 'hni', description: 'HNI with diversified portfolio, sophisticated investor', avatarEmoji: '🏢' },
];

// ──────────────────────────────────────────────
// ROHAN — 24, Software Engineer, Pune
// ──────────────────────────────────────────────
const rohanCustomer: Customer = {
  customerId: 'rohan', name: 'Rohan Sharma', dob: '2002-03-15', panMasked: 'XXXXX4521R',
  email: 'rohan.sharma@email.com', phone: '+91-98765XXXXX', kycStatus: 'verified',
  segment: 'mass', onboardingCompletedAt: '2026-01-10T10:00:00Z',
  communicationTonePreference: 'casual', assignedRmId: null,
};

const rohanAccounts: Account[] = [
  { accountId: 'acc_r1', customerId: 'rohan', type: 'savings', balance: 23450, currency: 'INR', openedDate: '2023-06-01', bankName: 'IDBI Bank', accountNumber: 'XXXX XXXX 3421' },
];

const rohanTransactions: Transaction[] = [
  // Salary credits
  { transactionId: 'txn_r001', customerId: 'rohan', accountId: 'acc_r1', date: '2026-01-01', amount: 45000, direction: 'credit', category: 'salary', merchant: 'TechCorp India', description: 'Salary January', isAnomalyFlagged: false, recategorizedByUser: false },
  { transactionId: 'txn_r002', customerId: 'rohan', accountId: 'acc_r1', date: '2026-02-01', amount: 45000, direction: 'credit', category: 'salary', merchant: 'TechCorp India', description: 'Salary February', isAnomalyFlagged: false, recategorizedByUser: false },
  { transactionId: 'txn_r003', customerId: 'rohan', accountId: 'acc_r1', date: '2026-03-01', amount: 45000, direction: 'credit', category: 'salary', merchant: 'TechCorp India', description: 'Salary March', isAnomalyFlagged: false, recategorizedByUser: false },
  { transactionId: 'txn_r004', customerId: 'rohan', accountId: 'acc_r1', date: '2026-04-01', amount: 45000, direction: 'credit', category: 'salary', merchant: 'TechCorp India', description: 'Salary April', isAnomalyFlagged: false, recategorizedByUser: false },
  { transactionId: 'txn_r005', customerId: 'rohan', accountId: 'acc_r1', date: '2026-05-01', amount: 45000, direction: 'credit', category: 'salary', merchant: 'TechCorp India', description: 'Salary May', isAnomalyFlagged: false, recategorizedByUser: false },
  { transactionId: 'txn_r006', customerId: 'rohan', accountId: 'acc_r1', date: '2026-06-01', amount: 45000, direction: 'credit', category: 'salary', merchant: 'TechCorp India', description: 'Salary June', isAnomalyFlagged: false, recategorizedByUser: false },
  // Rent
  { transactionId: 'txn_r010', customerId: 'rohan', accountId: 'acc_r1', date: '2026-01-05', amount: 12000, direction: 'debit', category: 'rent', merchant: 'Landlord', description: 'Monthly rent', isAnomalyFlagged: false, recategorizedByUser: false },
  { transactionId: 'txn_r011', customerId: 'rohan', accountId: 'acc_r1', date: '2026-02-05', amount: 12000, direction: 'debit', category: 'rent', merchant: 'Landlord', description: 'Monthly rent', isAnomalyFlagged: false, recategorizedByUser: false },
  { transactionId: 'txn_r012', customerId: 'rohan', accountId: 'acc_r1', date: '2026-03-05', amount: 12000, direction: 'debit', category: 'rent', merchant: 'Landlord', description: 'Monthly rent', isAnomalyFlagged: false, recategorizedByUser: false },
  { transactionId: 'txn_r013', customerId: 'rohan', accountId: 'acc_r1', date: '2026-04-05', amount: 12000, direction: 'debit', category: 'rent', merchant: 'Landlord', description: 'Monthly rent', isAnomalyFlagged: false, recategorizedByUser: false },
  { transactionId: 'txn_r014', customerId: 'rohan', accountId: 'acc_r1', date: '2026-05-05', amount: 12000, direction: 'debit', category: 'rent', merchant: 'Landlord', description: 'Monthly rent', isAnomalyFlagged: false, recategorizedByUser: false },
  { transactionId: 'txn_r015', customerId: 'rohan', accountId: 'acc_r1', date: '2026-06-05', amount: 12000, direction: 'debit', category: 'rent', merchant: 'Landlord', description: 'Monthly rent', isAnomalyFlagged: false, recategorizedByUser: false },
  // Food delivery (impulsive! - high and growing)
  { transactionId: 'txn_r020', customerId: 'rohan', accountId: 'acc_r1', date: '2026-01-03', amount: 450, direction: 'debit', category: 'food_delivery', merchant: 'Swiggy', description: 'Food order', isAnomalyFlagged: false, recategorizedByUser: false },
  { transactionId: 'txn_r021', customerId: 'rohan', accountId: 'acc_r1', date: '2026-01-07', amount: 620, direction: 'debit', category: 'food_delivery', merchant: 'Zomato', description: 'Food order', isAnomalyFlagged: false, recategorizedByUser: false },
  { transactionId: 'txn_r022', customerId: 'rohan', accountId: 'acc_r1', date: '2026-01-12', amount: 380, direction: 'debit', category: 'food_delivery', merchant: 'Swiggy', description: 'Late night snacks', isAnomalyFlagged: false, recategorizedByUser: false },
  { transactionId: 'txn_r023', customerId: 'rohan', accountId: 'acc_r1', date: '2026-01-18', amount: 890, direction: 'debit', category: 'food_delivery', merchant: 'Zomato', description: 'Weekend feast', isAnomalyFlagged: false, recategorizedByUser: false },
  { transactionId: 'txn_r024', customerId: 'rohan', accountId: 'acc_r1', date: '2026-01-25', amount: 520, direction: 'debit', category: 'food_delivery', merchant: 'Swiggy', description: 'Food order', isAnomalyFlagged: false, recategorizedByUser: false },
  { transactionId: 'txn_r025', customerId: 'rohan', accountId: 'acc_r1', date: '2026-02-02', amount: 680, direction: 'debit', category: 'food_delivery', merchant: 'Swiggy', description: 'Food order', isAnomalyFlagged: false, recategorizedByUser: false },
  { transactionId: 'txn_r026', customerId: 'rohan', accountId: 'acc_r1', date: '2026-02-08', amount: 950, direction: 'debit', category: 'food_delivery', merchant: 'Zomato', description: 'Party order', isAnomalyFlagged: false, recategorizedByUser: false },
  { transactionId: 'txn_r027', customerId: 'rohan', accountId: 'acc_r1', date: '2026-02-14', amount: 1200, direction: 'debit', category: 'food_delivery', merchant: 'Swiggy', description: 'Valentines dinner', isAnomalyFlagged: false, recategorizedByUser: false },
  { transactionId: 'txn_r028', customerId: 'rohan', accountId: 'acc_r1', date: '2026-02-20', amount: 430, direction: 'debit', category: 'food_delivery', merchant: 'Zomato', description: 'Food order', isAnomalyFlagged: false, recategorizedByUser: false },
  { transactionId: 'txn_r029', customerId: 'rohan', accountId: 'acc_r1', date: '2026-03-03', amount: 780, direction: 'debit', category: 'food_delivery', merchant: 'Swiggy', description: 'Food order', isAnomalyFlagged: false, recategorizedByUser: false },
  { transactionId: 'txn_r030', customerId: 'rohan', accountId: 'acc_r1', date: '2026-03-10', amount: 560, direction: 'debit', category: 'food_delivery', merchant: 'Zomato', description: 'Food order', isAnomalyFlagged: false, recategorizedByUser: false },
  { transactionId: 'txn_r031', customerId: 'rohan', accountId: 'acc_r1', date: '2026-03-18', amount: 890, direction: 'debit', category: 'food_delivery', merchant: 'Swiggy', description: 'Weekend binge', isAnomalyFlagged: false, recategorizedByUser: false },
  { transactionId: 'txn_r032', customerId: 'rohan', accountId: 'acc_r1', date: '2026-04-04', amount: 1100, direction: 'debit', category: 'food_delivery', merchant: 'Zomato', description: 'Team treat', isAnomalyFlagged: true, recategorizedByUser: false },
  { transactionId: 'txn_r033', customerId: 'rohan', accountId: 'acc_r1', date: '2026-04-15', amount: 650, direction: 'debit', category: 'food_delivery', merchant: 'Swiggy', description: 'Food order', isAnomalyFlagged: false, recategorizedByUser: false },
  { transactionId: 'txn_r034', customerId: 'rohan', accountId: 'acc_r1', date: '2026-04-22', amount: 920, direction: 'debit', category: 'food_delivery', merchant: 'Zomato', description: 'Birthday party', isAnomalyFlagged: false, recategorizedByUser: false },
  { transactionId: 'txn_r035', customerId: 'rohan', accountId: 'acc_r1', date: '2026-05-05', amount: 1500, direction: 'debit', category: 'food_delivery', merchant: 'Swiggy', description: 'House party food', isAnomalyFlagged: true, recategorizedByUser: false },
  { transactionId: 'txn_r036', customerId: 'rohan', accountId: 'acc_r1', date: '2026-05-12', amount: 780, direction: 'debit', category: 'food_delivery', merchant: 'Zomato', description: 'Food order', isAnomalyFlagged: false, recategorizedByUser: false },
  { transactionId: 'txn_r037', customerId: 'rohan', accountId: 'acc_r1', date: '2026-05-20', amount: 920, direction: 'debit', category: 'food_delivery', merchant: 'Swiggy', description: 'Food order', isAnomalyFlagged: false, recategorizedByUser: false },
  { transactionId: 'txn_r038', customerId: 'rohan', accountId: 'acc_r1', date: '2026-06-02', amount: 1350, direction: 'debit', category: 'food_delivery', merchant: 'Zomato', description: 'Dinner party', isAnomalyFlagged: true, recategorizedByUser: false },
  { transactionId: 'txn_r039', customerId: 'rohan', accountId: 'acc_r1', date: '2026-06-15', amount: 680, direction: 'debit', category: 'food_delivery', merchant: 'Swiggy', description: 'Food order', isAnomalyFlagged: false, recategorizedByUser: false },
  // Entertainment
  { transactionId: 'txn_r040', customerId: 'rohan', accountId: 'acc_r1', date: '2026-01-10', amount: 2500, direction: 'debit', category: 'entertainment', merchant: 'BookMyShow', description: 'Movie + snacks', isAnomalyFlagged: false, recategorizedByUser: false },
  { transactionId: 'txn_r041', customerId: 'rohan', accountId: 'acc_r1', date: '2026-02-15', amount: 3200, direction: 'debit', category: 'entertainment', merchant: 'BookMyShow', description: 'Concert tickets', isAnomalyFlagged: false, recategorizedByUser: false },
  { transactionId: 'txn_r042', customerId: 'rohan', accountId: 'acc_r1', date: '2026-03-22', amount: 1800, direction: 'debit', category: 'entertainment', merchant: 'PVR Cinemas', description: 'Movie outing', isAnomalyFlagged: false, recategorizedByUser: false },
  { transactionId: 'txn_r043', customerId: 'rohan', accountId: 'acc_r1', date: '2026-04-08', amount: 4500, direction: 'debit', category: 'entertainment', merchant: 'Steam', description: 'Gaming purchase', isAnomalyFlagged: true, recategorizedByUser: false },
  { transactionId: 'txn_r044', customerId: 'rohan', accountId: 'acc_r1', date: '2026-05-18', amount: 2100, direction: 'debit', category: 'entertainment', merchant: 'BookMyShow', description: 'Weekend movie', isAnomalyFlagged: false, recategorizedByUser: false },
  { transactionId: 'txn_r045', customerId: 'rohan', accountId: 'acc_r1', date: '2026-06-10', amount: 3800, direction: 'debit', category: 'entertainment', merchant: 'Wonderla', description: 'Amusement park', isAnomalyFlagged: false, recategorizedByUser: false },
  // Shopping
  { transactionId: 'txn_r046', customerId: 'rohan', accountId: 'acc_r1', date: '2026-01-20', amount: 4500, direction: 'debit', category: 'shopping', merchant: 'Amazon India', description: 'Headphones', isAnomalyFlagged: false, recategorizedByUser: false },
  { transactionId: 'txn_r047', customerId: 'rohan', accountId: 'acc_r1', date: '2026-02-25', amount: 8500, direction: 'debit', category: 'shopping', merchant: 'Flipkart', description: 'Shoes & clothing', isAnomalyFlagged: true, recategorizedByUser: false },
  { transactionId: 'txn_r048', customerId: 'rohan', accountId: 'acc_r1', date: '2026-04-12', amount: 15000, direction: 'debit', category: 'shopping', merchant: 'Croma', description: 'Smart watch', isAnomalyFlagged: true, recategorizedByUser: false },
  { transactionId: 'txn_r049', customerId: 'rohan', accountId: 'acc_r1', date: '2026-06-08', amount: 6200, direction: 'debit', category: 'shopping', merchant: 'Myntra', description: 'Sale shopping', isAnomalyFlagged: false, recategorizedByUser: false },
  // Subscriptions
  { transactionId: 'txn_r050', customerId: 'rohan', accountId: 'acc_r1', date: '2026-01-15', amount: 649, direction: 'debit', category: 'subscriptions', merchant: 'Netflix', description: 'Monthly subscription', isAnomalyFlagged: false, recategorizedByUser: false },
  { transactionId: 'txn_r051', customerId: 'rohan', accountId: 'acc_r1', date: '2026-01-15', amount: 119, direction: 'debit', category: 'subscriptions', merchant: 'Spotify', description: 'Music subscription', isAnomalyFlagged: false, recategorizedByUser: false },
  { transactionId: 'txn_r052', customerId: 'rohan', accountId: 'acc_r1', date: '2026-01-15', amount: 299, direction: 'debit', category: 'subscriptions', merchant: 'Jio', description: 'Mobile recharge', isAnomalyFlagged: false, recategorizedByUser: false },
  { transactionId: 'txn_r053', customerId: 'rohan', accountId: 'acc_r1', date: '2026-02-15', amount: 649, direction: 'debit', category: 'subscriptions', merchant: 'Netflix', description: 'Monthly subscription', isAnomalyFlagged: false, recategorizedByUser: false },
  { transactionId: 'txn_r054', customerId: 'rohan', accountId: 'acc_r1', date: '2026-03-15', amount: 649, direction: 'debit', category: 'subscriptions', merchant: 'Netflix', description: 'Monthly subscription', isAnomalyFlagged: false, recategorizedByUser: false },
  { transactionId: 'txn_r055', customerId: 'rohan', accountId: 'acc_r1', date: '2026-04-15', amount: 649, direction: 'debit', category: 'subscriptions', merchant: 'Netflix', description: 'Monthly subscription', isAnomalyFlagged: false, recategorizedByUser: false },
  { transactionId: 'txn_r056', customerId: 'rohan', accountId: 'acc_r1', date: '2026-05-15', amount: 649, direction: 'debit', category: 'subscriptions', merchant: 'Netflix', description: 'Monthly subscription', isAnomalyFlagged: false, recategorizedByUser: false },
  { transactionId: 'txn_r057', customerId: 'rohan', accountId: 'acc_r1', date: '2026-06-15', amount: 649, direction: 'debit', category: 'subscriptions', merchant: 'Netflix', description: 'Monthly subscription', isAnomalyFlagged: false, recategorizedByUser: false },
  // Utilities
  { transactionId: 'txn_r058', customerId: 'rohan', accountId: 'acc_r1', date: '2026-01-08', amount: 1800, direction: 'debit', category: 'utilities', merchant: 'MSEB', description: 'Electricity bill', isAnomalyFlagged: false, recategorizedByUser: false },
  { transactionId: 'txn_r059', customerId: 'rohan', accountId: 'acc_r1', date: '2026-02-08', amount: 1650, direction: 'debit', category: 'utilities', merchant: 'MSEB', description: 'Electricity bill', isAnomalyFlagged: false, recategorizedByUser: false },
  { transactionId: 'txn_r060', customerId: 'rohan', accountId: 'acc_r1', date: '2026-03-08', amount: 2100, direction: 'debit', category: 'utilities', merchant: 'MSEB', description: 'Electricity bill', isAnomalyFlagged: false, recategorizedByUser: false },
  { transactionId: 'txn_r061', customerId: 'rohan', accountId: 'acc_r1', date: '2026-04-08', amount: 2400, direction: 'debit', category: 'utilities', merchant: 'MSEB', description: 'Electricity bill', isAnomalyFlagged: false, recategorizedByUser: false },
  { transactionId: 'txn_r062', customerId: 'rohan', accountId: 'acc_r1', date: '2026-05-08', amount: 2800, direction: 'debit', category: 'utilities', merchant: 'MSEB', description: 'Electricity bill - summer', isAnomalyFlagged: false, recategorizedByUser: false },
  { transactionId: 'txn_r063', customerId: 'rohan', accountId: 'acc_r1', date: '2026-06-08', amount: 3100, direction: 'debit', category: 'utilities', merchant: 'MSEB', description: 'Electricity bill - AC season', isAnomalyFlagged: true, recategorizedByUser: false },
  // Transportation
  { transactionId: 'txn_r064', customerId: 'rohan', accountId: 'acc_r1', date: '2026-01-06', amount: 450, direction: 'debit', category: 'transportation', merchant: 'Uber India', description: 'Cab ride', isAnomalyFlagged: false, recategorizedByUser: false },
  { transactionId: 'txn_r065', customerId: 'rohan', accountId: 'acc_r1', date: '2026-02-10', amount: 380, direction: 'debit', category: 'transportation', merchant: 'Ola', description: 'Cab ride', isAnomalyFlagged: false, recategorizedByUser: false },
  { transactionId: 'txn_r066', customerId: 'rohan', accountId: 'acc_r1', date: '2026-03-15', amount: 520, direction: 'debit', category: 'transportation', merchant: 'Uber India', description: 'Airport ride', isAnomalyFlagged: false, recategorizedByUser: false },
  { transactionId: 'txn_r067', customerId: 'rohan', accountId: 'acc_r1', date: '2026-04-20', amount: 290, direction: 'debit', category: 'transportation', merchant: 'Rapido', description: 'Bike ride', isAnomalyFlagged: false, recategorizedByUser: false },
  { transactionId: 'txn_r068', customerId: 'rohan', accountId: 'acc_r1', date: '2026-05-08', amount: 610, direction: 'debit', category: 'transportation', merchant: 'Ola', description: 'Late night cab', isAnomalyFlagged: false, recategorizedByUser: false },
  // Groceries
  { transactionId: 'txn_r069', customerId: 'rohan', accountId: 'acc_r1', date: '2026-01-12', amount: 2300, direction: 'debit', category: 'groceries', merchant: 'BigBasket', description: 'Monthly groceries', isAnomalyFlagged: false, recategorizedByUser: false },
  { transactionId: 'txn_r070', customerId: 'rohan', accountId: 'acc_r1', date: '2026-02-12', amount: 1800, direction: 'debit', category: 'groceries', merchant: 'Blinkit', description: 'Groceries', isAnomalyFlagged: false, recategorizedByUser: false },
  { transactionId: 'txn_r071', customerId: 'rohan', accountId: 'acc_r1', date: '2026-03-12', amount: 2100, direction: 'debit', category: 'groceries', merchant: 'BigBasket', description: 'Monthly groceries', isAnomalyFlagged: false, recategorizedByUser: false },
  { transactionId: 'txn_r072', customerId: 'rohan', accountId: 'acc_r1', date: '2026-04-12', amount: 2500, direction: 'debit', category: 'groceries', merchant: 'Zepto', description: 'Groceries', isAnomalyFlagged: false, recategorizedByUser: false },
  { transactionId: 'txn_r073', customerId: 'rohan', accountId: 'acc_r1', date: '2026-05-12', amount: 1950, direction: 'debit', category: 'groceries', merchant: 'BigBasket', description: 'Monthly groceries', isAnomalyFlagged: false, recategorizedByUser: false },
  { transactionId: 'txn_r074', customerId: 'rohan', accountId: 'acc_r1', date: '2026-06-12', amount: 2200, direction: 'debit', category: 'groceries', merchant: 'Blinkit', description: 'Groceries', isAnomalyFlagged: false, recategorizedByUser: false },
];

const rohanGoals: Goal[] = [
  {
    goalId: 'goal_r1', customerId: 'rohan', name: 'Emergency Fund', category: 'emergency',
    targetAmount: 135000, targetDate: '2027-06-01', currentAmount: 23450,
    requiredMonthlyContribution: 9296, suggestedAllocation: { equity: 0, debt: 80, gold: 0, cash: 20 },
    probabilityOfSuccess: 25, status: 'active', priorityRank: 1,
    createdAt: '2026-01-10T10:00:00Z', planLastRecalculatedAt: '2026-06-01T00:00:00Z',
    milestones: [
      { percentage: 25, label: '25% funded', reachedAt: null },
      { percentage: 50, label: 'Halfway there!', reachedAt: null },
      { percentage: 100, label: 'Goal achieved!', reachedAt: null },
    ],
    contributions: [
      { date: '2026-01-15', amount: 5000 }, { date: '2026-02-15', amount: 3000 },
      { date: '2026-03-15', amount: 0 }, { date: '2026-04-15', amount: 2000 },
    ],
  },
  {
    goalId: 'goal_r2', customerId: 'rohan', name: 'New Bike', category: 'vehicle',
    targetAmount: 150000, targetDate: '2027-12-01', currentAmount: 0,
    requiredMonthlyContribution: 7800, suggestedAllocation: { equity: 30, debt: 60, gold: 0, cash: 10 },
    probabilityOfSuccess: 0, status: 'active', priorityRank: 2,
    createdAt: '2026-01-10T10:05:00Z', planLastRecalculatedAt: '2026-06-01T00:00:00Z',
    milestones: [
      { percentage: 25, label: 'Down payment ready', reachedAt: null },
      { percentage: 50, label: 'Halfway there!', reachedAt: null },
      { percentage: 100, label: 'Ride time! 🏍️', reachedAt: null },
    ],
    contributions: [],
  },
];

const rohanRiskProfile: RiskProfile = {
  profileId: 'rp_rohan', customerId: 'rohan', statedRiskLevel: 'high',
  revealedRiskSignals: [
    { type: 'spending_pattern', description: 'High impulsive spending suggests lower actual risk tolerance than stated', detectedAt: '2026-03-01', impact: 'decreases' },
  ],
  currentEffectiveLevel: 'moderate', lastAssessedAt: '2026-01-10T10:00:00Z',
  assessmentTrigger: 'onboarding',
  answers: [
    { questionId: 'rq1', question: 'Portfolio drops 15%', selectedOption: 'Invest more to take advantage of lower prices', riskWeight: 5 },
    { questionId: 'rq2', question: 'Bonus of ₹5L', selectedOption: 'Put most of it into equity markets for high growth', riskWeight: 5 },
    { questionId: 'rq3', question: '±20% fluctuation', selectedOption: 'Completely fine', riskWeight: 5 },
    { questionId: 'rq4', question: 'Investment horizon', selectedOption: 'More than 10 years', riskWeight: 5 },
    { questionId: 'rq5', question: 'Financial situation', selectedOption: 'Living paycheck to paycheck', riskWeight: 1 },
  ],
};

const rohanRecommendations: Recommendation[] = [
  {
    recommendationId: 'rec_r1', customerId: 'rohan', module: 'savings_optimizer', type: 'spending_alert',
    title: 'Your food delivery spending is 42% above average',
    signals: ['food_delivery_spend:high', 'month_over_month:+22%'],
    reasoningChain: { signals: [{ name: 'Food Delivery Monthly', value: '₹3,200 avg vs ₹2,250 baseline' }], steps: ['Current month food delivery exceeds baseline + 1.5×stdev', 'Redirecting ₹2,000/month funds emergency goal 4 months sooner'], conclusion: 'Reduce food delivery to fund emergency goal faster' },
    confidenceScore: 85, confidenceBand: 'high',
    narrativeText: 'You\'re spending ₹3,200/month on food delivery — 42% more than your 3-month average. Redirecting just ₹2,000 of this would fund your Emergency Fund goal 4 months sooner.',
    status: 'new', createdAt: '2026-06-15T08:00:00Z', expiresAt: '2026-07-15T08:00:00Z', priority: 90,
    actionLabel: 'See savings plan', actionRoute: '/goals/goal_r1',
  },
  {
    recommendationId: 'rec_r2', customerId: 'rohan', module: 'emergency_fund', type: 'emergency_fund_gap',
    title: 'You need an emergency fund — you have less than 1 month of expenses saved',
    signals: ['emergency_fund_coverage:0.7_months', 'employment:salaried'],
    reasoningChain: { signals: [{ name: 'Current savings', value: '₹23,450' }, { name: 'Monthly expenses', value: '~₹33,000' }], steps: ['Current savings cover < 1 month of expenses', 'Recommended minimum: 3 months = ₹99,000'], conclusion: 'Emergency fund is critically underfunded' },
    confidenceScore: 95, confidenceBand: 'high',
    narrativeText: 'Your savings of ₹23,450 covers less than 1 month of your expenses. Building a 3-month emergency fund (₹1,35,000) should be your #1 financial priority.',
    status: 'new', createdAt: '2026-06-14T08:00:00Z', expiresAt: '2026-07-14T08:00:00Z', priority: 95,
    actionLabel: 'Start building', actionRoute: '/goals/goal_r1',
  },
  {
    recommendationId: 'rec_r3', customerId: 'rohan', module: 'risk_analyzer', type: 'risk_drift',
    title: 'Your stated risk profile may not match your actual behaviour',
    signals: ['stated_risk:high', 'revealed_risk:moderate', 'spending_volatility:high'],
    reasoningChain: { signals: [{ name: 'Stated risk', value: 'High (aggressive)' }, { name: 'Revealed risk', value: 'Moderate (spending patterns suggest lower tolerance)' }], steps: ['You marked yourself as aggressive investor', 'But your spending shows paycheck-to-paycheck pattern', 'Mismatch may lead to unsuitable investment advice'], conclusion: 'Consider retaking risk assessment' },
    confidenceScore: 72, confidenceBand: 'medium',
    narrativeText: 'You said you\'re an aggressive investor, but your spending pattern shows you\'re living paycheck-to-paycheck. We\'d recommend retaking the risk assessment to ensure your investment advice matches your real situation.',
    status: 'new', createdAt: '2026-06-13T08:00:00Z', expiresAt: '2026-07-13T08:00:00Z', priority: 80,
    actionLabel: 'Retake assessment', actionRoute: '/settings',
  },
];

const rohanNotifications: Notification[] = [
  { notificationId: 'notif_r1', customerId: 'rohan', category: 'spending', title: 'Food Delivery Alert', body: 'Your food delivery spend this month is ₹2,030 — already 42% above your average. Consider cooking at home!', linkedEntityRef: 'rec_r1', linkedRoute: '/insights', read: false, priority: 'high', createdAt: '2026-06-15T08:00:00Z' },
  { notificationId: 'notif_r2', customerId: 'rohan', category: 'goals', title: 'Emergency Fund Reminder', body: 'You haven\'t contributed to your Emergency Fund goal this month. Even ₹500 helps!', linkedEntityRef: 'goal_r1', linkedRoute: '/goals/goal_r1', read: false, priority: 'medium', createdAt: '2026-06-14T08:00:00Z' },
  { notificationId: 'notif_r3', customerId: 'rohan', category: 'system', title: 'Welcome to ArthaSetu! 🎉', body: 'Your AI-powered financial advisor is ready. Start by exploring your dashboard.', linkedEntityRef: null, linkedRoute: '/dashboard', read: true, priority: 'low', createdAt: '2026-01-10T10:00:00Z' },
  { notificationId: 'notif_r4', customerId: 'rohan', category: 'market', title: 'Markets Down 4% This Week', body: 'Nifty 50 fell 4.2% this week. Since you\'re not yet invested, this could be a good time to start with a small SIP.', linkedEntityRef: null, linkedRoute: '/investments', read: false, priority: 'medium', createdAt: '2026-06-12T09:00:00Z' },
  { notificationId: 'notif_r5', customerId: 'rohan', category: 'spending', title: 'Subscription Check', body: 'You have 3 active subscriptions totaling ₹1,067/month. Review if you\'re using all of them.', linkedEntityRef: null, linkedRoute: '/insights', read: true, priority: 'low', createdAt: '2026-06-10T08:00:00Z' },
];

const rohanSettings: UserSettings = {
  customerId: 'rohan', notificationFrequencyCap: 5, language: 'en',
  accessibilityMode: false, rmContactVisible: false, darkMode: false,
};

// ──────────────────────────────────────────────
// ANANYA — 32, Marketing Manager, Bangalore
// ──────────────────────────────────────────────
const ananyaCustomer: Customer = {
  customerId: 'ananya', name: 'Ananya Mehta', dob: '1994-07-22', panMasked: 'XXXXX8734A',
  email: 'ananya.mehta@email.com', phone: '+91-99887XXXXX', kycStatus: 'verified',
  segment: 'affluent', onboardingCompletedAt: '2025-11-15T10:00:00Z',
  communicationTonePreference: 'detailed', assignedRmId: null,
};

const ananyaAccounts: Account[] = [
  { accountId: 'acc_a1', customerId: 'ananya', type: 'savings', balance: 285000, currency: 'INR', openedDate: '2020-03-01', bankName: 'IDBI Bank', accountNumber: 'XXXX XXXX 7891' },
  { accountId: 'acc_a2', customerId: 'ananya', type: 'fd', balance: 500000, currency: 'INR', openedDate: '2025-06-01', bankName: 'IDBI Bank', accountNumber: 'XXXX XXXX 7892' },
];

const ananyaInvestments: Investment[] = [
  { investmentId: 'inv_a1', customerId: 'ananya', instrumentType: 'mutual_fund', instrumentName: 'IDBI Nifty 50 Index Fund', units: 245, currentValue: 182000, investedValue: 150000, purchaseDate: '2024-01-15', assetClass: 'equity', sipAmount: 5000, sipDay: 15 },
  { investmentId: 'inv_a2', customerId: 'ananya', instrumentType: 'mutual_fund', instrumentName: 'IDBI Flexi Cap Fund', units: 180, currentValue: 156000, investedValue: 120000, purchaseDate: '2024-06-10', assetClass: 'equity', sipAmount: 5000, sipDay: 10 },
  { investmentId: 'inv_a3', customerId: 'ananya', instrumentType: 'mutual_fund', instrumentName: 'IDBI Corporate Bond Fund', units: 420, currentValue: 108000, investedValue: 100000, purchaseDate: '2025-01-05', assetClass: 'debt', sipAmount: 3000, sipDay: 5 },
  { investmentId: 'inv_a4', customerId: 'ananya', instrumentType: 'ppf', instrumentName: 'PPF Account', units: 1, currentValue: 320000, investedValue: 300000, purchaseDate: '2021-04-01', assetClass: 'debt' },
  { investmentId: 'inv_a5', customerId: 'ananya', instrumentType: 'epf', instrumentName: 'Employee PF', units: 1, currentValue: 480000, investedValue: 420000, purchaseDate: '2019-06-01', assetClass: 'debt' },
  { investmentId: 'inv_a6', customerId: 'ananya', instrumentType: 'gold', instrumentName: 'IDBI Gold ETF', units: 15, currentValue: 95000, investedValue: 75000, purchaseDate: '2024-11-01', assetClass: 'gold' },
];

const ananyaGoals: Goal[] = [
  {
    goalId: 'goal_a1', customerId: 'ananya', name: 'Dream Home', category: 'home',
    targetAmount: 2500000, targetDate: '2031-06-01', currentAmount: 446000,
    requiredMonthlyContribution: 28500, suggestedAllocation: { equity: 50, debt: 35, gold: 10, cash: 5 },
    probabilityOfSuccess: 65, status: 'active', priorityRank: 1,
    createdAt: '2025-11-15T10:00:00Z', planLastRecalculatedAt: '2026-06-01T00:00:00Z',
    milestones: [
      { percentage: 10, label: 'Journey started!', reachedAt: '2025-12-15' },
      { percentage: 25, label: '25% down payment ready', reachedAt: null },
      { percentage: 50, label: 'Halfway home!', reachedAt: null },
      { percentage: 100, label: 'Home sweet home! 🏠', reachedAt: null },
    ],
    contributions: [
      { date: '2025-12-01', amount: 15000 }, { date: '2026-01-01', amount: 15000 },
      { date: '2026-02-01', amount: 15000 }, { date: '2026-03-01', amount: 15000 },
      { date: '2026-04-01', amount: 15000 }, { date: '2026-05-01', amount: 15000 },
      { date: '2026-06-01', amount: 15000 },
    ],
  },
  {
    goalId: 'goal_a2', customerId: 'ananya', name: 'Retirement at 55', category: 'retirement',
    targetAmount: 50000000, targetDate: '2049-07-22', currentAmount: 800000,
    requiredMonthlyContribution: 25000, suggestedAllocation: { equity: 65, debt: 25, gold: 10, cash: 0 },
    probabilityOfSuccess: 45, status: 'active', priorityRank: 2,
    createdAt: '2025-11-15T10:05:00Z', planLastRecalculatedAt: '2026-06-01T00:00:00Z',
    milestones: [
      { percentage: 5, label: 'First milestone', reachedAt: null },
      { percentage: 25, label: 'Quarter way', reachedAt: null },
      { percentage: 100, label: 'Freedom! 🎉', reachedAt: null },
    ],
    contributions: [
      { date: '2026-01-01', amount: 13000 }, { date: '2026-02-01', amount: 13000 },
      { date: '2026-03-01', amount: 13000 }, { date: '2026-04-01', amount: 13000 },
      { date: '2026-05-01', amount: 13000 }, { date: '2026-06-01', amount: 13000 },
    ],
  },
  {
    goalId: 'goal_a3', customerId: 'ananya', name: 'Emergency Fund', category: 'emergency',
    targetAmount: 360000, targetDate: '2026-12-01', currentAmount: 285000,
    requiredMonthlyContribution: 12500, suggestedAllocation: { equity: 0, debt: 80, gold: 0, cash: 20 },
    probabilityOfSuccess: 88, status: 'active', priorityRank: 3,
    createdAt: '2025-11-15T10:10:00Z', planLastRecalculatedAt: '2026-06-01T00:00:00Z',
    milestones: [
      { percentage: 50, label: 'Halfway there!', reachedAt: '2026-02-01' },
      { percentage: 75, label: '75% secured', reachedAt: '2026-04-15' },
      { percentage: 100, label: 'Fully funded! 🛡️', reachedAt: null },
    ],
    contributions: [
      { date: '2026-01-01', amount: 10000 }, { date: '2026-02-01', amount: 10000 },
      { date: '2026-03-01', amount: 10000 }, { date: '2026-04-01', amount: 10000 },
      { date: '2026-05-01', amount: 10000 }, { date: '2026-06-01', amount: 10000 },
    ],
  },
];

const ananyaTransactions: Transaction[] = [
  // Salary
  ...Array.from({ length: 6 }, (_, i) => ({
    transactionId: `txn_a${String(i + 1).padStart(3, '0')}`, customerId: 'ananya' as const, accountId: 'acc_a1',
    date: `2026-0${i + 1}-01`, amount: 120000, direction: 'credit' as const, category: 'salary' as const,
    merchant: 'MediaWorks India', description: `Salary ${['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun'][i]}`,
    isAnomalyFlagged: false, recategorizedByUser: false,
  })),
  // Rent
  ...Array.from({ length: 6 }, (_, i) => ({
    transactionId: `txn_a${String(i + 10).padStart(3, '0')}`, customerId: 'ananya' as const, accountId: 'acc_a1',
    date: `2026-0${i + 1}-05`, amount: 25000, direction: 'debit' as const, category: 'rent' as const,
    merchant: 'Landlord', description: 'Monthly rent',
    isAnomalyFlagged: false, recategorizedByUser: false,
  })),
  // SIP investments
  ...Array.from({ length: 6 }, (_, i) => ({
    transactionId: `txn_a${String(i + 20).padStart(3, '0')}`, customerId: 'ananya' as const, accountId: 'acc_a1',
    date: `2026-0${i + 1}-15`, amount: 13000, direction: 'debit' as const, category: 'investment' as const,
    merchant: 'IDBI MF SIP', description: 'Monthly SIP investment',
    isAnomalyFlagged: false, recategorizedByUser: false,
  })),
  // Groceries (disciplined)
  ...Array.from({ length: 6 }, (_, i) => ({
    transactionId: `txn_a${String(i + 30).padStart(3, '0')}`, customerId: 'ananya' as const, accountId: 'acc_a1',
    date: `2026-0${i + 1}-08`, amount: 6000 + Math.round(Math.random() * 1000), direction: 'debit' as const,
    category: 'groceries' as const, merchant: ['BigBasket', 'Zepto', 'Blinkit'][i % 3],
    description: 'Monthly groceries', isAnomalyFlagged: false, recategorizedByUser: false,
  })),
  // Utilities
  ...Array.from({ length: 6 }, (_, i) => ({
    transactionId: `txn_a${String(i + 40).padStart(3, '0')}`, customerId: 'ananya' as const, accountId: 'acc_a1',
    date: `2026-0${i + 1}-10`, amount: 3500, direction: 'debit' as const, category: 'utilities' as const,
    merchant: 'BESCOM', description: 'Electricity + Water',
    isAnomalyFlagged: false, recategorizedByUser: false,
  })),
  // Dining (moderate)
  { transactionId: 'txn_a050', customerId: 'ananya', accountId: 'acc_a1', date: '2026-01-18', amount: 2800, direction: 'debit', category: 'dining', merchant: 'Toit Brewpub', description: 'Dinner with friends', isAnomalyFlagged: false, recategorizedByUser: false },
  { transactionId: 'txn_a051', customerId: 'ananya', accountId: 'acc_a1', date: '2026-03-14', amount: 3500, direction: 'debit', category: 'dining', merchant: 'Olive Beach', description: 'Anniversary dinner', isAnomalyFlagged: false, recategorizedByUser: false },
  { transactionId: 'txn_a052', customerId: 'ananya', accountId: 'acc_a1', date: '2026-05-20', amount: 1800, direction: 'debit', category: 'dining', merchant: 'Koshy\'s', description: 'Brunch', isAnomalyFlagged: false, recategorizedByUser: false },
  // Insurance
  { transactionId: 'txn_a060', customerId: 'ananya', accountId: 'acc_a1', date: '2026-01-20', amount: 15000, direction: 'debit', category: 'insurance', merchant: 'HDFC Life', description: 'Term insurance premium', isAnomalyFlagged: false, recategorizedByUser: false },
  { transactionId: 'txn_a061', customerId: 'ananya', accountId: 'acc_a1', date: '2026-04-20', amount: 8000, direction: 'debit', category: 'insurance', merchant: 'Star Health', description: 'Health insurance', isAnomalyFlagged: false, recategorizedByUser: false },
];

const ananyaRiskProfile: RiskProfile = {
  profileId: 'rp_ananya', customerId: 'ananya', statedRiskLevel: 'moderate',
  revealedRiskSignals: [], currentEffectiveLevel: 'moderate',
  lastAssessedAt: '2025-11-15T10:00:00Z', assessmentTrigger: 'onboarding',
  answers: [
    { questionId: 'rq1', question: 'Portfolio drops 15%', selectedOption: 'Hold steady and wait for recovery', riskWeight: 3 },
    { questionId: 'rq2', question: 'Bonus', selectedOption: 'Balanced mix of equity and debt', riskWeight: 3 },
    { questionId: 'rq3', question: 'Fluctuation', selectedOption: 'Can handle if goals on track', riskWeight: 4 },
    { questionId: 'rq4', question: 'Horizon', selectedOption: '5-10 years', riskWeight: 4 },
    { questionId: 'rq5', question: 'Situation', selectedOption: 'Comfortable with emergency fund', riskWeight: 4 },
  ],
};

const ananyaRecommendations: Recommendation[] = [
  {
    recommendationId: 'rec_a1', customerId: 'ananya', module: 'portfolio_health', type: 'rebalance',
    title: 'Your portfolio is overweight on debt — consider rebalancing',
    signals: ['debt_allocation:62%', 'target_debt:35%', 'drift:+27pp'],
    reasoningChain: { signals: [{ name: 'Current debt', value: '62%' }, { name: 'Target', value: '35%' }], steps: ['Debt allocation exceeds target by 27pp', 'Includes EPF/PPF which are long-term debt', 'Consider shifting new contributions to equity'], conclusion: 'Redirect new SIPs toward equity to rebalance over time' },
    confidenceScore: 78, confidenceBand: 'high',
    narrativeText: 'Your portfolio is 62% in debt (including EPF/PPF) vs your target of 35%. Consider redirecting new SIP contributions toward equity funds to gradually rebalance without selling existing holdings.',
    status: 'new', createdAt: '2026-06-15T08:00:00Z', expiresAt: '2026-07-15T08:00:00Z', priority: 85,
    actionLabel: 'View portfolio', actionRoute: '/investments',
  },
];

const ananyaNotifications: Notification[] = [
  { notificationId: 'notif_a1', customerId: 'ananya', category: 'goals', title: 'Emergency Fund: 79% Complete! 🎯', body: 'You\'re almost there! Just ₹75,000 more to fully fund your emergency reserve.', linkedEntityRef: 'goal_a3', linkedRoute: '/goals/goal_a3', read: false, priority: 'medium', createdAt: '2026-06-15T08:00:00Z' },
  { notificationId: 'notif_a2', customerId: 'ananya', category: 'market', title: 'Markets Dip — Your Portfolio is Resilient', body: 'Markets dropped 4% this week but your diversified portfolio only fell 1.8%. Your allocation is working as designed.', linkedEntityRef: null, linkedRoute: '/investments', read: false, priority: 'high', createdAt: '2026-06-12T09:00:00Z' },
  { notificationId: 'notif_a3', customerId: 'ananya', category: 'goals', title: 'SIP Processed ✓', body: 'Your June SIP of ₹13,000 has been invested across your mutual fund portfolio.', linkedEntityRef: null, linkedRoute: '/investments', read: true, priority: 'low', createdAt: '2026-06-15T12:00:00Z' },
];

const ananyaSettings: UserSettings = {
  customerId: 'ananya', notificationFrequencyCap: 7, language: 'en',
  accessibilityMode: false, rmContactVisible: true, darkMode: false,
};

// ──────────────────────────────────────────────
// Remaining persona stubs (simplified for demo)
// ──────────────────────────────────────────────
function generateStubPersona(id: string, summary: PersonaSummary, overrides: Partial<{
  balance: number; income: number; investments: Investment[]; goals: Goal[];
  riskLevel: import('../../lib/types/index').RiskLevel; tonePreference: Customer['communicationTonePreference'];
}>): PersonaData {
  const income = overrides.income || 50000;
  const balance = overrides.balance || 100000;
  const customer: Customer = {
    customerId: id, name: summary.name, dob: `${2026 - summary.age}-01-15`,
    panMasked: `XXXXX${Math.floor(1000 + Math.random() * 9000)}${id[0].toUpperCase()}`,
    email: `${id}@email.com`, phone: '+91-9XXXXXXXX', kycStatus: 'verified',
    segment: summary.segment, onboardingCompletedAt: '2026-01-15T10:00:00Z',
    communicationTonePreference: overrides.tonePreference || 'concise', assignedRmId: null,
  };

  const accounts: Account[] = [
    { accountId: `acc_${id}_1`, customerId: id, type: 'savings', balance, currency: 'INR', openedDate: '2020-01-01', bankName: 'IDBI Bank', accountNumber: `XXXX XXXX ${Math.floor(1000 + Math.random() * 9000)}` },
  ];

  const months = ['01', '02', '03', '04', '05', '06'];
  const categories: Array<{ cat: Transaction['category']; merchant: string; range: [number, number] }> = [
    { cat: 'rent', merchant: 'Landlord', range: [income * 0.25, income * 0.25] },
    { cat: 'groceries', merchant: 'BigBasket', range: [3000, 8000] },
    { cat: 'utilities', merchant: 'Electricity Board', range: [1500, 4000] },
    { cat: 'food_delivery', merchant: 'Swiggy', range: [500, 3000] },
    { cat: 'transportation', merchant: 'Uber India', range: [500, 2500] },
    { cat: 'shopping', merchant: 'Amazon India', range: [1000, 5000] },
    { cat: 'subscriptions', merchant: 'Netflix', range: [649, 649] },
    { cat: 'entertainment', merchant: 'BookMyShow', range: [500, 3000] },
  ];

  const transactions: Transaction[] = [];
  let txnIdx = 1;

  months.forEach((m) => {
    // Salary
    transactions.push({
      transactionId: `txn_${id}_${String(txnIdx++).padStart(3, '0')}`, customerId: id, accountId: accounts[0].accountId,
      date: `2026-${m}-01`, amount: income, direction: 'credit', category: 'salary', merchant: 'Employer',
      description: 'Monthly salary', isAnomalyFlagged: false, recategorizedByUser: false,
    });
    // Expenses
    categories.forEach(({ cat, merchant, range }) => {
      const amt = Math.round(range[0] + Math.random() * (range[1] - range[0]));
      transactions.push({
        transactionId: `txn_${id}_${String(txnIdx++).padStart(3, '0')}`, customerId: id, accountId: accounts[0].accountId,
        date: `2026-${m}-${String(5 + Math.floor(Math.random() * 20)).padStart(2, '0')}`,
        amount: amt, direction: 'debit', category: cat, merchant,
        description: `${cat.replace('_', ' ')} payment`, isAnomalyFlagged: Math.random() > 0.9, recategorizedByUser: false,
      });
    });
  });

  const investments = overrides.investments || [];
  const goals = overrides.goals || [
    {
      goalId: `goal_${id}_1`, customerId: id, name: 'Retirement', category: 'retirement' as const,
      targetAmount: 30000000, targetDate: '2050-01-01', currentAmount: investments.reduce((s, i) => s + i.currentValue, 0),
      requiredMonthlyContribution: 20000, suggestedAllocation: { equity: 50, debt: 35, gold: 10, cash: 5 },
      probabilityOfSuccess: 40, status: 'active' as const, priorityRank: 1,
      createdAt: '2026-01-15T10:00:00Z', planLastRecalculatedAt: '2026-06-01T00:00:00Z',
      milestones: [{ percentage: 25, label: '25%', reachedAt: null }, { percentage: 50, label: '50%', reachedAt: null }, { percentage: 100, label: 'Done!', reachedAt: null }],
      contributions: months.map(m => ({ date: `2026-${m}-15`, amount: 10000 })),
    },
    {
      goalId: `goal_${id}_2`, customerId: id, name: 'Emergency Fund', category: 'emergency' as const,
      targetAmount: income * 6, targetDate: '2027-06-01', currentAmount: balance * 0.5,
      requiredMonthlyContribution: Math.round((income * 6 - balance * 0.5) / 12),
      suggestedAllocation: { equity: 0, debt: 80, gold: 0, cash: 20 },
      probabilityOfSuccess: 55, status: 'active' as const, priorityRank: 2,
      createdAt: '2026-01-15T10:05:00Z', planLastRecalculatedAt: '2026-06-01T00:00:00Z',
      milestones: [{ percentage: 50, label: 'Halfway!', reachedAt: null }, { percentage: 100, label: 'Secured! 🛡️', reachedAt: null }],
      contributions: months.map(m => ({ date: `2026-${m}-15`, amount: 5000 })),
    },
  ];

  const riskProfile: RiskProfile = {
    profileId: `rp_${id}`, customerId: id, statedRiskLevel: overrides.riskLevel || 'moderate',
    revealedRiskSignals: [], currentEffectiveLevel: overrides.riskLevel || 'moderate',
    lastAssessedAt: '2026-01-15T10:00:00Z', assessmentTrigger: 'onboarding',
    answers: [],
  };

  const recommendations: Recommendation[] = [
    {
      recommendationId: `rec_${id}_1`, customerId: id, module: 'financial_coach', type: 'general',
      title: 'Your personalized financial plan is ready',
      signals: [], reasoningChain: { signals: [], steps: ['Profile analysis complete'], conclusion: 'Review your dashboard' },
      confidenceScore: 90, confidenceBand: 'high',
      narrativeText: 'Based on your profile and financial data, we\'ve prepared personalized recommendations for you.',
      status: 'new', createdAt: '2026-06-15T08:00:00Z', expiresAt: '2026-07-15T08:00:00Z', priority: 70,
      actionLabel: 'View plan', actionRoute: '/dashboard',
    },
  ];

  const notifications: Notification[] = [
    { notificationId: `notif_${id}_1`, customerId: id, category: 'system', title: 'Welcome to ArthaSetu!', body: 'Start exploring your personalized financial dashboard.', linkedEntityRef: null, linkedRoute: '/dashboard', read: false, priority: 'medium', createdAt: '2026-06-15T08:00:00Z' },
    { notificationId: `notif_${id}_2`, customerId: id, category: 'market', title: 'Weekly Market Update', body: 'Nifty 50 moved +2.1% this week. Your portfolio is aligned with targets.', linkedEntityRef: null, linkedRoute: '/investments', read: true, priority: 'low', createdAt: '2026-06-14T09:00:00Z' },
  ];

  const settings: UserSettings = {
    customerId: id, notificationFrequencyCap: 5, language: 'en',
    accessibilityMode: id === 'meera', rmContactVisible: summary.segment !== 'mass', darkMode: false,
  };

  return { customer, accounts, transactions, investments, goals, recommendations, notifications, riskProfile, settings };
}

// Build full persona datasets
const PERSONA_MAP: Record<string, PersonaData> = {
  rohan: { customer: rohanCustomer, accounts: rohanAccounts, transactions: rohanTransactions, investments: [], goals: rohanGoals, recommendations: rohanRecommendations, notifications: rohanNotifications, riskProfile: rohanRiskProfile, settings: rohanSettings },
  ananya: { customer: ananyaCustomer, accounts: ananyaAccounts, transactions: ananyaTransactions, investments: ananyaInvestments, goals: ananyaGoals, recommendations: ananyaRecommendations, notifications: ananyaNotifications, riskProfile: ananyaRiskProfile, settings: ananyaSettings },
  vikram: generateStubPersona('vikram', ALL_PERSONAS[2], {
    balance: 850000, income: 250000, riskLevel: 'low', tonePreference: 'formal',
    investments: [
      { investmentId: 'inv_v1', customerId: 'vikram', instrumentType: 'fd', instrumentName: 'IDBI Bank FD - 3 Year', units: 1, currentValue: 1500000, investedValue: 1400000, purchaseDate: '2024-01-01', assetClass: 'cash', maturityDate: '2027-01-01', interestRate: 7.25 },
      { investmentId: 'inv_v2', customerId: 'vikram', instrumentType: 'fd', instrumentName: 'IDBI Bank FD - 1 Year', units: 1, currentValue: 520000, investedValue: 500000, purchaseDate: '2025-06-01', assetClass: 'cash', maturityDate: '2026-06-01', interestRate: 7.1 },
      { investmentId: 'inv_v3', customerId: 'vikram', instrumentType: 'gold', instrumentName: 'Physical Gold', units: 50, currentValue: 350000, investedValue: 280000, purchaseDate: '2020-01-01', assetClass: 'gold' },
      { investmentId: 'inv_v4', customerId: 'vikram', instrumentType: 'mutual_fund', instrumentName: 'IDBI Corporate Bond Fund', units: 300, currentValue: 180000, investedValue: 150000, purchaseDate: '2025-01-01', assetClass: 'debt' },
    ],
  }),
  meera: generateStubPersona('meera', ALL_PERSONAS[3], {
    balance: 420000, income: 35000, riskLevel: 'very_low', tonePreference: 'detailed',
    investments: [
      { investmentId: 'inv_m1', customerId: 'meera', instrumentType: 'fd', instrumentName: 'IDBI Senior Citizen FD', units: 1, currentValue: 2100000, investedValue: 2000000, purchaseDate: '2024-01-01', assetClass: 'cash', interestRate: 7.75 },
      { investmentId: 'inv_m2', customerId: 'meera', instrumentType: 'scss', instrumentName: 'Senior Citizens Savings Scheme', units: 1, currentValue: 1530000, investedValue: 1500000, purchaseDate: '2023-06-01', assetClass: 'debt', interestRate: 8.2 },
      { investmentId: 'inv_m3', customerId: 'meera', instrumentType: 'ppf', instrumentName: 'PPF Account', units: 1, currentValue: 850000, investedValue: 750000, purchaseDate: '2010-04-01', assetClass: 'debt' },
    ],
  }),
  priya: generateStubPersona('priya', ALL_PERSONAS[4], {
    balance: 520000, income: 200000, riskLevel: 'moderate_high', tonePreference: 'detailed',
    investments: [
      { investmentId: 'inv_p1', customerId: 'priya', instrumentType: 'mutual_fund', instrumentName: 'IDBI Nifty 50 Index Fund', units: 120, currentValue: 95000, investedValue: 80000, purchaseDate: '2025-06-01', assetClass: 'equity', sipAmount: 5000, sipDay: 1 },
      { investmentId: 'inv_p2', customerId: 'priya', instrumentType: 'fd', instrumentName: 'IDBI Bank FD - 1 Year', units: 1, currentValue: 310000, investedValue: 300000, purchaseDate: '2025-09-01', assetClass: 'cash' },
    ],
  }),
  karan: generateStubPersona('karan', ALL_PERSONAS[5], {
    balance: 8500, income: 15000, riskLevel: 'moderate', tonePreference: 'casual',
    investments: [],
  }),
  arjun: generateStubPersona('arjun', ALL_PERSONAS[6], {
    balance: 3500000, income: 800000, riskLevel: 'moderate_high', tonePreference: 'formal',
    investments: [
      { investmentId: 'inv_j1', customerId: 'arjun', instrumentType: 'mutual_fund', instrumentName: 'IDBI Flexi Cap Fund', units: 5000, currentValue: 4500000, investedValue: 3500000, purchaseDate: '2020-01-01', assetClass: 'equity' },
      { investmentId: 'inv_j2', customerId: 'arjun', instrumentType: 'equity', instrumentName: 'Direct Equity Portfolio', units: 1, currentValue: 8500000, investedValue: 6000000, purchaseDate: '2018-01-01', assetClass: 'equity' },
      { investmentId: 'inv_j3', customerId: 'arjun', instrumentType: 'fd', instrumentName: 'IDBI Bank FD - 3 Year', units: 1, currentValue: 5200000, investedValue: 5000000, purchaseDate: '2024-06-01', assetClass: 'cash' },
      { investmentId: 'inv_j4', customerId: 'arjun', instrumentType: 'gold', instrumentName: 'IDBI Gold ETF', units: 200, currentValue: 1800000, investedValue: 1200000, purchaseDate: '2021-01-01', assetClass: 'gold' },
      { investmentId: 'inv_j5', customerId: 'arjun', instrumentType: 'real_estate', instrumentName: 'Rental Property (Mumbai)', units: 1, currentValue: 25000000, investedValue: 18000000, purchaseDate: '2015-01-01', assetClass: 'real_estate' },
      { investmentId: 'inv_j6', customerId: 'arjun', instrumentType: 'aif', instrumentName: 'AIF - Growth Fund III', units: 1, currentValue: 3200000, investedValue: 2500000, purchaseDate: '2023-01-01', assetClass: 'alternative' },
      { investmentId: 'inv_j7', customerId: 'arjun', instrumentType: 'nps', instrumentName: 'National Pension System', units: 1, currentValue: 2800000, investedValue: 2200000, purchaseDate: '2016-01-01', assetClass: 'equity' },
    ],
  }),
};

export function getPersonaData(personaId: string): PersonaData | null {
  return PERSONA_MAP[personaId] || null;
}

export function getAllPersonaIds(): string[] {
  return Object.keys(PERSONA_MAP);
}
