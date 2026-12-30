import {
  CanActivate,
  ExecutionContext,
  Injectable,
  UnauthorizedException,
} from '@nestjs/common';
import { JwtService } from '@nestjs/jwt';
import type { Request } from 'express';
import type { AuthUser, JwtPayload } from './auth-user.js';

// Runs before the route handler. Lets the request through only if it carries
// a valid token:  Authorization: Bearer <token>
@Injectable()
export class JwtAuthGuard implements CanActivate {
  constructor(private readonly jwt: JwtService) {}


  async canActivate(context: ExecutionContext): Promise<boolean> {
    // 1. Get the HTTP request
    const request = context
      .switchToHttp()
      .getRequest<Request & { user?: AuthUser }>();

    // 2. Read the Authorization header
    const authorization = request.headers.authorization;

    const [type, token] = authorization?.split(' ') ?? [];

    // 3. Check whether a Bearer token exists
    if (type !== 'Bearer' || !token) {
      throw new UnauthorizedException();
    }

    // 4. Verify the JWT
    try {
      const payload = await this.jwt.verifyAsync<JwtPayload>(token);

      // 5. Attach the authenticated user to the request
      request.user = {
        id: payload.sub,
        email: payload.email,
        role: payload.role,
      };
    } catch {
      throw new UnauthorizedException();
    }

    // 6. Allow the request to continue
    return true;
  }

}
