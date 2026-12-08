/* eslint-disable react-refresh/only-export-components */
import { useMediaQuery, useTheme } from '@mui/material'
import React, { createContext, useContext, useMemo, useRef, useState } from 'react'

import { SettingsPanelContextProps } from '../interfaces'
import { SETTINGS_PANEL_PINNED_STORAGE_KEY } from '../utils/constants'
import usePersistentValue from '../utils/usePersistentValue'

const SettingsPanelContext = createContext<SettingsPanelContextProps | undefined>(undefined)

export const SettingsPanelProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const theme = useTheme()
  const canDockSettings = useMediaQuery(theme.breakpoints.up('sm'), { noSsr: true })
  const [isSettingsPinned, setIsSettingsPinned] = usePersistentValue(SETTINGS_PANEL_PINNED_STORAGE_KEY, false)
  // A pinned sidebar stays open across reloads on screens wide enough to dock it.
  const [isSettingsOpen, setIsSettingsOpen] = useState(() => isSettingsPinned && canDockSettings)
  const settingsButtonRef = useRef<HTMLButtonElement>(null)
  const isSettingsDocked = isSettingsPinned && canDockSettings

  const contextValue = useMemo(
    () => ({ isSettingsOpen, setIsSettingsOpen, isSettingsPinned, setIsSettingsPinned, canDockSettings, isSettingsDocked, settingsButtonRef }),
    [isSettingsOpen, isSettingsPinned, setIsSettingsPinned, canDockSettings, isSettingsDocked]
  )

  return <SettingsPanelContext.Provider value={contextValue}>{children}</SettingsPanelContext.Provider>
}

export const useSettingsPanelContext = () => {
  const context = useContext(SettingsPanelContext)
  if (!context) {
    throw new Error('useSettingsPanelContext must be used within a SettingsPanelProvider')
  }
  return context
}
