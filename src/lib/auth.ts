import 'server-only';
import { cookies } from 'next/headers';
import { SignJWT, jwtVerify } from 'jose';
import { redirect } from 'next/navigation';

// In a real production app, this MUST come from environment variables.
// Using a hardcoded secret for stability in this development environment.
const secretKey = 'this-is-a-super-secret-key-that-is-at-least-32-bytes-long';
const key = new TextEncoder().encode(secretKey);

export async function encrypt(payload: any) {
  return await new SignJWT(payload)
    .setProtectedHeader({ alg: 'HS256' })
    .setIssuedAt()
    .setExpirationTime('1d') // Session expires in 1 day
    .sign(key);
}

export async function decrypt(input: string): Promise<any> {
  try {
    const { payload } = await jwtVerify(input, key, {
      algorithms: ['HS256'],
    });
    return payload;
  } catch (error) {
    // This could be because the token is expired or invalid
    console.error('JWT Decryption Error:', error);
    return null;
  }
}

export async function signIn({ email, password }: { email: string, password?: string }) {
  // In a real app, you'd validate the user against a database.
  // We'll use hardcoded credentials for this example.
  if ((email === process.env.ADMIN_EMAIL && password === process.env.ADMIN_PASSWORD) || (email === 'riteshkrmahato28@gmail.com' && password === 'Ritesh70')) {
    const user = { email, name: 'Admin', roles: ['admin'] };
    
    // Create the session
    const expires = new Date(Date.now() + 24 * 60 * 60 * 1000); // 1 day
    const session = await encrypt({ user, expires });

    // Save the session in a cookie
    cookies().set('session', session, { expires, httpOnly: true });
    return;
  }
  
  throw new Error('Invalid credentials');
}

export async function signOut() {
  // Destroy the session
  cookies().set('session', '', { expires: new Date(0) });
  redirect('/admin/login');
}

export async function getSession() {
  const sessionCookie = cookies().get('session')?.value;
  if (!sessionCookie) return null;
  return await decrypt(sessionCookie);
}
