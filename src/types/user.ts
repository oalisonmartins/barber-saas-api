export interface CreateUserInput {
  name: string;
  email: string;
  password: string;
}

export interface AuthUserInput {
  email: string;
  password: string;
}

export interface GetUserDetailsInput {
  userId: string;
}

export interface UpdateUserInput {
  userId: string;
  name?: string;
  address?: string;
}
