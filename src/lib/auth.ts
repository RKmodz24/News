import 'server-only';
import { cookies } from 'next/headers';
import { SignJWT, jwtVerify } from 'jose';
import { redirect } from 'next/navigation';

const secretKey = process.env.SESSION_SECRET || 'fallback-secret-key-for-development';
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
    return null;
  }
}

export async function signIn({ email, password }: { email: string, password?: string }) {
  // In a real app, you'd validate the user against a database.
  // We'll use hardcoded credentials for this example.
  if (email === process.env.ADMIN_EMAIL || (email === 'admin@example.com' && password === process.env.ADMIN_PASSWORD) || (email === 'admin@example.com' && password === 'password')) {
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
  redirect('/admin');
}

export async function getSession() {
  const sessionCookie = cookies().get('session')?.value;
  if (!sessionCookie) return null;
  return await decrypt(sessionCookie);
}
