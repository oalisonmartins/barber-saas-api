export interface GetUserDetailsInput {
  userId: string;
}

export interface GetUserDetailsOutput {
  id: string;
  name: string;
  email: string;
  address: string | null;
  subscription: {
    id: string;
    status: string;
    priceId: string;
    createdAt: Date;
    updatedAt: Date;
  } | null;
}
