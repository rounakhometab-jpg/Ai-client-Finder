import { NextRequest, NextResponse } from 'next/server';
import { searchBusinesses } from '@/lib/business-search';
import { WebsiteStatusFilter } from '@/lib/types';

export async function GET(req: NextRequest) {
  try {
    const { searchParams } = new URL(req.url);
    const query = searchParams.get('query') || 'Restaurant';
    const location = searchParams.get('location') || 'Muzaffarpur, Bihar';
    const rating = searchParams.get('rating') || 'any';
    const websiteStatus = (searchParams.get('websiteStatus') || 'all') as WebsiteStatusFilter;
    const limit = parseInt(searchParams.get('limit') || '20', 10);

    const result = await searchBusinesses({
      query,
      location,
      rating,
      websiteStatus,
      limit
    });

    return NextResponse.json({
      success: true,
      data: result.businesses,
      total: result.total,
      potentialLeadsCount: result.potentialLeadsCount,
    });
  } catch (error) {
    console.error('API /api/search error:', error);
    return NextResponse.json(
      { success: false, error: 'Unable to retrieve business listing data. Please check parameters.' },
      { status: 500 }
    );
  }
}

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const { query = 'Restaurant', location = 'Muzaffarpur, Bihar', rating = 'any', websiteStatus = 'all', limit = 20 } = body;

    const result = await searchBusinesses({
      query,
      location,
      rating,
      websiteStatus: websiteStatus as WebsiteStatusFilter,
      limit
    });

    return NextResponse.json({
      success: true,
      data: result.businesses,
      total: result.total,
      potentialLeadsCount: result.potentialLeadsCount,
    });
  } catch (error) {
    console.error('API POST /api/search error:', error);
    return NextResponse.json(
      { success: false, error: 'Unable to process business search.' },
      { status: 500 }
    );
  }
}
