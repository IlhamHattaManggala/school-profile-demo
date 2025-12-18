export type Teacher = {
  id: number;
  name: string;
  position: string;
  subject?: string;
  image: string;
  bio?: string;
};

export type Facility = {
  id: number;
  name: string;
  description: string;
  image: string;
};

export type News = {
  id: number;
  title: string;
  slug: string;
  date: string;
  image: string;
  excerpt: string;
  content: string;
};

export type Ekstrakurikuler = {
  id: number;
  name: string;
  description: string;
  image: string;
};

export type NavItem = {
  label: string;
  path: string;
  children?: NavItem[];
};

