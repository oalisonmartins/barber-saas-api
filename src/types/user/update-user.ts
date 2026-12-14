export interface UpdateUserInput {
  userId: string;
  name?: string;
  address?: string;
}

export interface UpdateUserOutput {
  id: string;
  name: string;
  address: string | null;
  createdAt: Date;
  updatedAt: Date;
}
