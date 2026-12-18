export type PropFirmCategory = 'All' | 'Futures' | 'CFD' | 'Crypto/Perps';

export interface PropFirmAccountType {
  name: string;
  phase: string;
  sizes: string;
  highlights: string[];
}

export interface PropFirm {
  id: string;
  name: string;
  category: Exclude<PropFirmCategory, 'All'>;
  descriptor: string;
  logoMark: string;
  logoTone: string;
  bestAccountLabel: string;
  accountTypes: PropFirmAccountType[];
  pros: string[];
  cons: string[];
  drawdownType: string;
  payoutRule: string;
  discountCode: string | null;
  affiliateUrl: string;
}

export const propFirms: PropFirm[] = [
  {
    id: 'alpha-futures', name: 'Alpha Futures', category: 'Futures', descriptor: 'One-phase futures evaluations with several risk profiles.', logoMark: 'αF', logoTone: 'from-cyan-400 to-blue-600', bestAccountLabel: 'Best for flexible evaluation styles',
    accountTypes: [
      { name: 'Zero', phase: '1-step Analyst → Qualified', sizes: '$50K · $100K · $150K', highlights: ['No consistency rule', 'Choose your risk profile', 'Qualified account path'] },
      { name: 'Standard', phase: '1-step Analyst → Qualified', sizes: '$50K · $100K · $150K', highlights: ['Balanced objectives', '90% reward split', '5 winning days for payout'] },
      { name: 'Advanced', phase: '1-step Analyst → Qualified', sizes: '$50K · $100K · $150K', highlights: ['Higher evaluation buffer', 'Designed for experienced traders', 'Live progression available'] },
      { name: 'Direct', phase: 'Instant Qualified', sizes: 'Varies by plan', highlights: ['No evaluation phase', 'Straight-to-qualified route', 'One-time purchase'] },
    ],
    pros: ['Multiple drawdown profiles', 'Clear path to live trading'], cons: ['Rules and availability vary by plan'], drawdownType: 'Plan-dependent trailing / EOD limits', payoutRule: 'Plan-dependent; qualified accounts use winning-day and withdrawal limits', discountCode: null, affiliateUrl: 'https://alpha-futures.com/',
  },
  {
    id: 'topstep', name: 'Topstep', category: 'Futures', descriptor: 'A structured three-stage path from Trading Combine to Live.', logoMark: 'TS', logoTone: 'from-orange-400 to-red-600', bestAccountLabel: 'Best for a defined path to live',
    accountTypes: [
      { name: 'Trading Combine', phase: 'Evaluation', sizes: '$50K · $100K · $150K', highlights: ['Profit + consistency targets', 'No time limit', 'MLL risk rule'] },
      { name: 'XFA Standard', phase: 'Express Funded', sizes: 'Matches passed Combine', highlights: ['5 winning days of $150+', '90/10 profit split', 'Up to 5 active XFAs'] },
      { name: 'XFA Consistency', phase: 'Express Funded', sizes: 'Matches passed Combine', highlights: ['3 traded days', '40% consistency objective', '90/10 profit split'] },
      { name: 'Live Funded', phase: 'Live stage', sizes: 'By invitation', highlights: ['No payout cap', 'Daily loss limit', 'Progression from XFA'] },
    ],
    pros: ['Very clear progression', 'Established futures ecosystem'], cons: ['Combine is subscription-based', 'XFA payout paths have different gates'], drawdownType: 'Maximum Loss Limit with scaling plan', payoutRule: 'Standard: 5 winning days; Consistency: 3 days at 40%; 90/10 split', discountCode: null, affiliateUrl: 'https://www.topstep.com/',
  },
  {
    id: 'tradeday', name: 'TradeDay', category: 'Futures', descriptor: 'Quick Pay and Fast Pass routes with day-one payout positioning.', logoMark: 'TD', logoTone: 'from-emerald-400 to-teal-600', bestAccountLabel: 'Best for fast payout access',
    accountTypes: [
      { name: 'Quick Pay', phase: 'Evaluation → Funded', sizes: '$25K · $50K · $100K · $150K', highlights: ['5 trading days', '30% consistency target', 'Day-one payout after funding'] },
      { name: 'Fast Pass', phase: 'Evaluation → Funded', sizes: 'Multiple tiers', highlights: ['No minimum days', '45% consistency target', 'Faster evaluation route'] },
      { name: 'Funded Live', phase: 'Live progression', sizes: 'By qualification', highlights: ['TradeDay capital path', '90/10 live split', 'Day trading focus'] },
    ],
    pros: ['Two evaluation styles', 'One-time account option publicly offered'], cons: ['Product rules can change with programme updates'], drawdownType: 'EOD trailing maximum drawdown', payoutRule: 'Quick Pay supports first profitable-day requests once funded; exact limits vary by tier', discountCode: 'SALE60', affiliateUrl: 'https://www.tradeday.com/',
  },
  {
    id: 'lucid-trading', name: 'Lucid Trading', category: 'Futures', descriptor: 'Evaluation, instant-funded and daily-payout futures programmes.', logoMark: 'L', logoTone: 'from-violet-400 to-indigo-600', bestAccountLabel: 'Best for daily payout options',
    accountTypes: [
      { name: 'LucidPro', phase: 'Evaluation → Funded', sizes: '$25K · $50K · $100K · $150K', highlights: ['Profit-target evaluation', 'Progression to funded', 'Traditional route'] },
      { name: 'LucidFlex', phase: 'Evaluation → Funded', sizes: 'Multiple tiers', highlights: ['Flexible evaluation design', 'One-time account fee', 'Funded progression'] },
      { name: 'LucidDirect', phase: 'Straight-to-funded', sizes: 'Multiple tiers', highlights: ['No evaluation stage', 'Simulated funded account', 'Direct access'] },
      { name: 'LucidDaily', phase: 'Funded', sizes: '$25K · $50K · $100K · $150K', highlights: ['Daily payout requests', 'No consistency rule', '90/10 split'] },
      { name: 'LucidLive', phase: 'Live', sizes: 'By invitation', highlights: ['Real-market progression', 'Advanced trader path', 'Separate live account'] },
    ],
    pros: ['Broad programme menu', 'Daily payout account available'], cons: ['LucidDaily restricts high-impact USD news trading'], drawdownType: 'Intraday or EOD options depending on plan', payoutRule: 'LucidDaily advertises daily requests and 90/10; other plans use plan-specific day gates', discountCode: null, affiliateUrl: 'https://lucidtrading.com/',
  },
  {
    id: 'apex-trader-funding', name: 'Apex Trader Funding', category: 'Futures', descriptor: 'Futures evaluations with Intraday and EOD Performance Account paths.', logoMark: 'A', logoTone: 'from-yellow-300 to-orange-500', bestAccountLabel: 'Best for flexible PA drawdown choices',
    accountTypes: [
      { name: 'Intraday Evaluation', phase: 'Evaluation → PA', sizes: '$25K · $50K · $100K · $150K · $250K', highlights: ['Intraday trailing threshold', 'No daily loss limit in eval', 'PA after passing'] },
      { name: 'EOD Evaluation', phase: 'Evaluation → PA', sizes: 'Multiple tiers', highlights: ['End-of-day drawdown', 'Defined daily loss controls', 'PA after passing'] },
      { name: 'Performance Account', phase: 'Sim funded', sizes: 'Matches evaluation', highlights: ['100% approved payout split', 'Payout eligibility rules apply', 'Intraday or EOD variants'] },
    ],
    pros: ['Intraday and EOD choices', 'Large range of account sizes'], cons: ['Payout and activation conditions are detailed and plan-specific'], drawdownType: 'Intraday trailing or end-of-day trailing', payoutRule: 'Approved PA payouts can be 100% once eligibility requirements are met', discountCode: null, affiliateUrl: 'https://apextraderfunding.com/',
  },
  {
    id: 'tradeday-perps', name: 'TradeDay Perps', category: 'Crypto/Perps', descriptor: 'Perpetual-futures programme for traders who hold beyond contract expiry.', logoMark: 'TD↗', logoTone: 'from-sky-400 to-cyan-500', bestAccountLabel: 'Best for swing-style perpetual futures',
    accountTypes: [{ name: 'Perps Evaluation', phase: 'Evaluation → Sim funded', sizes: 'Launch tiers pending', highlights: ['No scheduled expiry', 'Designed for overnight/weekend holds', 'Crypto and cross-asset perps focus'] }],
    pros: ['Built for longer holding periods', 'No contract rollover'], cons: ['Public site currently lists the programme as coming soon', 'Launch pricing and payout rules pending'], drawdownType: 'To be published at launch', payoutRule: 'To be published at launch', discountCode: '50% founding waitlist offer', affiliateUrl: 'https://www.tradedayperps.com/',
  },
  {
    id: 'vest-markets', name: 'Vest Markets', category: 'Crypto/Perps', descriptor: 'Perpetual-futures funding across crypto and other markets on Vest Exchange.', logoMark: 'V', logoTone: 'from-pink-400 to-fuchsia-600', bestAccountLabel: 'Best for crypto-native payouts',
    accountTypes: [
      { name: 'Challenge', phase: 'Evaluation → Funded', sizes: 'Multiple tiers up to $500K', highlights: ['Perpetual futures', 'Crypto-native platform', 'Simulated trading'] },
      { name: 'Instant', phase: 'Straight-to-funded', sizes: 'Selected tiers', highlights: ['No challenge stage', 'Fast access model', 'Rule set varies by tier'] },
    ],
    pros: ['24/7 crypto market access', 'Crypto payout rails'], cons: ['Review exact tier rules before purchase', 'Product is newer than major futures firms'], drawdownType: 'Tier-dependent trailing / soft-breach rules', payoutRule: 'Withdrawal timing and rails are tier-dependent; crypto wallet payout model', discountCode: null, affiliateUrl: 'https://www.vestmarkets.com/',
  },
  {
    id: 'ftmo', name: 'FTMO', category: 'CFD', descriptor: 'Multi-asset CFD funding with Standard, Swing and Instant routes.', logoMark: 'FT', logoTone: 'from-white to-zinc-400', bestAccountLabel: 'Best for polished CFD infrastructure',
    accountTypes: [
      { name: '1-Step', phase: 'Single evaluation → FTMO Account', sizes: 'Up to $200K', highlights: ['Single-step route', 'Standard account type', 'Up to 90% rewards'] },
      { name: '2-Step Standard', phase: 'Challenge → Verification → FTMO', sizes: 'Up to $200K', highlights: ['Two-stage evaluation', '1:100 base leverage', 'Up to 90% rewards'] },
      { name: '2-Step Swing', phase: 'Challenge → Verification → FTMO', sizes: 'Up to $200K', highlights: ['News and weekend holding allowed', '1:30 base leverage', 'Swing-focused'] },
      { name: 'Instant', phase: 'Instant FTMO Account', sizes: 'Selected sizes', highlights: ['No evaluation', 'Direct simulated account', 'Plan-specific limits'] },
    ],
    pros: ['Strong platform and education layer', 'Clear Swing distinction'], cons: ['Standard account has news/overnight restrictions', 'Rules differ by product'], drawdownType: 'Daily loss plus maximum loss limits', payoutRule: 'Rewards up to 90% of simulated FTMO Account profits', discountCode: null, affiliateUrl: 'https://ftmo.com/en/',
  },
  {
    id: 'alpha-capital-group', name: 'Alpha Capital Group', category: 'CFD', descriptor: 'Alpha Funded programmes across multi-phase, swing and direct models.', logoMark: 'AC', logoTone: 'from-blue-400 to-indigo-600', bestAccountLabel: 'Best for plan variety',
    accountTypes: [
      { name: 'Alpha Pro', phase: 'Evaluation → Qualified', sizes: 'Multiple sizes', highlights: ['Standard or Raw evaluation', 'Scaling eligible', 'Structured payout options'] },
      { name: 'Alpha Swing', phase: 'Evaluation → Qualified', sizes: 'Multiple sizes', highlights: ['Weekend holding', 'On-Demand payout type', 'Scaling eligible'] },
      { name: 'Alpha One / Three', phase: 'Evaluation → Qualified', sizes: 'Multiple sizes', highlights: ['One- or three-phase routes', 'Weekend holding allowed', 'Plan-specific rules'] },
      { name: 'Alpha Direct', phase: 'Instant Qualified', sizes: 'Selected sizes', highlights: ['No evaluation', '5% trailing max drawdown', '3% daily drawdown'] },
    ],
    pros: ['Standard and Raw spread options', 'Large plan menu'], cons: ['Maximum allocation and strategy limits matter', 'Plan rules require close reading'], drawdownType: 'Plan-dependent trailing and daily drawdown', payoutRule: 'On-Demand or plan-specific performance-fee schedule', discountCode: null, affiliateUrl: 'https://alphacapitalgroup.uk/',
  },
  {
    id: 'fundednext', name: 'FundedNext', category: 'CFD', descriptor: 'Stellar and Instant CFD challenges with static-loss variants.', logoMark: 'FN', logoTone: 'from-emerald-300 to-lime-500', bestAccountLabel: 'Best for a broad challenge menu',
    accountTypes: [
      { name: 'Stellar 2-Step', phase: '2-phase evaluation → funded', sizes: '$6K · $15K · $25K · $50K · $100K · $200K', highlights: ['8% → 5% targets', '5% daily loss', 'Up to 95% reward'] },
      { name: 'Stellar 1-Step', phase: '1-phase evaluation → funded', sizes: 'Multiple sizes', highlights: ['10% target', '3% daily loss', 'Single phase'] },
      { name: 'Stellar Lite', phase: '2-phase evaluation → funded', sizes: '$5K · $10K · $25K · $50K · $100K · $200K', highlights: ['8% → 4% targets', 'Static 8% max loss', 'Weekend holding allowed'] },
      { name: 'Stellar Instant', phase: 'Instant funded', sizes: 'Selected sizes', highlights: ['No profit target', 'Funded from day one', 'Plan-specific reward rules'] },
    ],
    pros: ['Clear static-loss Lite option', 'Many starting sizes'], cons: ['Reward and withdrawal rules vary by Stellar product'], drawdownType: 'Static or product-specific daily/max loss', payoutRule: 'Up to 95% reward share; withdrawal timing varies by product', discountCode: 'DSTR', affiliateUrl: 'https://fundednext.com/',
  },
  {
    id: 'the5ers', name: 'The5ers', category: 'CFD', descriptor: 'High Stakes, Hyper Growth and Bootcamp scaling programmes.', logoMark: '5', logoTone: 'from-amber-300 to-orange-600', bestAccountLabel: 'Best for long-term scaling paths',
    accountTypes: [
      { name: 'High Stakes', phase: '2-step evaluation → funded', sizes: '$2.5K · $5K · $10K · $25K · $50K · $100K', highlights: ['Two-step challenge', 'Scaling plan', 'Up to 100K starting track'] },
      { name: 'Hyper Growth', phase: 'Funded growth programme', sizes: '$5K · $10K · $20K', highlights: ['Growth-focused path', 'Profit split scales', 'Up to 4 active accounts'] },
      { name: 'Bootcamp', phase: 'Low-cost evaluation → funded', sizes: '$20K · $100K · $250K', highlights: ['Three-stage structure', '50% starting split', 'Different methods per account'] },
      { name: 'ProGrowth', phase: 'Growth programme', sizes: '$5K · $10K · $20K', highlights: ['One account per size', 'Scaling-oriented', 'Separate programme rules'] },
    ],
    pros: ['Well-defined scaling programmes', 'Multiple account paths'], cons: ['Account limits and split change by programme', 'Rules are not interchangeable'], drawdownType: 'Programme-specific dynamic drawdown', payoutRule: 'Bootcamp and Hyper Growth start at 50% and can scale to 75%', discountCode: null, affiliateUrl: 'https://the5ers.com/',
  },
];
