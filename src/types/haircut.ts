export interface CreateHaircutInput {
  userId: string;
  name: string;
  priceInCents: number;
  durationInMinutes?: number;
}

export interface UpdateHaircutInput extends Partial<CreateHaircutInput> {
  userId: string;
  haircutId: string;
  isActive?: boolean;
}

export interface GetHaircutDetailsInput {
  userId: string;
  haircutId: string;
}

export interface GetHaircutsCountInput {
  userId: string;
}

export interface GetHaircutsListInput {
  userId: string;
  isActive: string | boolean;
}
