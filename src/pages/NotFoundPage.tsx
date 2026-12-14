import type { JSX } from 'react'
import { Link } from 'react-router'
import { Button, PageContent, Stack, Typography } from '@wso2/oxygen-ui'
import { tabTitle } from '../config'

export default function NotFoundPage(): JSX.Element {
  return (
    <PageContent>
      <title>{tabTitle('Page not found')}</title>
      <Stack spacing={2} sx={{ alignItems: 'flex-start', mt: 4 }}>
        <Typography variant="h4" component="h1">
          Page not found
        </Typography>
        <Typography color="text.secondary">The page you&apos;re looking for doesn&apos;t exist.</Typography>
        <Button component={Link} to="/" variant="contained">
          Go to home
        </Button>
      </Stack>
    </PageContent>
  )
}
