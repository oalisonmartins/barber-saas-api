import jwt from "jsonwebtoken";
import type { AccessTokenService } from "@/modules/auth/application/ports/services/access-token-service";

export class JwtAccessTokenService implements AccessTokenService {
  constructor(private readonly secret: string) {}

  issue({ id, name, email }: { id: string; name: string; email: string }) {
    return jwt.sign({ name, email }, this.secret, {
      subject: id,
      expiresIn: "30d",
    });
  }

  verify(accessToken: string) {
    const { sub } = jwt.verify(accessToken, this.secret) as jwt.JwtPayload;

    if (!sub) {
      throw new Error("Token sem subject.");
    }

    return sub;
  }
}
