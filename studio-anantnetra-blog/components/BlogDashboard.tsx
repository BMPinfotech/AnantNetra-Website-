import {useEffect, useMemo, useState} from 'react'
import {useClient} from 'sanity'
import {IntentLink} from 'sanity/router'
import {Badge, Box, Card, Flex, Grid, Heading, Spinner, Stack, Text} from '@sanity/ui'

type PostSummary = {
  _id: string
  title: string
  slug: string
  publishedAt?: string
  updatedAt: string
}

type DashboardData = {
  published: number
  drafts: number
  recent: PostSummary[]
  latestPublished: PostSummary[]
}

const DASHBOARD_QUERY = `{
  "published": count(*[_type == "post" && !(_id in path("drafts.**"))]),
  "drafts": count(*[_type == "post" && _id in path("drafts.**")]),
  "recent": *[_type == "post"] | order(_updatedAt desc)[0...5]{
    _id,
    title,
    "slug": slug.current,
    "updatedAt": _updatedAt
  },
  "latestPublished": *[_type == "post" && !(_id in path("drafts.**"))] | order(publishedAt desc)[0...5]{
    _id,
    title,
    "slug": slug.current,
    publishedAt,
    "updatedAt": _updatedAt
  }
}`

function formatDate(value?: string) {
  if (!value) return 'Not published'
  return new Intl.DateTimeFormat('en-IN', {
    dateStyle: 'medium',
    timeStyle: 'short',
  }).format(new Date(value))
}

function PostList({items}: {items: PostSummary[]}) {
  if (!items.length) {
    return <Text muted>No articles yet.</Text>
  }

  return (
    <Stack gap={3}>
      {items.map((item) => (
        <IntentLink
          key={item._id}
          intent="edit"
          params={{id: item._id.replace(/^drafts\./, ''), type: 'post'}}
          style={{textDecoration: 'none'}}
        >
          <Card padding={3} radius={2} tone="default">
            <Stack gap={2}>
              <Text weight="semibold">{item.title || 'Untitled article'}</Text>
              <Text size={1} muted>
                {item.publishedAt ? formatDate(item.publishedAt) : formatDate(item.updatedAt)}
              </Text>
            </Stack>
          </Card>
        </IntentLink>
      ))}
    </Stack>
  )
}

export default function BlogDashboard() {
  const client = useClient({apiVersion: '2025-08-15'})
  const [data, setData] = useState<DashboardData | null>(null)
  const [error, setError] = useState<string | null>(null)

  useEffect(() => {
    let active = true
    const rawClient = client.withConfig({perspective: 'raw'})

    rawClient
      .fetch<DashboardData>(DASHBOARD_QUERY)
      .then((result) => {
        if (active) setData(result)
      })
      .catch((reason: unknown) => {
        if (!active) return
        const message = reason instanceof Error ? reason.message : 'Unable to load dashboard data.'
        setError(message)
      })

    return () => {
      active = false
    }
  }, [client])

  const metrics = useMemo(
    () => [
      {label: 'Published articles', value: data?.published ?? 0},
      {label: 'Draft articles', value: data?.drafts ?? 0},
    ],
    [data],
  )

  return (
    <Box padding={[3, 4]}>
      <Stack gap={5}>
        <Flex
          align={['stretch', 'center']}
          direction={['column', 'row']}
          justify="space-between"
          gap={3}
          wrap="wrap"
        >
          <Stack gap={3}>
            <Heading
              as="h1"
              size={3}
              style={{lineHeight: 1.25, margin: 0}}
            >
              Blog publishing dashboard
            </Heading>
            <Text
              as="p"
              muted
              size={2}
              style={{lineHeight: 1.5, margin: 0}}
            >
              Manage AnantNetra articles, drafts and publishing activity.
            </Text>
          </Stack>
          <IntentLink
            intent="create"
            params={{type: 'post'}}
            style={{display: 'block', textDecoration: 'none', width: 'fit-content'}}
          >
            <Card padding={3} radius={2} tone="positive">
              <Text weight="semibold">Create new blog</Text>
            </Card>
          </IntentLink>
        </Flex>

        {error ? (
          <Card padding={4} radius={2} tone="critical">
            <Text>{error}</Text>
          </Card>
        ) : null}

        {!data && !error ? <Spinner muted /> : null}

        {data ? (
          <>
            <Grid gridTemplateColumns={[1, 2]} gap={3}>
              {metrics.map((metric) => (
                <Card key={metric.label} padding={4} radius={2} shadow={1}>
                  <Stack gap={2}>
                    <Text size={1} muted>
                      {metric.label}
                    </Text>
                    <Heading size={4}>{metric.value}</Heading>
                  </Stack>
                </Card>
              ))}
            </Grid>

            <Grid gridTemplateColumns={[1, 2]} gap={4}>
              <Card padding={4} radius={2} shadow={1}>
                <Stack gap={4}>
                  <Flex align="center" gap={2}>
                    <Heading size={2}>Recently updated</Heading>
                    <Badge tone="primary">{data.recent.length}</Badge>
                  </Flex>
                  <PostList items={data.recent} />
                </Stack>
              </Card>
              <Card padding={4} radius={2} shadow={1}>
                <Stack gap={4}>
                  <Flex align="center" gap={2}>
                    <Heading size={2}>Recently published</Heading>
                    <Badge tone="positive">{data.latestPublished.length}</Badge>
                  </Flex>
                  <PostList items={data.latestPublished} />
                </Stack>
              </Card>
            </Grid>
          </>
        ) : null}
      </Stack>
    </Box>
  )
}
