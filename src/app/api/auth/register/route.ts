import {  register } from '@/app/backend/controllers/authcontrollers';
import { NextRequest, NextResponse } from 'next/server';


export async function POST(req: NextRequest) {
  
  const pathname = req.nextUrl.pathname;

  if (pathname.endsWith('/register')) {
    const result = await register(req);
    return NextResponse.json(result, { status: result.status });
  }

  return NextResponse.json({ message: 'Invalid route' }, { status: 404 });
}
