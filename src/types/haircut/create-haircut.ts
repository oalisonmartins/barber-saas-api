export interface CreateHaircutInput {
  barbershopId: string;
  name: string;
  priceInCents: number;
  durationInMinutes?: number;
}

export interface CreateHaircutOutput {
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
