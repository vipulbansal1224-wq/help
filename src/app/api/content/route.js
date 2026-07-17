import { NextResponse } from 'next/server';
import { cookies } from 'next/headers';
import fs from 'fs';
import path from 'path';

const ADMIN_PASSWORD = 'alto7528';
const contentPath = path.join(process.cwd(), 'content.json');

export async function GET() {
  const content = JSON.parse(fs.readFileSync(contentPath, 'utf-8'));
  return NextResponse.json(content);
}

export async function POST(request) {
  const cookieStore = await cookies();
  const authCookie = cookieStore.get('admin_auth');

  if (!authCookie || authCookie.value !== ADMIN_PASSWORD) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
  }

  const body = await request.json();
  fs.writeFileSync(contentPath, JSON.stringify(body, null, 2), 'utf-8');
  return NextResponse.json({ success: true });
}
