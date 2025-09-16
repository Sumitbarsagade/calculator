import { NextRequest, NextResponse } from 'next/server';
import { connectDB } from './backend/config/db';



export async function middleware(req: NextRequest) {
  try {
    await connectDB();
  } catch (error) {
    return NextResponse.json({ message: 'Database connection failed' }, { status: 500 });
  }

  return NextResponse.next();
}


// 👇 This tells Next.js to only run this middleware for /api/* routes
export const config = {
  matcher: '/api/:path*',
};
