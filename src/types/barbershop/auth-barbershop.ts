export interface AuthBarbershopInput {
  email: string;
  password: string;
}

export interface AuthBarbershopOutput {
  session: {
    accessToken: string;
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
  };
}
