import { UnauthorizedError } from "../../http";

export class AccessTokenSubjectMissingError extends UnauthorizedError {
  readonly code = "ACCESS_TOKEN_SUBJECT_MISSING";

  constructor() {
    super("'sub' is missing on access token payload.");
  }
}
