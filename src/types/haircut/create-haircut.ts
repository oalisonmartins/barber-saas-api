export interface CreateHaircutInput {
  userId: string;
  name: string;
  priceInCents: number;
  durationInMinutes?: number;
}

export interface CreateHaircutOutput {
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
