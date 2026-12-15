import { ExecutionContext, UnauthorizedException } from '@nestjs/common';
import { ApiKeyGuard } from './api-key.guard';

function baglamOlustur(headers: Record<string, string>): ExecutionContext {
  return {
    switchToHttp: () => ({ getRequest: () => ({ headers }) }),
  } as unknown as ExecutionContext;
}

describe('ApiKeyGuard', () => {
  const guard = new ApiKeyGuard();

  beforeEach(() => {
    process.env.API_KEY = 'test-anahtari';
  });

  afterEach(() => {
    delete process.env.API_KEY;
  });

  it('doğru anahtarla geçer', () => {
    const baglam = baglamOlustur({ 'x-api-key': 'test-anahtari' });
    expect(guard.canActivate(baglam)).toBe(true);
  });

  it('anahtar yoksa reddeder', () => {
    const baglam = baglamOlustur({});
    expect(() => guard.canActivate(baglam)).toThrow(UnauthorizedException);
  });

  it('yanlış anahtarla reddeder', () => {
    const baglam = baglamOlustur({ 'x-api-key': 'yanlis' });
    expect(() => guard.canActivate(baglam)).toThrow(UnauthorizedException);
  });

  it('sunucuda anahtar tanımlı değilse herkesi reddeder', () => {
    delete process.env.API_KEY;
    const baglam = baglamOlustur({ 'x-api-key': '' });
    expect(() => guard.canActivate(baglam)).toThrow(UnauthorizedException);
  });
});