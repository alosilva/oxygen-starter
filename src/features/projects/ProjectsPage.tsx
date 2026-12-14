import { useState, type JSX, type MouseEvent } from 'react'
import {
  Box,
  Button,
  Chip,
  IconButton,
  ListingTable,
  PageContent,
  PageTitle,
  SearchBar,
  Snackbar,
  TablePagination,
  Tooltip,
  Typography,
} from '@wso2/oxygen-ui'
import { FolderKanban, Pencil, Plus, SearchX, Trash2 } from '@wso2/oxygen-ui-icons-react'
import ConfirmDeleteDialog from '../../components/ConfirmDeleteDialog'
import { tabTitle } from '../../config'
import { formatDateTime } from '../../lib/format'
import { useCollection } from '../../lib/useCollection'
import { useListing } from '../../lib/useListing'
import ProjectDrawer from './ProjectDrawer'
import { createSampleProjects, projectStore } from './store'
import { STATUSES, statusInfo, type Project, type ProjectDraft } from './types'

const COLUMN_COUNT = 4

// Defined outside the component so useListing's memo stays stable.
const searchText = (p: Project) => `${p.name} ${p.description}`
const comparators = {
  name: (a: Project, b: Project) => a.name.localeCompare(b.name, undefined, { sensitivity: 'base' }),
  status: (a: Project, b: Project) =>
    STATUSES.findIndex((s) => s.value === a.status) - STATUSES.findIndex((s) => s.value === b.status),
  updatedAt: (a: Project, b: Project) => a.updatedAt.localeCompare(b.updatedAt),
}

export default function ProjectsPage(): JSX.Element {
  const { items, add, update, remove } = useCollection(projectStore, createSampleProjects)
  const listing = useListing(items, { searchText, comparators })

  // Open flags are separate from the record, so titles don't change while panels animate closed.
  const [drawerOpen, setDrawerOpen] = useState(false)
  const [drawerProject, setDrawerProject] = useState<Project | null>(null)
  const [deleteOpen, setDeleteOpen] = useState(false)
  const [deleteTarget, setDeleteTarget] = useState<Project | null>(null)
  const [message, setMessage] = useState<string | null>(null)

  const openAdd = () => {
    setDrawerProject(null)
    setDrawerOpen(true)
  }
  const openEdit = (project: Project) => {
    setDrawerProject(project)
    setDrawerOpen(true)
  }
  const requestDelete = (project: Project) => {
    setDeleteTarget(project)
    setDeleteOpen(true)
  }

  const handleSave = (draft: ProjectDraft) => {
    if (drawerProject) {
      update(drawerProject.id, draft)
      setMessage('Project updated')
    } else {
      add(draft)
      setMessage('Project added')
    }
    setDrawerOpen(false)
  }

  const handleConfirmDelete = () => {
    if (!deleteTarget) return
    remove(deleteTarget.id)
    setDeleteOpen(false)
    if (drawerProject?.id === deleteTarget.id) setDrawerOpen(false)
    setMessage('Project deleted')
  }

  const stop = (event: MouseEvent) => event.stopPropagation()

  return (
    <PageContent>
      <title>{tabTitle('Projects')}</title>

      {/* The page's main action goes in the page title, not in the search toolbar. */}
      <PageTitle>
        <PageTitle.Header>Projects</PageTitle.Header>
        <PageTitle.SubHeader>Manage your projects.</PageTitle.SubHeader>
        <PageTitle.Actions>
          <Button variant="contained" startIcon={<Plus size={18} />} onClick={openAdd}>
            Add project
          </Button>
        </PageTitle.Actions>
      </PageTitle>

      <Box sx={{ mt: 4 }}>
        <ListingTable.Provider
          searchValue={listing.search}
          onSearchChange={listing.setSearch}
          sortField={listing.sortField}
          sortDirection={listing.sortDirection}
          onSortChange={listing.onSortChange}
        >
          <ListingTable.Container>
            {/* Search sits on the left of the toolbar row; the placeholder names what is searched. */}
            <ListingTable.Toolbar
              searchSlot={
                <SearchBar
                  width="standard"
                  placeholder="Search projects"
                  value={listing.search}
                  onChange={(event) => listing.setSearch(event.target.value)}
                  slotProps={{ htmlInput: { 'aria-label': 'Search projects' } }}
                />
              }
            />
            <ListingTable aria-label="Projects">
              <ListingTable.Head>
                <ListingTable.Row>
                  <ListingTable.Cell>
                    <ListingTable.SortLabel field="name">Name</ListingTable.SortLabel>
                  </ListingTable.Cell>
                  <ListingTable.Cell>
                    <ListingTable.SortLabel field="status">Status</ListingTable.SortLabel>
                  </ListingTable.Cell>
                  <ListingTable.Cell>
                    <ListingTable.SortLabel field="updatedAt">Last updated</ListingTable.SortLabel>
                  </ListingTable.Cell>
                  <ListingTable.Cell align="right">Actions</ListingTable.Cell>
                </ListingTable.Row>
              </ListingTable.Head>
              <ListingTable.Body>
                {listing.pageItems.length === 0 ? (
                  <ListingTable.Row>
                    <ListingTable.Cell colSpan={COLUMN_COUNT}>
                      {items.length === 0 ? (
                        <ListingTable.EmptyState
                          illustration={<FolderKanban size={64} aria-hidden="true" />}
                          title="No projects yet"
                          description="Add a project to get started."
                          action={
                            <Button variant="contained" startIcon={<Plus size={16} />} onClick={openAdd}>
                              Add project
                            </Button>
                          }
                        />
                      ) : (
                        <ListingTable.EmptyState
                          illustration={<SearchX size={64} aria-hidden="true" />}
                          title="No matching projects"
                          description="Try a different search."
                        />
                      )}
                    </ListingTable.Cell>
                  </ListingTable.Row>
                ) : (
                  listing.pageItems.map((project) => {
                    const status = statusInfo(project.status)
                    return (
                      <ListingTable.Row key={project.id} hover clickable onClick={() => openEdit(project)}>
                        <ListingTable.Cell>
                          <Typography variant="body2" sx={{ fontWeight: 500 }}>
                            {project.name}
                          </Typography>
                          {project.description && (
                            <Typography variant="body2" color="text.secondary" noWrap sx={{ maxWidth: 420 }}>
                              {project.description}
                            </Typography>
                          )}
                        </ListingTable.Cell>
                        <ListingTable.Cell>
                          <Chip size="small" variant="outlined" label={status.label} color={status.color} />
                        </ListingTable.Cell>
                        <ListingTable.Cell>{formatDateTime(project.updatedAt)}</ListingTable.Cell>
                        <ListingTable.Cell align="right" onClick={stop}>
                          <ListingTable.RowActions>
                            <Tooltip title="Edit">
                              <IconButton
                                size="small"
                                aria-label={`Edit “${project.name}”`}
                                onClick={() => openEdit(project)}
                              >
                                <Pencil size={18} />
                              </IconButton>
                            </Tooltip>
                            <Tooltip title="Delete">
                              <IconButton
                                size="small"
                                aria-label={`Delete “${project.name}”`}
                                onClick={() => requestDelete(project)}
                              >
                                <Trash2 size={18} />
                              </IconButton>
                            </Tooltip>
                          </ListingTable.RowActions>
                        </ListingTable.Cell>
                      </ListingTable.Row>
                    )
                  })
                )}
              </ListingTable.Body>
            </ListingTable>
            {listing.visibleItems.length > 0 && (
              <TablePagination
                component="div"
                count={listing.visibleItems.length}
                page={listing.page}
                rowsPerPage={listing.rowsPerPage}
                rowsPerPageOptions={[5, 10, 25]}
                labelRowsPerPage="Rows per page"
                onPageChange={(_, next) => listing.setPage(next)}
                onRowsPerPageChange={(e) => listing.setRowsPerPage(Number(e.target.value))}
              />
            )}
          </ListingTable.Container>
        </ListingTable.Provider>
      </Box>

      <ProjectDrawer
        open={drawerOpen}
        project={drawerProject}
        onClose={() => setDrawerOpen(false)}
        onSave={handleSave}
        onDelete={requestDelete}
      />

      <ConfirmDeleteDialog
        open={deleteOpen}
        itemType="project"
        itemName={deleteTarget?.name ?? ''}
        onCancel={() => setDeleteOpen(false)}
        onConfirm={handleConfirmDelete}
      />

      <Snackbar
        open={message !== null}
        message={message}
        autoHideDuration={4000}
        onClose={() => setMessage(null)}
        anchorOrigin={{ vertical: 'bottom', horizontal: 'left' }}
      />
    </PageContent>
  )
}
