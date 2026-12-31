import type { AuthRepository } from '../../domain/repositories/ShopRepositories';
import type { Session } from '../../domain/entities/Session';
import { routeRemote } from '../datasources/RouteRemoteDataSource';
function validate(data: Session): Session {
  if (!data.token || !data.user?.email) throw new Error('Invalid authentication response.');
  return {token: data.token, user: data.user};
}
export const authentication: AuthRepository = {
  async signIn(email, password) { return validate(await routeRemote.signIn(email, password)); },
  async signUp(input) { return validate(await routeRemote.signUp(input)); }
};
