import type { JSX } from 'react'
import { Link } from 'react-router'
import { Button, Card, CardContent, PageContent, PageTitle, Stack, Typography } from '@wso2/oxygen-ui'
import { ArrowRight } from '@wso2/oxygen-ui-icons-react'
import { PRODUCT_NAME } from '../config'

export default function HomePage(): JSX.Element {
  return (
    <PageContent>
      {/* The home page uses the product name only. */}
      <title>{PRODUCT_NAME}</title>

      <PageTitle>
        <PageTitle.Header>Home</PageTitle.Header>
        <PageTitle.SubHeader>Welcome to {PRODUCT_NAME}.</PageTitle.SubHeader>
      </PageTitle>

      <Card variant="outlined" sx={{ mt: 4, maxWidth: 640 }}>
        <CardContent>
          <Stack spacing={2} sx={{ alignItems: 'flex-start' }}>
            <Typography variant="h6" component="h2">
              Get started
            </Typography>
            <Typography variant="body2" color="text.secondary">
              The projects page shows the list and edit pattern: search, a sortable table, a side
              panel to add and edit, and a confirmation before deleting. Copy it for your own data.
            </Typography>
            <Button component={Link} to="/projects" variant="outlined" endIcon={<ArrowRight size={16} />}>
              View projects
            </Button>
          </Stack>
        </CardContent>
      </Card>
    </PageContent>
  )
}
