import type { JSX, ReactNode } from 'react'
import { Link, useLocation } from 'react-router'
import { AppShell, ColorSchemeToggle, Header, Sidebar } from '@wso2/oxygen-ui'
import { LayoutGrid } from '@wso2/oxygen-ui-icons-react'
import { NAV_ITEMS, PRODUCT_NAME } from '../config'

interface AppLayoutProps {
  children: ReactNode
}

/** The id of the nav item whose path best matches the current URL. */
function activeItemFor(pathname: string): string | undefined {
  const matches = NAV_ITEMS.filter((item) =>
    item.path === '/' ? pathname === '/' : pathname === item.path || pathname.startsWith(`${item.path}/`),
  )
  return matches.sort((a, b) => b.path.length - a.path.length)[0]?.id
}

export default function AppLayout({ children }: AppLayoutProps): JSX.Element {
  const { pathname } = useLocation()

  return (
    <AppShell>
      <AppShell.Navbar>
        <Header>
          <Header.Toggle />
          <Header.Brand>
            <Header.BrandLogo>
              {/* Replace with your product logo. */}
              <LayoutGrid size={24} aria-hidden="true" />
            </Header.BrandLogo>
            <Header.BrandTitle>{PRODUCT_NAME}</Header.BrandTitle>
          </Header.Brand>
          <Header.Spacer />
          <Header.Actions>
            <ColorSchemeToggle />
          </Header.Actions>
        </Header>
      </AppShell.Navbar>

      <AppShell.Sidebar>
        <Sidebar activeItem={activeItemFor(pathname)}>
          <Sidebar.Nav>
            <Sidebar.Category>
              {NAV_ITEMS.map(({ id, label, path, icon: Icon }) => (
                <Sidebar.Item key={id} id={id} link={<Link to={path} />}>
                  <Sidebar.ItemIcon>
                    <Icon />
                  </Sidebar.ItemIcon>
                  <Sidebar.ItemLabel>{label}</Sidebar.ItemLabel>
                </Sidebar.Item>
              ))}
            </Sidebar.Category>
          </Sidebar.Nav>
        </Sidebar>
      </AppShell.Sidebar>

      <AppShell.Main>{children}</AppShell.Main>
    </AppShell>
  )
}
