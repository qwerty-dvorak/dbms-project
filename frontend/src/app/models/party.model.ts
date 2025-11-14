export type PartyType = 'customer' | 'supplier' | 'both';

export interface Party {
  id?: number | string;
  name: string;
  email: string;
  phone?: string;
  address?: string;
  partyType: PartyType;
  createdAt?: string;
}
