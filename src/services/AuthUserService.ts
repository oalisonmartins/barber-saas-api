import "dotenv/config";

import bcrypt from "bcryptjs";

import { db } from "@/db";
import { issueAccessToken } from "@/helpers/issue-access-token";

interface AuthUserRequest {
  email: string;
  password: string;
}

export class AuthUserService {
  async execute(input: AuthUserRequest) {
    const email = input.email.trim().toLowerCase();

    const user = await db.query.users.findFirst({
      where: { email },
      with: { subscriptions: true },
    });

    if (!user) {
      throw new Error("Invalid e-mail or password.");
    }

    const isPasswordMatch = await bcrypt.compare(
      input.password,
      user.passwordHash,
    );

    if (!isPasswordMatch) {
      throw new Error("Invalid e-mail or password.");
    }

    const accessToken = issueAccessToken(user.id);

    return {
      user: {
        id: user.id,
        name: user.name,
        email: user.email,
        accessToken,
        subscriptions: user.subscriptions
          ? {
              id: user.subscriptions.id,
              status: user.subscriptions.status,
            }
          : null,
      },
    };
  }
}
