import CloseIcon from '@mui/icons-material/Close'
import PushPinIcon from '@mui/icons-material/PushPin'
import PushPinOutlinedIcon from '@mui/icons-material/PushPinOutlined'
import { Box, Divider, Drawer, IconButton, Tooltip, Typography } from '@mui/material'
import { useEffect, useRef } from 'react'

import { useSettingsPanelContext } from '../context/SettingsPanelContext'
import { settingsDrawerStyles, settingsPanelControlStyles, settingsPanelHeaderStyles, settingsSidebarStyles } from '../styles/global.styles'
import { LABEL_CLOSE, SETTINGS_PIN_LABEL, SETTINGS_TOGGLE_SHORTCUT_KEY, SETTINGS_UNPIN_LABEL, TOOLBAR_SETTINGS_LABEL } from '../utils/constants'
import { useMinifyMarkup } from '../utils/useMinifyMarkup'

import EditorSettingsContent from './EditorSettingsContent'

import type { ReactElement } from 'react'

const EditorSettingsPanel = (): ReactElement | null => {
  // The panel is always mounted, so it owns the minify side effect; the settings UI below may remount when docking changes.
  useMinifyMarkup()
  const { isSettingsOpen, setIsSettingsOpen, isSettingsPinned, setIsSettingsPinned, canDockSettings, isSettingsDocked, settingsButtonRef } =
    useSettingsPanelContext()
  const pinButtonRef = useRef<HTMLButtonElement>(null)
  const previousRef = useRef({ isOpen: isSettingsOpen, isDocked: isSettingsDocked })

  // Runs after MUI's own focus restoration, so these targets win when the panel closes or switches container.
  useEffect(() => {
    const previous = previousRef.current
    previousRef.current = { isOpen: isSettingsOpen, isDocked: isSettingsDocked }
    if (previous.isOpen && !isSettingsOpen) {
      // Leave focus alone if it is elsewhere (e.g. the editor, when closed via the keyboard shortcut).
      const activeElement = document.activeElement
      const isFocusLost = !activeElement || activeElement === document.body || Boolean(activeElement.closest('#editor-settings'))
      if (isFocusLost) settingsButtonRef.current?.focus()
    } else if (isSettingsOpen && previous.isDocked !== isSettingsDocked) {
      pinButtonRef.current?.focus()
    }
  }, [isSettingsOpen, isSettingsDocked, settingsButtonRef])

  // Cmd/Ctrl+S toggles settings instead of the browser's "Save page". Capture phase so the editor can't swallow it first.
  useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => {
      const isToggleShortcut =
        (event.metaKey || event.ctrlKey) && !event.altKey && !event.shiftKey && event.key.toLowerCase() === SETTINGS_TOGGLE_SHORTCUT_KEY
      if (!isToggleShortcut) return
      event.preventDefault()
      if (!event.repeat) setIsSettingsOpen(!isSettingsOpen)
    }
    window.addEventListener('keydown', handleKeyDown, true)
    return () => window.removeEventListener('keydown', handleKeyDown, true)
  }, [isSettingsOpen, setIsSettingsOpen])

  const handleClose = () => setIsSettingsOpen(false)
  const handleTogglePin = () => setIsSettingsPinned(!isSettingsPinned)
  const pinLabel = isSettingsPinned ? SETTINGS_UNPIN_LABEL : SETTINGS_PIN_LABEL

  const panelBody = (
    <>
      <Box sx={settingsPanelHeaderStyles}>
        <Typography id='editor-settings-title' component='h2' variant='h6'>
          {TOOLBAR_SETTINGS_LABEL}
        </Typography>
        <Box sx={{ display: 'flex' }}>
          {canDockSettings && (
            <Tooltip title={pinLabel} disableInteractive>
              <IconButton ref={pinButtonRef} aria-label={pinLabel} onClick={handleTogglePin} sx={settingsPanelControlStyles}>
                {isSettingsPinned ? <PushPinIcon /> : <PushPinOutlinedIcon />}
              </IconButton>
            </Tooltip>
          )}
          <IconButton aria-label={LABEL_CLOSE} onClick={handleClose} sx={settingsPanelControlStyles}>
            <CloseIcon />
          </IconButton>
        </Box>
      </Box>
      <Divider />
      <EditorSettingsContent />
    </>
  )

  if (isSettingsDocked) {
    if (!isSettingsOpen) return null
    return (
      <Box component='aside' id='editor-settings' aria-labelledby='editor-settings-title' sx={settingsSidebarStyles}>
        {panelBody}
      </Box>
    )
  }

  return (
    <Drawer
      anchor='right'
      open={isSettingsOpen}
      onClose={handleClose}
      ModalProps={{ keepMounted: true }}
      slotProps={{
        paper: { id: 'editor-settings', role: 'dialog', 'aria-modal': true, 'aria-labelledby': 'editor-settings-title', sx: settingsDrawerStyles },
      }}>
      {panelBody}
    </Drawer>
  )
}

export default EditorSettingsPanel
