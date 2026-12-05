import bcrypt from "bcryptjs";
import type { PasswordHasher } from "@/modules/auth/application/ports/services/password-hasher";

export class BcryptPasswordHasher implements PasswordHasher {
  hash(password: string) {
    return bcrypt.hash(password, 8);
  }

  compare(password: string, hash: string) {
    return bcrypt.compare(password, hash);
  }
}
