import type { WorkingFile } from '../interfaces'

// Newest first; files without a creation date (legacy) sort after dated files.
const compareNewestFirst = (a: WorkingFile, b: WorkingFile): number => {
  if (a.createdAt && b.createdAt) return b.createdAt.localeCompare(a.createdAt)
  if (a.createdAt) return -1
  if (b.createdAt) return 1
  return 0
}

/** Files missing from the saved order (e.g. newly created) are listed first, newest first, followed by the saved order. */
export const orderWorkingFiles = (files: WorkingFile[], order: string[]): WorkingFile[] => {
  const remaining = new Map(files.map((file) => [file.id, file]))
  const ordered: WorkingFile[] = []

  for (const id of order) {
    const file = remaining.get(id)
    if (file) {
      ordered.push(file)
      remaining.delete(id)
    }
  }

  const unordered = [...remaining.values()].sort(compareNewestFirst)
  return [...unordered, ...ordered]
}

export const moveWorkingFile = (files: WorkingFile[], id: string, destination: number): WorkingFile[] => {
  const source = files.findIndex((file) => file.id === id)
  if (source < 0 || !Number.isInteger(destination) || destination < 0 || destination >= files.length || source === destination) return files

  const reordered = [...files]
  const [file] = reordered.splice(source, 1)
  reordered.splice(destination, 0, file)
  return reordered
}
