import { createClient, SupabaseClient } from '@supabase/supabase-js';
import { NextRequest, NextResponse } from 'next/server';

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL || '';
const supabaseServiceKey = process.env.SUPABASE_SERVICE_ROLE_KEY || process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY || '';

// Server-side Supabase client with service role for admin operations
const supabaseAdmin: SupabaseClient = supabaseUrl && supabaseServiceKey
  ? createClient(supabaseUrl, supabaseServiceKey)
  : ({} as SupabaseClient);

export async function GET(request: NextRequest) {
  // Return empty if not configured
  if (!supabaseUrl || !supabaseServiceKey) {
    return NextResponse.json({ events: [], total: 0, offset: 0, limit: 20 });
  }

  try {
    const { searchParams } = new URL(request.url);
    const category = searchParams.get('category');
    const keyword = searchParams.get('keyword');
    const limit = parseInt(searchParams.get('limit') || '20');
    const offset = parseInt(searchParams.get('offset') || '0');

    let query = supabaseAdmin
      .from('events')
      .select('*, organizer:profiles(id, full_name, email)')
      .eq('status', 'approved')
      .order('start_date', { ascending: true })
      .range(offset, offset + limit - 1);

    if (category) {
      query = query.eq('category', category);
    }

    const { data, error, count } = await query;

    if (error) {
      throw error;
    }

    // Client-side keyword filtering
    let filteredData = data || [];
    if (keyword) {
      const lowerKeyword = keyword.toLowerCase();
      filteredData = filteredData.filter(
        (event: any) =>
          event.title.toLowerCase().includes(lowerKeyword) ||
          event.description?.toLowerCase().includes(lowerKeyword) ||
          event.location.toLowerCase().includes(lowerKeyword)
      );
    }

    return NextResponse.json({
      events: filteredData,
      total: count || filteredData.length,
      offset,
      limit,
    });
  } catch (error) {
    console.error('GET /api/events error:', error);
    return NextResponse.json(
      { error: 'Failed to fetch events' },
      { status: 500 }
    );
  }
}

export async function POST(request: NextRequest) {
  // Return error if not configured
  if (!supabaseUrl || !supabaseServiceKey) {
    return NextResponse.json(
      { error: 'Database not configured' },
      { status: 500 }
    );
  }

  try {
    const body = await request.json();
    const {
      title,
      description,
      category,
      start_date,
      end_date,
      location,
      address,
      latitude,
      longitude,
      image_url,
    } = body;

    // Validate required fields
    if (!title || !category || !start_date || !location) {
      return NextResponse.json(
        { error: 'Missing required fields' },
        { status: 400 }
      );
    }

    // Get user from auth header
    const authHeader = request.headers.get('authorization');
    if (!authHeader) {
      return NextResponse.json(
        { error: 'Unauthorized' },
        { status: 401 }
      );
    }

    const token = authHeader.replace('Bearer ', '');
    const { data: { user }, error: authError } = await supabaseAdmin.auth.getUser(token);

    if (authError || !user) {
      return NextResponse.json(
        { error: 'Unauthorized' },
        { status: 401 }
      );
    }

    // Check if user has organizer role
    const { data: profile } = await supabaseAdmin
      .from('profiles')
      .select('role')
      .eq('id', user.id)
      .single();

    if (!profile || (profile.role !== 'organizer' && profile.role !== 'admin')) {
      return NextResponse.json(
        { error: 'Only organizers can create events' },
        { status: 403 }
      );
    }

    // Create event
    const { data, error } = await supabaseAdmin
      .from('events')
      .insert({
        title,
        description,
        category,
        start_date,
        end_date,
        location,
        address,
        latitude,
        longitude,
        image_url,
        organizer_id: user.id,
        status: 'pending',
      })
      .select()
      .single();

    if (error) {
      throw error;
    }

    return NextResponse.json({ event: data }, { status: 201 });
  } catch (error) {
    console.error('POST /api/events error:', error);
    return NextResponse.json(
      { error: 'Failed to create event' },
      { status: 500 }
    );
  }
}
