import SettingsIcon from '@mui/icons-material/Settings'
import { Tooltip } from '@mui/material'

import { useSettingsPanelContext } from '../context/SettingsPanelContext'
import { SETTINGS_TOGGLE_ARIA_KEYSHORTCUTS, TOOLBAR_SETTINGS_LABEL } from '../utils/constants'

import { StyledIconButton } from './StyledIconButton'

import type { ReactElement } from 'react'

const EditorSettingsButton = (): ReactElement => {
  const { isSettingsOpen, setIsSettingsOpen, isSettingsDocked, settingsButtonRef } = useSettingsPanelContext()

  return (
    <Tooltip title={TOOLBAR_SETTINGS_LABEL} placement='top' disableInteractive>
      <StyledIconButton
        ref={settingsButtonRef}
        aria-label={TOOLBAR_SETTINGS_LABEL}
        aria-haspopup={isSettingsDocked ? undefined : 'dialog'}
        aria-expanded={isSettingsOpen}
        aria-keyshortcuts={SETTINGS_TOGGLE_ARIA_KEYSHORTCUTS}
        aria-controls={isSettingsOpen ? 'editor-settings' : undefined}
        onClick={() => setIsSettingsOpen(!isSettingsOpen)}>
        <SettingsIcon />
      </StyledIconButton>
    </Tooltip>
  )
}

export default EditorSettingsButton
