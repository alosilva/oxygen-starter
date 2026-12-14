import type { JSX } from 'react'
import { Button, Dialog, DialogActions, DialogContent, DialogContentText, DialogTitle } from '@wso2/oxygen-ui'

interface ConfirmDeleteDialogProps {
  open: boolean
  /** Lower case, for the title: "project" gives "Delete project?". */
  itemType: string
  /** Kept after closing so the text doesn't change while the dialog fades out. */
  itemName: string
  onCancel: () => void
  onConfirm: () => void
}

export default function ConfirmDeleteDialog({
  open,
  itemType,
  itemName,
  onCancel,
  onConfirm,
}: ConfirmDeleteDialogProps): JSX.Element {
  return (
    <Dialog
      open={open}
      onClose={onCancel}
      maxWidth="xs"
      fullWidth
      aria-labelledby="confirm-delete-title"
      aria-describedby="confirm-delete-description"
      slotProps={{
        paper: {
          // The light theme's paper is translucent white, which turns grey over the modal backdrop and
          // drops the outlined button's orange label below 4.5:1 (WCAG AA, see oxygen-ui issue #558).
          // Light mode's acrylic token is opaque white. Dark mode keeps the theme's paper: it already
          // passes, and its acrylic token is translucent.
          sx: (theme) => theme.applyStyles('light', { backgroundColor: theme.vars?.palette.background.acrylic }),
        },
      }}
    >
      <DialogTitle id="confirm-delete-title">Delete {itemType}?</DialogTitle>
      <DialogContent>
        <DialogContentText id="confirm-delete-description">
          &ldquo;{itemName}&rdquo; will be deleted. You can&apos;t undo this.
        </DialogContentText>
      </DialogContent>
      <DialogActions>
        <Button variant="outlined" onClick={onCancel}>
          Cancel
        </Button>
        <Button variant="contained" color="error" onClick={onConfirm}>
          Delete
        </Button>
      </DialogActions>
    </Dialog>
  )
}
