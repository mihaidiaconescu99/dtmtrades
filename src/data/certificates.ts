export type CertificateKind = 'Payout' | 'Funded Trader';

export interface Certificate {
  id: string;
  firm: string;
  title: string;
  payoutLabel: string;
  description: string;
  date: string;
  accountSize: string;
  imagePath: string;
  imageUrl: string;
  kind: CertificateKind;
  category: 'Trading' | 'Achievement';
}

const certificate = (entry: Omit<Certificate, 'imageUrl' | 'category'>): Certificate => ({ ...entry, imageUrl: entry.imagePath, category: entry.kind === 'Payout' ? 'Achievement' : 'Trading' });

export const certificates: Certificate[] = [
  certificate({ id: 'tradefy-funded-50k', firm: 'Tradefy', title: 'Funded Trader Certificate', payoutLabel: 'Select Flex', description: 'Tradefy Funded Trader certificate for a 50K Flex account.', date: 'May 28, 2026', accountSize: '$50,000', imagePath: '/certificates/tradefy-funded-trader-50k-flex.jpeg', kind: 'Funded Trader' }),
  certificate({ id: 'vest-payout-70-17', firm: 'Vest Markets', title: 'Official Payout Certificate', payoutLabel: '+$70.17', description: 'Vest Markets payout certificate for a 10K account.', date: 'December 8, 2026', accountSize: '$10,000', imagePath: '/certificates/vest-payout-70-17.png', kind: 'Payout' }),
  certificate({ id: 'vest-payout-193-37', firm: 'Vest Markets', title: 'Official Payout Certificate', payoutLabel: '+$193.37', description: 'Vest Markets payout certificate for a 10K account.', date: 'December 2, 2026', accountSize: '$10,000', imagePath: '/certificates/vest-payout-193-37.png', kind: 'Payout' }),
  certificate({ id: 'vest-payout-142-31', firm: 'Vest Markets', title: 'Official Payout Certificate', payoutLabel: '+$142.31', description: 'Vest Markets payout certificate for a 10K account.', date: 'December 1, 2026', accountSize: '$10,000', imagePath: '/certificates/vest-payout-142-31.png', kind: 'Payout' }),
  certificate({ id: 'tradefy-payout-538', firm: 'Tradefy', title: 'Payout Certificate', payoutLabel: '$538', description: 'Tradefy payout certificate for a 50K account and my first ever payout.', date: 'June 12, 2026', accountSize: '$50,000', imagePath: '/certificates/tradefy-payout-538.jpg', kind: 'Payout' }),
  certificate({ id: 'vest-payout-208-79', firm: 'Vest Markets', title: 'Official Payout Certificate', payoutLabel: '+$208.79', description: 'Vest Markets payout certificate for a 10K account.', date: 'November 25, 2026', accountSize: '$10,000', imagePath: '/certificates/vest-payout-208-79.png', kind: 'Payout' }),
  certificate({ id: 'lucid-flex-25k', firm: 'Lucid Trading', title: 'LucidPro Trader Certificate', payoutLabel: 'LucidFlex 25K', description: 'Lucid Funded Trader certificate for a 25K Flex account.', date: 'March 10, 2026', accountSize: '$25,000', imagePath: '/certificates/lucid-flex-25k.jpg', kind: 'Funded Trader' }),
];
