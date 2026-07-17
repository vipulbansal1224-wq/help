import { NextResponse } from 'next/server';

const ADMIN_PASSWORD = 'alto7528';

export async function POST(request) {
  const { password } = await request.json();

  if (password !== ADMIN_PASSWORD) {
    return NextResponse.json({ error: 'Invalid password' }, { status: 401 });
  }

  const response = NextResponse.json({ success: true });
  response.cookies.set('admin_auth', ADMIN_PASSWORD, {
    httpOnly: true,
    maxAge: 60 * 60 * 8, // 8 hours
    path: '/',
  });

  return response;
}
