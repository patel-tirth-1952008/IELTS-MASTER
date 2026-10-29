import { NextResponse } from 'next/server';
import { connectDB } from '@/lib/mongodb';
import Submission from '@/models/Submission';
import { verifyToken } from '@/lib/auth';

export async function GET(req, { params }) {
  try {
    await connectDB();

    // 1. Verify User Session
    const user = await verifyToken(req);
    if (!user) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }

    const { id } = params;
    if (!id) {
      return NextResponse.json({ error: 'Submission ID is required' }, { status: 400 });
    }

    // 2. Fetch Submission Record
    const submission = await Submission.findById(id);
    if (!submission) {
      return NextResponse.json({ error: 'Submission not found' }, { status: 404 });
    }

    // 3. IDOR Defense: Verify strict ownership or admin status
    const submissionUserId = submission.userId ? submission.userId.toString() : '';
    const currentUserId = user.id ? user.id.toString() : (user._id ? user._id.toString() : '');

    if (submissionUserId !== currentUserId && user.role !== 'admin') {
      return NextResponse.json({ error: 'Forbidden: You do not have permission to view this submission' }, { status: 403 });
    }

    return NextResponse.json({ success: true, submission }, { status: 200 });
  } catch (error) {
    console.error('Error fetching submission:', error);
    return NextResponse.json({ error: 'Internal Server Error' }, { status: 500 });
  }
}
