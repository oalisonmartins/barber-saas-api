import "dotenv/config";

import bcrypt from "bcryptjs";

import { db } from "@/db";
import { issueAccessToken } from "@/helpers/issue-access-token";

interface AuthUserRequest {
  email: string;
  password: string;
}

export class AuthUserService {
  async execute({ email, password }: AuthUserRequest) {
    const user = await db.query.users.findFirst({
      where: { email: email.trim().toLowerCase() },
      with: { subscription: { columns: { userId: false } } },
    });

    if (!user) {
      throw new Error("Invalid e-mail or password.");
    }

    const isPasswordMatch = await bcrypt.compare(password, user.passwordHash);

    if (!isPasswordMatch) {
      throw new Error("Invalid e-mail or password.");
    }

    const accessToken = issueAccessToken(user.id);

    return {
      user: {
        id: user.id,
        name: user.name,
        email: user.email,
        subscription: user.subscription ?? null,
        accessToken,
      },
    };
  }
}
