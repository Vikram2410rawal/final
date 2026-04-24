import { NextRequest, NextResponse } from 'next/server';
import { getServerSession } from 'next-auth';
import { authOptions } from '@/lib/auth';

const API_URL = process.env.API_URL || 'http://localhost:5000';

console.log('>>> API_URL is:', API_URL); 

// GET /api/study-plan  →  fetch user's study plans
export async function GET() {
  try {
    const session = await getServerSession(authOptions);
    if (!session?.user?.id) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }

    const response = await fetch(`${API_URL}/generate-plan/${session.user.id}`, {
      headers: { 'Content-Type': 'application/json' },
      cache: 'no-store',
    });

    const data = await response.json();
    if (!response.ok) {
      return NextResponse.json({ error: data.error || 'Failed to fetch study plans' }, { status: response.status });
    }
    return NextResponse.json(data);
  } catch (error) {
    console.error('Error fetching study plans:', error);
    return NextResponse.json({ error: 'Internal server error' }, { status: 500 });
  }
}

// POST /api/study-plan  →  create a study plan
export async function POST(req: NextRequest) {
  try {
    const session = await getServerSession(authOptions);
    if (!session?.user?.id) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }

    const { subject, examDate } = await req.json();
    if (!subject?.trim() || !examDate) {
      return NextResponse.json({ error: 'Subject and examDate are required' }, { status: 400 });
    }

    const response = await fetch(`${API_URL}/generate-plan`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ userId: session.user.id, subject, examDate }),
    });

    const data = await response.json();
    if (!response.ok) {
      return NextResponse.json(data, { status: response.status });
    }
    return NextResponse.json(data);
  } catch (error) {
    console.error('Error creating study plan:', error);
    return NextResponse.json({ error: 'Internal server error' }, { status: 500 });
  }
}
