import { NextResponse } from 'next/server'
import { CONTACT_SHORTLINKS } from '@/lib/contact-shortlinks'

export function GET() {
  return NextResponse.redirect(CONTACT_SHORTLINKS.telegram, {
    status: 302,
    headers: {
      'Cache-Control': 'no-store',
      'X-Robots-Tag': 'noindex, nofollow',
    },
  })
}
