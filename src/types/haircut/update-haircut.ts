export interface UpdateHaircutInput {
  userId: string;
  haircutId: string;
  name?: string;
  priceInCents?: number;
  durationInMinutes?: number;
  isActive?: boolean;
}

export interface UpdateHaircutOutput {
  haircut: {
    id: string;
    userId: string;
    name: string;
    priceInCents: number;
    durationInMinutes: number;
    isActive: boolean;
    createdAt: Date;
    updatedAt: Date;
  };
}
