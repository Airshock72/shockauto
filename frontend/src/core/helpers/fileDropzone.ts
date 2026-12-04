import type { DroppedFile } from 'src/core/types/fileDropzone.ts'

export const imageAccept = 'image/jpeg,image/png'

export const bytesInMegabyte = 1024 * 1024

export const defaultMaxFileSizeMb = 10

export const limitNoticeDuration = 2600

export const isAcceptedFile = (file: File, accept: string): boolean =>
  accept.split(',').some((rawType) => {
    const type = rawType.trim()
    return type.endsWith('/*') ? file.type.startsWith(type.slice(0, -1)) : file.type === type
  })

export const toDroppedFile = (file: File): DroppedFile => ({
  id: crypto.randomUUID(),
  file,
  previewUrl: URL.createObjectURL(file)
})
