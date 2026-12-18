export type PropFirmCategory = 'All' | 'Futures' | 'CFD';

export interface PropFirm {
  id: string;
  name: string;
  discountCode: string;
  summary: string;
  accountSizes: string[];
  keyRules: string;
  category: PropFirmCategory;
}

export const propFirms: PropFirm[] = [
  {
    id: 'ftmo',
    name: 'FTMO',
    discountCode: 'DTM',
    summary: 'The industry standard for prop trading. Trusted and reliable.',
    accountSizes: ['$50k', '$100k', '$200k'],
    keyRules: '10% Max Drawdown, No consistency rule.',
    category: 'Futures',
  },
  {
    id: 'apex',
    name: 'Apex Trader Funding',
    discountCode: 'DTM',
    summary: 'Popular choice for futures traders with a unique payout model.',
    accountSizes: ['$50k', '$150k', '$250k'],
    keyRules: 'Tradable immediately, no time limits.',
    category: 'Futures',
  },
  {
    id: 'myfundingprop',
    name: 'My_FUNDING_PROP',
    discountCode: 'DTM',
    summary: 'High-performance trading with competitive payout structures.',
    accountSizes: ['$50k', '$100k'],
    keyRules: 'Maximum drawdown 10%, 5% profit target.',
    category: 'CFD',
  },
  {
    id: 'the5percent',
    name: 'The 5%ers',
    discountCode: 'DTM',
    summary: 'Focuses on high-quality traders with a structured evaluation.',
    accountSizes: ['$100k', '$200k'],
    keyRules: 'Strict drawdown limits, focus on consistency.',
    category: 'Futures',
  },
];
