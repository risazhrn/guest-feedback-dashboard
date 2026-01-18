export type LoginInput = {
  email: string;
  password: string;
  rememberMe: boolean;
};

export type LoginResult =
  | { ok: true; token: string }
  | { ok: false; message: string };

export async function loginDummy(input: LoginInput): Promise<LoginResult> {
  await new Promise((r) => setTimeout(r, 500));

  if (input.email === 'admin@demo.com' && input.password === 'admin123') {
    return { ok: true, token: 'dummy-token' };
  }
  return { ok: false, message: 'Email atau password salah.' };
}

export function setAuthCookie(token: string, rememberMe: boolean) {
  const maxAge = rememberMe ? 60 * 60 * 24 * 7 : undefined;
  const parts = [`token=${encodeURIComponent(token)}`, 'Path=/', 'SameSite=Lax'];
  if (maxAge) parts.push(`Max-Age=${maxAge}`);
  document.cookie = parts.join('; ');
}

export function clearAuthCookie() {
  document.cookie = 'token=; Path=/; Max-Age=0; SameSite=Lax';
}
