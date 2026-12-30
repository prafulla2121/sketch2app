```tsx{path=src/types/dashboard.ts}
export interface KpiMetric {
  title: string;
  value: string;
  change: string;
  isPositive: boolean;
  period: string;
}

export interface SignupDataPoint {
  day: string;
  signups: number;
  activeUsers: number;
}

export interface Order {
  id: string;
  customer: string;
  email: string;
  product: string;
  amount: string;
  status: 'Completed' | 'Processing' | 'Cancelled' | 'Refunded';
  date: string;
  avatarBg: string;
}
```