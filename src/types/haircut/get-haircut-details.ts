export interface GetHaircutDetailsInput {
  barbershopId: string;
  haircutId: string;
}

export interface GetHaircutDetailsOutput {
  haircut: {
    id: string;
    name: string;
    priceInCents: number;
    durationInMinutes: number;
    isActive: boolean;
    createdAt: Date;
    updatedAt: Date;
  };
}
