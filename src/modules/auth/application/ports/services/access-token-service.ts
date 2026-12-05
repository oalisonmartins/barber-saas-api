export interface AccessTokenService {
  issue(professional: { id: string; name: string; email: string }): string;
  verify(accessToken: string): string;
}
