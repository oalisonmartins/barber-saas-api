export interface ProfessionalCredentials {
  id: string;
  name: string;
  email: string;
  passwordHash: string;
}

export interface CredentialsRepository {
  findByEmail(email: string): Promise<ProfessionalCredentials | undefined>;
  create(data: {
    name: string;
    email: string;
    passwordHash: string;
  }): Promise<ProfessionalCredentials | undefined>;
}
