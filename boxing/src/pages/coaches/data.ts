export type Coach = {
  id: number;
  slug: string;
  name: string;
  handle: string | null;
  role: string;
  spec: string;
  bio: string | null;
  hometown: string | null;
  years: number;
  signature_class: string | null;
  certifications: string[];
  philosophy: string | null;
  image: string;
  sort_order: number;
};