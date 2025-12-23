import { revalidateTag } from 'next/cache'
import { type NextRequest, NextResponse } from 'next/server'
import { parseBody } from 'next-sanity/webhook'

// Note: You'll need to set this environment variable in Vercel/your hosting provider
const SANITY_REVALIDATE_SECRET = process.env.SANITY_REVALIDATE_SECRET;

export async function POST(req: NextRequest) {
  try {
    if (!SANITY_REVALIDATE_SECRET) {
      return new Response('Missing secret', { status: 401 });
    }

    const { body, isValidSignature } = await parseBody<{ _type: string }>(
      req,
      SANITY_REVALIDATE_SECRET
    );

    if (!isValidSignature) {
      return new Response('Invalid signature', { status: 401 });
    }

    if (!body?._type) {
      return new Response('Bad request', { status: 400 });
    }

    // Invalidate the cache for the specific document type (Next 16 requires a cache profile)
    revalidateTag(body._type, 'max');

    return NextResponse.json({ revalidated: true, now: Date.now(), type: body._type });
  } catch (err: any) {
    console.error(err);
    return new Response(err.message, { status: 500 });
  }
}