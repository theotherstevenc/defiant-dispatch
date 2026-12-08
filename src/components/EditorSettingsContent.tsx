import { Box, Stack, Typography } from '@mui/material'

import { visuallyHiddenStyles } from '../styles/global.styles'
import { SETTINGS_APPEARANCE_LABEL, SETTINGS_CONTENT_OPTIONS_LABEL, SETTINGS_FONT_SIZE_LABEL, SETTINGS_SENDING_LABEL } from '../utils/constants'

import FontSizeControls from './FontSizeControls'
import InputMarkupSettings from './InputMarkupSettings'
import InputSenderSettings from './InputSenderSettings'
import InputThemeToggle from './InputThemeToggle'
import InputToggleEditorTheme from './InputToggleEditorTheme'
import InputTogglePreviewTheme from './InputTogglePreviewTheme'

import type { ReactElement } from 'react'

const EditorSettingsContent = (): ReactElement => (
  <Stack spacing={3} useFlexGap sx={{ p: 2, overflowY: 'auto', minHeight: 0 }}>
    <Stack component='section' aria-labelledby='content-options-heading' spacing={1} useFlexGap>
      <Typography id='content-options-heading' component='h3' sx={visuallyHiddenStyles}>
        {SETTINGS_CONTENT_OPTIONS_LABEL}
      </Typography>
      <InputMarkupSettings />
    </Stack>
    <Stack component='section' aria-labelledby='sending-settings-heading' spacing={2} useFlexGap>
      <Typography id='sending-settings-heading' component='h3' sx={visuallyHiddenStyles}>
        {SETTINGS_SENDING_LABEL}
      </Typography>
      <InputSenderSettings />
    </Stack>
    <Stack component='section' aria-labelledby='appearance-settings-heading' spacing={2} useFlexGap>
      <Typography id='appearance-settings-heading' component='h3' sx={visuallyHiddenStyles}>
        {SETTINGS_APPEARANCE_LABEL}
      </Typography>
      <Stack spacing={1}>
        <Typography component='h4' variant='body2'>
          {SETTINGS_FONT_SIZE_LABEL}
        </Typography>
        <Box sx={{ display: 'flex', gap: 1 }}>
          <FontSizeControls />
        </Box>
      </Stack>
      <InputThemeToggle />
      <InputToggleEditorTheme />
      <InputTogglePreviewTheme />
    </Stack>
  </Stack>
)

export default EditorSettingsContent
