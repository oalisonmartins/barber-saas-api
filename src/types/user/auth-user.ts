export interface AuthUserInput {
  email: string;
  password: string;
}

export interface AuthUserOutput {
  accessToken: string;
  user: {
    id: string;
    name: string;
    email: string;
    subscription: {
      id: string;
      status: string;
      priceId: string;
      createdAt: Date;
      updatedAt: Date;
    } | null;
  };
}
