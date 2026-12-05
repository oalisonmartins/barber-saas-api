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

export interface PasswordHasher {
  hash(password: string): Promise<string>;
  compare(password: string, hash: string): Promise<boolean>;
}

export interface AccessTokenService {
  issue(professional: { id: string; name: string; email: string }): string;
  verify(accessToken: string): string;
}
