export interface ProfessionalAccount {
  id: string;
  name: string;
  email: string;
  phone: string | null;
  coverImageUrl: string | null;
  updatedAt: Date;
}

export interface ProfessionalAccountChanges {
  name?: string;
  phone?: string;
  coverImageUrl?: string;
}

export interface ProfessionalAccountsRepository {
  findById(id: string): Promise<ProfessionalAccount | undefined>;
  update(
    id: string,
    changes: ProfessionalAccountChanges,
  ): Promise<ProfessionalAccount | undefined>;
}
