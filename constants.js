import { Shield, Zap, Globe, Users, Award, TrendingUp } from 'lucide-react';

export const FEATURES = [
  {
    icon: Shield,
    title: 'Regulated & Secure',
    text: 'Licensed and regulated by top-tier financial authorities, ensuring your funds and data are protected with bank-grade security.'
  },
  {
    icon: Zap,
    title: 'Lightning Fast Execution',
    text: 'Sub-30ms average execution speeds with direct market access and no dealing desk intervention.'
  },
  {
    icon: Globe,
    title: 'Global Market Access',
    text: 'Trade 300+ instruments including Forex, Commodities, Indices, and Cryptocurrencies from a single account.'
  },
  {
    icon: Users,
    title: '24/7 Support',
    text: 'Round-the-clock customer support in multiple languages with dedicated account managers for high-volume traders.'
  }
];

export const INSTRUMENTS_PREVIEW = [
  { symbol: 'EURUSD' },
  { symbol: 'GBPUSD' },
  { symbol: 'USDJPY' },
  { symbol: 'AUDUSD' },
  { symbol: 'USDCAD' },
  { symbol: 'USDCHF' },
  { symbol: 'NZDUSD' },
  { symbol: 'EURJPY' },
  { symbol: 'GBPJPY' },
  { symbol: 'BTCUSD' },
  { symbol: 'ETHUSD' },
  { symbol: 'XAUUSD' },
  { symbol: 'SPX500' },
  { symbol: 'US30' },
  { symbol: 'NAS100' }
];

export const ACCOUNT_TYPES_GLOBAL = [
  {
    type: 'Standard',
    desc: 'Perfect for beginners and intermediate traders looking for competitive spreads and reliable execution.',
    minDeposit: '$100',
    spread: '1.5 pips',
    commission: '$0',
    leverage: '1:500'
  },
  {
    type: 'Pro',
    desc: 'Designed for experienced traders requiring tighter spreads and advanced trading features.',
    minDeposit: '$500',
    spread: '0.8 pips',
    commission: '$0',
    leverage: '1:500'
  },
  {
    type: 'VIP',
    desc: 'Elite account with premium conditions, dedicated support, and personalized trading solutions.',
    minDeposit: '$10,000',
    spread: '0.0 pips',
    commission: '$3/lot',
    leverage: '1:500'
  }
];

export const ACCOUNT_TYPES_INDIA = [
  {
    type: 'INR Standard',
    desc: 'Entry-level account with INR funding, perfect for Indian traders starting their forex journey.',
    minDeposit: '₹5,000',
    spread: '1.2 pips',
    commission: '₹0',
    leverage: '1:200',
    bonus: '50% bonus'
  },
  {
    type: 'INR Pro',
    desc: 'Professional account with tighter spreads and advanced features for serious traders.',
    minDeposit: '₹25,000',
    spread: '0.8 pips',
    commission: '₹0',
    leverage: '1:200',
    bonus: '100% bonus'
  },
  {
    type: 'INR VIP',
    desc: 'Premium account with zero spreads, dedicated relationship manager, and priority support.',
    minDeposit: '₹5,00,000',
    spread: '0.0 pips',
    commission: '₹50/lot',
    leverage: '1:200',
    bonus: '200% bonus'
  }
];

export const APP_NAME = 'Ventura Prime';

export const NAVIGATION = [
  { label: 'Home', path: '/' },
  { label: 'About', path: '/about' },
  { label: 'Accounts', path: '/accounts' },
  { label: 'Platforms', path: '/platforms' },
  { label: 'Education', path: '/education' },
  { label: 'Contact', path: '/contact' }
];

export const RISK_DISCLOSURE_LONG = `Trading foreign exchange, CFDs, and other leveraged products carries a high level of risk and may not be suitable for all investors. You may lose all your invested capital. These products are not suitable for retail clients who do not understand the risks involved and who cannot afford to lose their entire investment. Past performance is not indicative of future results. Ventura Prime (Global) Ltd is authorized and regulated by the Financial Conduct Authority (FCA) under reference number 123456. Ventura Prime India Pvt Ltd is a SEBI registered intermediary. Please ensure you understand the risks before trading. For more information, please refer to our Risk Disclosure document.`;

export const FUNDING_METHODS_GLOBAL = [
  {
    name: 'Bank Transfer',
    description: 'Secure wire transfer from your bank account',
    processingTime: '1-3 business days',
    fees: 'Free',
    minAmount: '$100'
  },
  {
    name: 'Credit/Debit Card',
    description: 'Instant funding with Visa, Mastercard, and American Express',
    processingTime: 'Instant',
    fees: '2.5%',
    minAmount: '$50'
  },
  {
    name: 'Cryptocurrency',
    description: 'Deposit using BTC, ETH, USDT, and other major cryptocurrencies',
    processingTime: '10-30 minutes',
    fees: 'Network fees only',
    minAmount: '$25 equivalent'
  },
  {
    name: 'Neteller',
    description: 'Popular e-wallet for fast and secure transactions',
    processingTime: 'Instant',
    fees: 'Free',
    minAmount: '$10'
  },
  {
    name: 'Skrill',
    description: 'Global e-wallet with instant processing',
    processingTime: 'Instant',
    fees: 'Free',
    minAmount: '$10'
  }
];

export const FUNDING_METHODS_INDIA = [
  {
    name: 'UPI',
    description: 'Instant funding via UPI apps like Google Pay, PhonePe, Paytm',
    processingTime: 'Instant',
    fees: 'Free',
    minAmount: '₹500'
  },
  {
    name: 'Bank Transfer (IMPS/NEFT)',
    description: 'Direct bank transfer from your Indian bank account',
    processingTime: 'Instant to 1 hour',
    fees: 'Free',
    minAmount: '₹1,000'
  },
  {
    name: 'Credit/Debit Card',
    description: 'Instant funding with RuPay, Visa, and Mastercard',
    processingTime: 'Instant',
    fees: '2.5%',
    minAmount: '₹500'
  },
  {
    name: 'Net Banking',
    description: 'Direct integration with major Indian banks',
    processingTime: 'Instant',
    fees: 'Free',
    minAmount: '₹1,000'
  },
  {
    name: 'Cryptocurrency',
    description: 'Deposit using BTC, ETH, USDT via Indian exchanges',
    processingTime: '10-30 minutes',
    fees: 'Network fees only',
    minAmount: '₹1,000 equivalent'
  }
];