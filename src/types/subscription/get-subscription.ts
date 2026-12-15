export interface GetSubscriptionInput {
  barbershopId: string;
}

export interface GetSubscriptionOutput {
  subscription: {
    id: string;
    priceId: string;
    status: string;
    createdAt: Date;
    updatedAt: Date;
  } | null;
}
