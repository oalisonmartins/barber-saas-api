export interface GetBarbershopDetailsInput {
  barbershopId: string;
}

export interface GetBarbershopDetailsOutput {
  barbershop: {
    id: string;
    name: string;
    email: string;
    address: string | null;
    createdAt: Date;
    updatedAt: Date;
    subscription: {
      id: string;
      status: string;
      priceId: string;
      createdAt: Date;
      updatedAt: Date;
    } | null;
  };
}
