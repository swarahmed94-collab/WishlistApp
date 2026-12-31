import type { AuthRepository, SessionRepository } from '../repositories/ShopRepositories';
import type { Signup } from '../entities/Session';
export class AuthUseCases {
  constructor(private readonly auth: AuthRepository, private readonly sessions: SessionRepository) {}
  restore() { return this.sessions.read(); }
  async signIn(email: string, password: string) {
    if (!email.trim() || !password) throw new Error('Enter your email and password.');
    const session = await this.auth.signIn(email.trim(), password);
    await this.sessions.write(session);
    return session;
  }
  async signUp(input: Signup) {
    if (!input.name.trim() || !input.email.trim() || !input.phone.trim() || input.password.length < 6 || input.password !== input.rePassword)
      throw new Error('Enter all details and matching passwords (at least 6 characters).');
    const session = await this.auth.signUp({...input, name: input.name.trim(), email: input.email.trim(), phone: input.phone.trim()});
    await this.sessions.write(session);
    return session;
  }
  signOut() { return this.sessions.clear(); }
}
