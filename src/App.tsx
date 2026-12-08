import './App.css'
import { Box, CssBaseline, ThemeProvider } from '@mui/material'

import { EditorContainer, EditorConfigActions, EditorContentDelivery, EditorSettingsPanel } from './components'
import { EditorProvider } from './context/EditorContext'
import { SettingsPanelProvider } from './context/SettingsPanelContext'
import { editorWorkspaceRowStyles, editorWorkspaceStyles } from './styles/global.styles'
import { usePreferredTheme } from './utils/usePreferredTheme'

function App() {
  const theme = usePreferredTheme()

  return (
    <EditorProvider>
      <ThemeProvider theme={theme}>
        <CssBaseline />
        <SettingsPanelProvider>
          <Box sx={{ pt: 1, flexShrink: 0 }}>
            <EditorContentDelivery />
          </Box>
          <Box component='main' sx={editorWorkspaceStyles}>
            <Box sx={editorWorkspaceRowStyles}>
              <EditorContainer />
              <EditorSettingsPanel />
            </Box>
            <EditorConfigActions />
          </Box>
        </SettingsPanelProvider>
      </ThemeProvider>
    </EditorProvider>
  )
}

export default App
