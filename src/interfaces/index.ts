export type ThemeMode = 'light' | 'dark' | 'system'

export interface EditorActionProps {
  isMenuItem?: boolean
  onAction?: () => void
  autoFocus?: boolean
  tabIndex?: number
}

export interface SenderSettings {
  host: string
  port: string
  username: string
  pass: string
  from: string
}

export interface EmailData {
  testaddress: string[]
  testsubject: string
  htmlversion: string
  textversion: string
  ampversion: string
  host: string
  port: string
  username: string
  pass: string
  from: string
}

export interface WorkingFile {
  id: string
  fileName: string
  html: string
  text: string
  amp: string
  isFileLocked: boolean
  createdAt?: string
}

export interface WorkingFilePreferences {
  workingFileOrder: string[]
}

export interface EditorContextProps {
  html: string
  setHtml: (html: string) => void
  originalHtml: string
  setOriginalHtml: (html: string) => void
  text: string
  setText: (text: string) => void
  amp: string
  setAmp: (amp: string) => void
  workingFileID: string
  setWorkingFileID: (id: string) => void
  deletedWorkingFileID: string
  setDeletedWorkingFileID: (id: string) => void
  workingFileName: string
  setWorkingFileName: (name: string) => void
  files: WorkingFile[]
  setFiles: React.Dispatch<React.SetStateAction<WorkingFile[]>>
  isFileLocked: boolean
  setIsFileLocked: (isFileLocked: boolean) => void
  editorFontSize: number
  setEditorFontSize: (fontSize: number) => void
}

export interface ThemeSettingsContextProps {
  isDarkMode: boolean
  setIsDarkMode: React.Dispatch<React.SetStateAction<boolean>>
  isPreviewDarkMode: boolean
  setIsPreviewDarkMode: React.Dispatch<React.SetStateAction<boolean>>
  appColorScheme: string
  setAppColorScheme: React.Dispatch<React.SetStateAction<string>>
}

export interface EmailSettingsContextProps {
  subject: string
  setSubject: (subject: string) => void
  emailAddresses: string[]
  setEmailAddresses: React.Dispatch<React.SetStateAction<string[]>>
  inputSenderSettings: SenderSettings
  setInputSenderSettings: React.Dispatch<React.SetStateAction<SenderSettings>>
}

export interface EditorConfigContextProps {
  isMinifyEnabled: boolean
  setIsMinifyEnabled: (isMinifyEnabled: boolean) => void
  isWordWrapEnabled: boolean
  setIsWordWrapEnabled: (isWordWrapEnabled: boolean) => void
  isPreventThreadingEnabled: boolean
  setIsPreventThreadingEnabled: (isPreventThreadingEnabled: boolean) => void
  activeEditor: string
  setActiveEditor: (editor: string) => void
  hideWorkingFiles: boolean
  setHideWorkingFiles: React.Dispatch<React.SetStateAction<boolean>>
}

export interface SettingsPanelContextProps {
  isSettingsOpen: boolean
  setIsSettingsOpen: (isSettingsOpen: boolean) => void
  isSettingsPinned: boolean
  setIsSettingsPinned: (isSettingsPinned: boolean) => void
  canDockSettings: boolean
  isSettingsDocked: boolean
  settingsButtonRef: React.RefObject<HTMLButtonElement | null>
}
