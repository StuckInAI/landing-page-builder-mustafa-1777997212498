export type NavLink = {
  label: string;
  href: string;
};

export type Feature = {
  id: string;
  icon: string;
  title: string;
  description: string;
  color: string;
};

export type Testimonial = {
  id: string;
  name: string;
  role: string;
  company: string;
  avatar: string;
  quote: string;
  rating: number;
};

export type PricingPlan = {
  id: string;
  name: string;
  price: number;
  yearlyPrice: number;
  description: string;
  features: string[];
  highlighted: boolean;
  badge?: string;
};

export type Stat = {
  value: string;
  label: string;
  description: string;
};
