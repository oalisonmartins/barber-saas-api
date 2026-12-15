export interface GetHaircutsListInput {
  barbershopId: string;
  isActive?: boolean;
}

export interface GetHaircutsListOutput {
  haircuts: Array<{
    id: string;
    name: string;
    priceInCents: number;
    durationInMinutes: number;
    isActive: boolean;
    createdAt: Date;
    updatedAt: Date;
  }>;
}
