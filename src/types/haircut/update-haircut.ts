export interface UpdateHaircutInput {
  barbershopId: string;
  haircutId: string;
  name?: string;
  priceInCents?: number;
  durationInMinutes?: number;
  isActive?: boolean;
}

export interface UpdateHaircutOutput {
  haircut: {
    id: string;
    barbershopId: string;
    name: string;
    priceInCents: number;
    durationInMinutes: number;
    isActive: boolean;
    createdAt: Date;
    updatedAt: Date;
  };
}
