import { useState, type FormEvent, type JSX } from 'react'
import { Button, DrawerPanel, MenuItem, Stack, TextField } from '@wso2/oxygen-ui'
import { STATUSES, type Project, type ProjectDraft, type ProjectStatus } from './types'

const FORM_ID = 'project-form'

const EMPTY_DRAFT: ProjectDraft = { name: '', description: '', status: 'active' }

interface ProjectDrawerProps {
  open: boolean
  /** The project being edited, or null when adding one. */
  project: Project | null
  onClose: () => void
  onSave: (draft: ProjectDraft) => void
  onDelete: (project: Project) => void
}

export default function ProjectDrawer({ open, project, onClose, onSave, onDelete }: ProjectDrawerProps): JSX.Element {
  return (
    <DrawerPanel open={open} onClose={onClose}>
      <DrawerPanel.Header>
        <DrawerPanel.Title>{project ? 'Edit project' : 'Add project'}</DrawerPanel.Title>
        <DrawerPanel.Actions>
          <DrawerPanel.CloseButton />
        </DrawerPanel.Actions>
      </DrawerPanel.Header>
      {/* Remount the form per record so its fields start from that record's values. */}
      <ProjectForm key={project?.id ?? 'new'} project={project} onSave={onSave} />
      <DrawerPanel.Footer>
        {/* useFlexGap: Stack's default spacing sets child margins, which would override ml: 'auto'. */}
        <Stack direction="row" spacing={1} useFlexGap sx={{ width: '100%', alignItems: 'center' }}>
          {project && (
            <Button color="error" onClick={() => onDelete(project)}>
              Delete
            </Button>
          )}
          <Stack direction="row" spacing={1} useFlexGap sx={{ ml: 'auto' }}>
            <Button variant="outlined" onClick={onClose}>
              Cancel
            </Button>
            <Button variant="contained" type="submit" form={FORM_ID}>
              {project ? 'Save changes' : 'Add project'}
            </Button>
          </Stack>
        </Stack>
      </DrawerPanel.Footer>
    </DrawerPanel>
  )
}

interface ProjectFormProps {
  project: Project | null
  onSave: (draft: ProjectDraft) => void
}

function ProjectForm({ project, onSave }: ProjectFormProps): JSX.Element {
  const [draft, setDraft] = useState<ProjectDraft>(() =>
    project ? { name: project.name, description: project.description, status: project.status } : EMPTY_DRAFT,
  )
  const [submitted, setSubmitted] = useState(false)
  const nameError = submitted && draft.name.trim() === ''

  const update = <K extends keyof ProjectDraft>(key: K, value: ProjectDraft[K]) =>
    setDraft((prev) => ({ ...prev, [key]: value }))

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    setSubmitted(true)
    if (draft.name.trim() === '') return
    onSave({ ...draft, name: draft.name.trim(), description: draft.description.trim() })
  }

  return (
    <DrawerPanel.Body>
      <form id={FORM_ID} onSubmit={handleSubmit} noValidate>
        <Stack spacing={3}>
          <TextField
            labelPlacement="top"
            label="Name"
            required
            fullWidth
            autoFocus
            value={draft.name}
            onChange={(e) => update('name', e.target.value)}
            error={nameError}
            helperText={nameError ? 'Enter a name' : undefined}
          />
          <TextField
            labelPlacement="top"
            label="Description"
            fullWidth
            multiline
            minRows={3}
            value={draft.description}
            onChange={(e) => update('description', e.target.value)}
          />
          {/* Select placeholder text comes from the product team; replace this example text. */}
          <TextField
            select
            labelPlacement="top"
            label="Status"
            placeholder="Select a status"
            fullWidth
            value={draft.status}
            onChange={(e) => update('status', e.target.value as ProjectStatus)}
          >
            {STATUSES.map((s) => (
              <MenuItem key={s.value} value={s.value}>
                {s.label}
              </MenuItem>
            ))}
          </TextField>
        </Stack>
      </form>
    </DrawerPanel.Body>
  )
}
