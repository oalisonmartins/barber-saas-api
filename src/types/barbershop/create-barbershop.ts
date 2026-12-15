export interface CreateBarbershopInput {
  name: string;
  email: string;
  password: string;
}

export interface CreateBarbershopOutput {
  barbershop: {
    id: string;
    name: string;
    email: string;
    address: string | null;
    createdAt: Date;
    updatedAt: Date;
  };
}
