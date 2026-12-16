import {revalidatePath, revalidateTag} from 'next/cache'
import {NextResponse, type NextRequest} from 'next/server'
import {parseBody} from 'next-sanity/webhook'

type WebhookPayload = {
  _type?: string
  slug?: {
    current?: string
  }
}

export async function POST(request: NextRequest) {
  const secret = process.env.SANITY_WEBHOOK_SECRET

  if (!secret) {
    console.error('SANITY_WEBHOOK_SECRET is not configured.')
    return NextResponse.json(
      {error: 'Webhook secret is not configured.'},
      {status: 500},
    )
  }

  let parsed: {
    isValidSignature: boolean | null
    body: WebhookPayload | null
  }
  try {
    parsed = await parseBody<WebhookPayload>(request, secret, true)
  } catch (error) {
    console.error('Unable to parse Sanity webhook.', error)
    return NextResponse.json(
      {error: 'Unable to parse webhook.'},
      {status: 400},
    )
  }

  if (!parsed.isValidSignature) {
    return NextResponse.json({error: 'Invalid signature.'}, {status: 401})
  }

  if (!parsed.body || parsed.body._type !== 'post') {
    return NextResponse.json({error: 'Invalid post payload.'}, {status: 400})
  }

  revalidateTag('post', 'max')
  revalidatePath('/blog')
  revalidatePath('/sitemap.xml')
  revalidatePath('/rss.xml')

  const slug = parsed.body.slug?.current
  if (slug) {
    revalidatePath(`/blog/${slug}`)
  }

  return NextResponse.json({revalidated: true, slug})
}
