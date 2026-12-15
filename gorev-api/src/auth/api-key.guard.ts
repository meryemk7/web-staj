import {
  CanActivate,
  ExecutionContext,
  Injectable,
  UnauthorizedException,
} from '@nestjs/common';

@Injectable()
export class ApiKeyGuard implements CanActivate {
  canActivate(context: ExecutionContext): boolean {
    const istek = context
      .switchToHttp()
      .getRequest<{ headers: Record<string, string | undefined> }>();
    const gelenAnahtar = istek.headers['x-api-key'];

    if (!process.env.API_KEY || gelenAnahtar !== process.env.API_KEY) {
      throw new UnauthorizedException('Geçersiz ya da eksik API anahtarı');
    }

    return true;
  }
}