import { describe, expect, it } from 'vitest'

import { moveWorkingFile, orderWorkingFiles } from '../workingFileOrder'

import type { WorkingFile } from '../../interfaces'

const files: WorkingFile[] = ['a', 'b', 'c'].map((id) => ({
  id,
  fileName: id,
  html: `<p>${id}</p>`,
  text: id,
  amp: '',
  isFileLocked: id === 'b',
}))

describe('orderWorkingFiles', () => {
  it('keeps saved IDs in order, ignores deleted/duplicate IDs, and lists unsaved files first', () => {
    expect(orderWorkingFiles(files, ['b', 'deleted', 'b', 'a'])).toEqual([files[2], files[1], files[0]])
    expect(files.map((file) => file.id)).toEqual(['a', 'b', 'c'])
  })

  it('preserves the current order without preferences and handles empty files', () => {
    expect(orderWorkingFiles(files, [])).toEqual(files)
    expect(orderWorkingFiles([], ['deleted'])).toEqual([])
  })

  it('lists unsaved files newest first, with undated files after dated ones', () => {
    const older = { ...files[0], id: 'older', createdAt: '2026-01-01T00:00:00.000Z' }
    const newer = { ...files[0], id: 'newer', createdAt: '2026-02-01T00:00:00.000Z' }
    const undated = { ...files[0], id: 'undated' }

    expect(orderWorkingFiles([undated, older, files[1], newer], ['b'])).toEqual([newer, older, undated, files[1]])
  })
})

describe('moveWorkingFile', () => {
  it('moves a locked file without changing content or the original array', () => {
    expect(moveWorkingFile(files, 'b', 0)).toEqual([files[1], files[0], files[2]])
    expect(files.map((file) => file.id)).toEqual(['a', 'b', 'c'])
  })

  it.each([-1, 3, 0.5, NaN])('ignores invalid destination %s', (destination) => {
    expect(moveWorkingFile(files, 'a', destination)).toBe(files)
  })

  it('ignores absent IDs and moves that leave the position unchanged', () => {
    expect(moveWorkingFile(files, 'absent', 0)).toBe(files)
    expect(moveWorkingFile(files, 'a', 0)).toBe(files)
    expect(moveWorkingFile([], 'a', 0)).toEqual([])
    expect(moveWorkingFile([files[0]], 'a', 0)).toEqual([files[0]])
  })
})
