
document.getElementById('footer-year').textContent = new Date().getFullYear();


const CATS_DEFAULT = ['Alimentação','Transporte','Moradia','Saúde','Educação','Lazer','Streaming','Compras','Investimentos','Salário','Freelance','Outros'];
const CAT_COLORS = {'Alimentação':'#D6A33A','Transporte':'#9AA1A8','Moradia':'#35B779','Saúde':'#D95C5C','Educação':'#6F777F','Lazer':'#D6A33A','Streaming':'#35B779','Compras':'#D95C5C','Investimentos':'#35B779','Salário':'#9AA1A8','Freelance':'#D6A33A','Outros':'#9AA1A8'};
const MONTHS = ['Janeiro','Fevereiro','Março','Abril','Maio','Junho','Julho','Agosto','Setembro','Outubro','Novembro','Dezembro'];
const ACCOUNT_BANKS = [
  { value: 'nubank', label: 'Nubank' },
  { value: 'itau', label: 'Itaú' },
  { value: 'bradesco', label: 'Bradesco' },
  { value: 'santander', label: 'Santander' },
  { value: 'bb', label: 'Banco do Brasil' },
  { value: 'caixa', label: 'Caixa' },
  { value: 'inter', label: 'Inter' },
  { value: 'c6', label: 'C6 Bank' },
  { value: 'btg', label: 'BTG Pactual' },
  { value: 'safra', label: 'Banco Safra' },
  { value: 'sicredi', label: 'Sicredi' },
  { value: 'sicoob', label: 'Sicoob' },
  { value: 'banco-original', label: 'Banco Original' },
  { value: 'banco-pan', label: 'Banco Pan' },
  { value: 'pagbank', label: 'PagBank' },
  { value: 'mercado-pago', label: 'Mercado Pago' },
  { value: 'bmg', label: 'Banco BMG' },
  { value: 'bnb', label: 'Banco Nordeste (BNB)' },
  { value: 'banrisul', label: 'Banrisul' },
  { value: 'xp-investimentos', label: 'XP Investimentos' },
  { value: 'neon', label: 'Neon' },
  { value: 'picpay', label: 'PicPay' },
  { value: 'next', label: 'Next' },
  { value: 'hsbc', label: 'HSBC' },
  { value: 'mercantil', label: 'Mercantil' },
  { value: 'sofis', label: 'Sofisa' },
  { value: 'american-express', label: 'American Express' }
];
const BANK_COLOR_MAP = {
  nubank: '#8b5cf6',
  itau: '#f97316',
  bradesco: '#dc2626',
  santander: '#ef4444',
  bb: '#facc15',
  caixa: '#2563eb',
  inter: '#f97316',
  c6: '#111827',
  'american-express': '#1f2937',
  btg: '#1d4ed8',
  safra: '#1e3a8a',
  sicredi: '#22c55e',
  sicoob: '#16a34a',
  'banco-original': '#22c55e',
  'banco-pan': '#2563eb',
  pagbank: '#22c55e',
  'mercado-pago': '#2563eb',
  bmg: '#f59e0b',
  bnb: '#dc2626',
  banrisul: '#2563eb',
  'xp-investimentos': '#111827',
  neon: '#22d3ee',
  picpay: '#22c55e',
  next: '#ec4899',
  hsbc: '#0369a1',
  mercantil: '#7f1d1d',
  sofis: '#c026d3',
  'custom-bank': '#64748b'
};
const ACCOUNT_COLOR_PALETTE = ['#2563eb','#10b981','#8b5cf6','#f59e0b','#ef4444','#ec4899','#14b8a6','#0ea5e9','#f97316','#22c55e','#7c3aed','#0f172a'];
const GOAL_MODAL_NEW_TITLE = 'Uau! Uma Nova Meta?';
const CARD_COLOR_PALETTE = [
  ['#f8fafc','#e2e8f0','#cbd5e1','#94a3b8','#64748b','#334155','#1f2937','#000000'],
  ['#fff1f2','#fecdd3','#fda4af','#fb7185','#f43f5e','#be123c','#7f1d1d','#4c0519'],
  ['#fff7ed','#fed7aa','#fdba74','#fb923c','#f97316','#c2410c','#9a4d12','#7c2d12'],
  ['#fefce8','#fef3c7','#fde68a','#facc15','#fbbf24','#f59e0b','#d97706','#b45309'],
  ['#f0fdf4','#dcfce7','#bbf7d0','#86efac','#4ade80','#22c55e','#15803d','#14532d'],
  ['#eff6ff','#dbeafe','#bfdbfe','#93c5fd','#60a5fa','#3b82f6','#2563eb','#1d4ed8'],
  ['#faf5ff','#f3e8ff','#e9d5ff','#c4b5fd','#a78bfa','#8b5cf6','#6d28d9','#4c1d95']
];

let state = {
  version: 2,
  transactions: [],
  accounts: [],
  cards: [],
  goals: [],
  subscriptions: [],
  monthlyBills: [],
  settings: { name: 'Usuário', currency: 'BRL', theme: 'dark', categories: [...CATS_DEFAULT] },
  editingTx: null,
  editingGoal: null,
  selectedGoalId: null,
  txType: 'expense',
  accColor: '#3b82f6',
  cardColor: '#7c3aed',
  cardColorCustomized: false
};

function load() {
  try {
    const d = localStorage.getItem('fluxa_v2');
    if(d) {
      const p = JSON.parse(d);
      state.transactions = p.transactions||[];
      state.accounts = p.accounts||[];
      state.cards = p.cards||[];
      state.goals = p.goals||[];
      state.subscriptions = p.subscriptions||[];
      state.monthlyBills = p.monthlyBills||[];
      if(p.settings) state.settings = {...state.settings,...p.settings};
      state.version = Number(p.version || 1);
      migrateState();
      restoreBankAndCardColors();
    }
  } catch(e){}
}

function restoreBankAndCardColors() {
  state.accounts.forEach(account => {
    if (account.color === '#2F80ED' && BANK_COLOR_MAP[account.bankKey]) {
      account.color = BANK_COLOR_MAP[account.bankKey];
    }
  });
  state.cards.forEach(card => {
    if (card.color !== '#2F80ED') return;
    const account = state.accounts.find(item => item.id === card.accountId);
    const bankKey = card.bankKey || account?.bankKey;
    if (bankKey && BANK_COLOR_MAP[bankKey]) card.color = BANK_COLOR_MAP[bankKey];
  });
}

function save() {
  try {
    localStorage.setItem('fluxa_v2', JSON.stringify({
      version: 2,
      transactions: state.transactions,
      accounts: state.accounts,
      cards: state.cards,
      goals: state.goals,
      subscriptions: state.subscriptions,
      monthlyBills: state.monthlyBills,
      settings: state.settings
    }));
  } catch(e){}
}

function migrateState() {
  state.transactions = Array.isArray(state.transactions) ? state.transactions : [];
  state.accounts = Array.isArray(state.accounts) ? state.accounts : [];
  state.cards = Array.isArray(state.cards) ? state.cards : [];
  state.goals = Array.isArray(state.goals) ? state.goals : [];
  state.subscriptions = Array.isArray(state.subscriptions) ? state.subscriptions : [];
  state.monthlyBills = Array.isArray(state.monthlyBills) ? state.monthlyBills : [];
  state.settings.categories = Array.isArray(state.settings.categories) && state.settings.categories.length
    ? state.settings.categories : [...CATS_DEFAULT];
  state.transactions.forEach(tx => {
    tx.value = Math.abs(Number(tx.value) || 0);
    tx.tags = Array.isArray(tx.tags) ? tx.tags : [];
    tx.cardInvoicePeriod = tx.cardInvoicePeriod || '';
    if(tx.type === 'expense' && tx.method === 'bank_transfer' && tx.cardId && !tx.toAccountId && tx.cardPayment === undefined) {
      tx.cardPayment = true;
    }
  });
  state.monthlyBills.forEach(bill => {
    bill.payments = Array.isArray(bill.payments) ? bill.payments : [];
  });
  state.version = 2;
}

function seedDefaults() {
  // App starts completely empty - no demo data
  save();
}

function uid() { return Date.now().toString(36)+Math.random().toString(36).slice(2,7); }
function fmt(d) { return d.toISOString().slice(0,10); }
function fmtCur(v) {
  const sym = state.settings.currency==='USD'?'$':state.settings.currency==='EUR'?'€':'R$';
  return sym+' '+Math.abs(v).toLocaleString('pt-BR',{minimumFractionDigits:2,maximumFractionDigits:2});
}
function fmtDate(s) { if(!s)return''; const p=s.split('-'); return p[2]+'/'+p[1]+'/'+p[0]; }

function normalizeMethod(method) {
  if(!method) return '';
  return method==='cartao_debito' ? 'debit' : method==='cartao_credito' ? 'credit_card' : method==='transferencia' ? 'bank_transfer' : method;
}

function toggleCardDueRow(){
  const type = document.getElementById('card-type')?.value;
  const dueRow = document.getElementById('card-due-row');
  const limitRow = document.getElementById('card-limit-row');
  if(dueRow) dueRow.style.display = type==='debit' ? 'none' : 'block';
  if(limitRow) limitRow.style.display = type==='debit' ? 'none' : 'block';
}

function formatMethodLabel(method) {
  const labels = {
    pix: 'PIX',
    cash: 'Dinheiro',
    debit: 'Cartão Débito',
    credit_card: 'Cartão Crédito',
    bank_transfer: 'Transferência',
    boleto: 'Boleto'
  };
  return labels[method] || method.replace(/_/g, ' ');
}

function isCreditCardPurchase(tx) {
  return tx && tx.type==='expense' && tx.method==='credit_card' && tx.cardId;
}

function isCardPayment(tx) {
  return tx && tx.type==='expense' && tx.method==='bank_transfer' && tx.cardId && !tx.toAccountId && tx.cardPayment === true;
}

function isTransfer(tx) {
  return tx && tx.method==='bank_transfer' && tx.fromAccountId && tx.toAccountId;
}

function isOperationalExpense(tx) {
  return tx && tx.type === 'expense' && !isCardPayment(tx);
}

function getCardUsed(card) {
  const type = card.type || 'credit_card';
  if(type==='debit') {
    return Number(state.transactions
      .filter(t => t.type==='expense' && t.method==='debit' && t.cardId===card.id)
      .reduce((s,t) => s + t.value, 0).toFixed(2));
  }
  const purchases = state.transactions
    .filter(t => isCreditCardPurchase(t) && t.cardId===card.id)
    .reduce((s,t) => s + t.value, 0);
  const payments = state.transactions
    .filter(t => isCardPayment(t) && t.cardId===card.id)
    .reduce((s,t) => s + t.value, 0);
  return Number(Math.max(0, purchases - payments).toFixed(2));
}

function getPeriodFromDate(date) {
  return (date || '').slice(0, 7);
}

function getInvoicePeriodForDate(date, card) {
  const base = getPeriodFromDate(date);
  const close = Number(card && card.close);
  if(!base || !close) return base;
  const day = Number((date || '').slice(8, 10));
  if(day <= close) return base;
  let [y, m] = base.split('-').map(Number);
  m += 1;
  if(m > 12) { m = 1; y += 1; }
  return `${y}-${String(m).padStart(2, '0')}`;
}

function getDefaultInvoicePeriod(card) {
  const now = new Date();
  const today = new Date(now.getFullYear(), now.getMonth(), now.getDate());
  const close = Number(card && card.close) || 0;
  const due = Number(card && card.due) || 0;
  const dueNextMonth = due && close && due <= close ? 1 : 0;
  for(let offset = -1; offset <= 2; offset++) {
    const closeMonth = new Date(now.getFullYear(), now.getMonth() + offset, 1);
    const dueDate = new Date(closeMonth.getFullYear(), closeMonth.getMonth() + dueNextMonth, due || close || 28);
    if(dueDate >= today) return `${closeMonth.getFullYear()}-${String(closeMonth.getMonth() + 1).padStart(2, '0')}`;
  }
  return `${now.getFullYear()}-${String(now.getMonth() + 1).padStart(2, '0')}`;
}

function getCreditInvoiceTotal(cardId, period) {
  const card = state.cards.find(c => c.id === cardId);
  const purchases = state.transactions
    .filter(t => isCreditCardPurchase(t) && t.cardId === cardId && getInvoicePeriodForDate(t.date, card) === period)
    .reduce((sum, t) => sum + Number(t.value || 0), 0);
  const payments = state.transactions
    .filter(t => isCardPayment(t) && t.cardId === cardId && t.cardInvoicePeriod === period)
    .reduce((sum, t) => sum + Number(t.value || 0), 0);
  return Number(Math.max(0, purchases - payments).toFixed(2));
}

function shouldConfirmCardLimit(cardId, value, isEditingTx) {
  if (!cardId || !value || value <= 0) return false;
  const card = state.cards.find(c => c.id === cardId);
  if (!card || card.type !== 'credit_card' || !Number(card.limit)) return false;

  const currentTx = isEditingTx ? state.transactions.find(t => t.id === isEditingTx) : null;
  const currentValue = (currentTx && currentTx.cardId === cardId && currentTx.type === 'expense' && currentTx.method === 'credit_card') ? currentTx.value : 0;
  const usedWithoutCurrent = Math.max(0, getCardUsed(card) - currentValue);
  return usedWithoutCurrent + Number(value) > Number(card.limit);
}

function getAccountBalance(account) {
  const opening = Number(account.balance || 0);
  return Number(state.transactions.reduce((sum, tx) => {
    if(tx.type==='income' && tx.accountId===account.id) return sum + tx.value;
    if(tx.method==='credit_card' && tx.type==='expense') return sum;
    if(isTransfer(tx)) {
      if(tx.fromAccountId===account.id) return sum - tx.value;
      if(tx.toAccountId===account.id) return sum + tx.value;
      return sum;
    }
    if(tx.type==='expense' && tx.accountId===account.id) return sum - tx.value;
    return sum;
  }, opening).toFixed(2));
}

function getAccountTotals(account) {
  let income = 0;
  let expense = 0;
  state.transactions.forEach(tx => {
    if(tx.type==='income' && tx.accountId===account.id) income += tx.value;
    if(tx.type==='expense' && tx.accountId===account.id && tx.method!=='credit_card') expense += tx.value;
    if(isTransfer(tx)) {
      if(tx.fromAccountId===account.id) expense += tx.value;
      if(tx.toAccountId===account.id) income += tx.value;
    }
  });
  return { income, expense };
}

function getTxStatusLabel(status) {
  return status==='pending' ? 'Pendente' : 'Pago';
}

function getTxStatusColor(status) {
  return status==='pending' ? 'var(--yellow)' : 'var(--green2)';
}

function updateTransactionFields() {
  const method = document.getElementById('tx-method').value;
  const transferRow = document.getElementById('tx-transfer-row');
  const accountRow = document.getElementById('tx-account-row');
  const statusSel = document.getElementById('tx-status');
  if(method==='bank_transfer') {
    transferRow.style.display='grid';
    accountRow.style.display='none';
  } else if(method==='credit_card' || method==='debit') {
    transferRow.style.display='none';
    accountRow.style.display='none';
  } else {
    transferRow.style.display='none';
    accountRow.style.display='block';
  }
  if(statusSel && !statusSel.value) {
    statusSel.value = method==='credit_card' ? 'pending' : 'paid';
  }
}

function updateTransactionCardType() {
  const cardId = document.getElementById('tx-card-modal').value;
  if(!cardId) return;
  const card = state.cards.find(c => c.id===cardId);
  if(!card) return;
  if(card.type === 'debit') {
    document.getElementById('tx-method').value = 'debit';
  } else if(card.type === 'credit_card') {
    document.getElementById('tx-method').value = 'credit_card';
  }
  updateTransactionFields();
}

function generateInstallmentTransactions(tx) {
  if(!tx.installment || !tx.installment.groupId || !tx.installment.total || !tx.installment.current) return;
  const { groupId, current, total } = tx.installment;
  const baseDate = new Date(tx.date + 'T12:00:00');
  const existing = state.transactions.filter(t => t.installment && t.installment.groupId===groupId);
  const existingIndexes = existing.map(t => t.installment?.current).filter(Boolean);
  for(let next = current + 1; next <= total; next++) {
    if(existingIndexes.includes(next)) continue;
    const future = { ...tx };
    future.id = uid();
    future.installment = { ...tx.installment, current: next };
    future.date = fmt(new Date(baseDate.getFullYear(), baseDate.getMonth() + (next - current), baseDate.getDate()));
    future.status = 'pending';
    future.tags = [...(tx.tags||[]), 'parcela'];
    state.transactions.push(future);
  }
}

function syncRecurringTransactions() {
  const today = new Date();
  let hasNewTx = false;
  state.subscriptions.forEach(sub => {
    if(sub.status !== 'active') return;
    const dueDate = getSubscriptionNextDueDate(sub);
    const card = state.cards.find(c => c.id===sub.cardId);
    const method = card?.type==='debit' ? 'debit' : sub.cardId ? 'credit_card' : 'bank_transfer';
    const recurringPeriod = `${dueDate.getFullYear()}-${String(dueDate.getMonth()+1).padStart(2,'0')}`;
    const recurringTx = state.transactions.find(t => t.subscriptionId===sub.id && (t.recurringPeriod===recurringPeriod || t.date===fmt(dueDate)));
    if(recurringTx) {
      recurringTx.desc = sub.name;
      recurringTx.value = sub.value;
      recurringTx.cat = sub.category;
      recurringTx.method = method;
      recurringTx.cardId = sub.cardId || '';
      recurringTx.accountId = card?.type==='debit' ? (card.accountId || '') : (sub.cardId ? '' : (sub.accountId || ''));
      recurringTx.fromAccountId = card?.type==='debit' || sub.cardId ? '' : (sub.accountId || '');
      recurringTx.tags = ['assinatura'];
      recurringTx.recurringPeriod = recurringPeriod;
    } else {
      state.transactions.push({
        id: uid(),
        type: 'expense',
        desc: sub.name,
        value: sub.value,
        date: fmt(dueDate),
        cat: sub.category,
        method,
        cardId: sub.cardId || '',
        accountId: card?.type==='debit' ? (card.accountId || '') : (sub.cardId ? '' : (sub.accountId || '')),
        fromAccountId: card?.type==='debit' || sub.cardId ? '' : (sub.accountId || ''),
        toAccountId: '',
        tags: ['assinatura'],
        status: 'pending',
        subscriptionId: sub.id,
        installment: null,
        recurringPeriod
      });
      hasNewTx = true;
    }
  });
  if(hasNewTx) save();
}

function toggleSidebar() {
  const sidebar = document.getElementById('sidebar');
  const overlay = document.getElementById('sidebar-overlay');
  const burger  = document.getElementById('burger-btn');
  const isOpen  = sidebar.classList.contains('open');
  if(isOpen) {
    sidebar.classList.remove('open');
    overlay.classList.remove('active');
    burger && burger.classList.remove('open');
  } else {
    sidebar.classList.add('open');
    overlay.classList.add('active');
    burger && burger.classList.add('open');
  }
}
function closeSidebar() {
  document.getElementById('sidebar').classList.remove('open');
  document.getElementById('sidebar-overlay').classList.remove('active');
  const burger = document.getElementById('burger-btn');
  burger && burger.classList.remove('open');
}

function navigate(page) {
  document.querySelectorAll('.page').forEach(p=>p.classList.remove('active'));
  document.querySelectorAll('.nav-item').forEach(n=>n.classList.remove('active'));
  document.querySelectorAll('.bnav-item').forEach(n=>n.classList.remove('active'));
  document.getElementById('page-'+page).classList.add('active');
  document.querySelector('[onclick="navigate(\''+page+'\')"]').classList.add('active');
  const bottomMap = {
    dashboard: 'bn-dashboard',
    transactions: 'bn-transactions',
    goals: 'bn-goals',
    reports: 'bn-reports',
    alerts: 'bn-alerts'
  };
  if(bottomMap[page]) document.getElementById(bottomMap[page])?.classList.add('active');
  if(page==='dashboard') renderDashboard();
  else if(page==='transactions') renderTransactions();
  else if(page==='accounts') renderAccounts();
  else if(page==='cards') renderCards();
  else if(page==='goals') renderGoals();
  else if(page==='subscriptions') renderSubscriptions();
  else if(page==='monthlybills') renderMonthlyBills();
  else if(page==='reports') renderReports();
  else if(page==='alerts') renderAlerts();
  else if(page==='settings') renderSettings();
  closeSidebar();
}

function toggleTheme() {
  const isDark = !document.documentElement.hasAttribute('data-theme');
  if(isDark) { document.documentElement.setAttribute('data-theme','light'); state.settings.theme='light'; }
  else { document.documentElement.removeAttribute('data-theme'); state.settings.theme='dark'; }
  document.getElementById('theme-icon').className = isDark?'ti ti-moon':'ti ti-sun';
  document.getElementById('theme-label').textContent = isDark?'Modo Escuro':'Modo Claro';
  save();
}

function getMonthTxs(month, year) {
  return state.transactions.filter(t=>{
    const d = new Date(t.date+'T12:00:00');
    return d.getMonth()===month && d.getFullYear()===year;
  });
}

function renderDashboard() {
  const now = new Date();
  const txs = getMonthTxs(now.getMonth(), now.getFullYear());
  const income = txs.filter(t=>t.type==='income').reduce((s,t)=>s+t.value,0);
  const expense = txs.filter(isOperationalExpense).reduce((s,t)=>s+t.value,0);
  const balance = state.accounts.reduce((s,a)=>s+getAccountBalance(a),0);
  const patrimony = balance;
  const prevTxs = getMonthTxs(now.getMonth()-1<0?11:now.getMonth()-1, now.getMonth()-1<0?now.getFullYear()-1:now.getFullYear());
  const prevExp = prevTxs.filter(isOperationalExpense).reduce((s,t)=>s+t.value,0);
  const expDiff = prevExp>0?((expense-prevExp)/prevExp*100).toFixed(1):0;

  const activeSubs = state.subscriptions.filter(s=>s.status==='active');
  const totalSubs = activeSubs.reduce((s,sub)=>s+sub.value,0);
  
  const activeBills = state.monthlyBills.filter(b=>b.status==='active');
  const totalBills = activeBills.reduce((s,bill)=>s+bill.value,0);

  document.getElementById('stat-car