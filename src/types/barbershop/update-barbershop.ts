export interface UpdateBarbershopInput {
  barbershopId: string;
  name?: string;
  address?: string;
}

export interface UpdateBarbershopOutput {
  barbershop: {
    id: string;
    name: string;
    email: string;
    address: string | null;
    createdAt: Date;
    updatedAt: Date;
  };
}
