/** Add a profile only from details the person has supplied and approved. */
export interface Author {
  slug: string;
  name: string;
  biography: string;
  /** Verified expertise only. */
  expertise: string[];
  image?: string;
}

export const authors: Author[] = [];
