
import { useState, useCallback, useRef, useEffect } from "react"

export interface UploadedFile {
  id: string
  file: File
  status: "idle" | "uploading" | "processing" | "error" | "done"
  progress: number
  error?: string
  preview?: string
}

const ALLOWED_TYPES = [
  "application/pdf",
  "application/msword",
  "application/vnd.openxmlformats-officedocument.wordprocessingml.document",
  "image/png",
  "image/jpeg",
  "text/csv",
]

interface UseFileUploadOptions {
  maxFiles?: number
  maxSizeMB?: number
  accept?: string
  onFilesChange?: (files: File[]) => void
  uploadFn?: (file: File, onProgress: (progress: number) => void) => Promise<void>
}

function validateFile(file: File, maxSizeMB: number): string | null {
  if (!ALLOWED_TYPES.includes(file.type)) {
    return "File type not allowed. Allowed: PDF, DOC, DOCX, PNG, JPG, CSV"
  }
  if (file.size > maxSizeMB * 1024 * 1024) {
    return `File size exceeds ${maxSizeMB}MB limit`
  }
  return null
}

function generateId(): string {
  return `${Date.now()}-${Math.random().toString(36).slice(2, 9)}`
}

async function defaultUploadFn(
  file: File,
  onProgress: (progress: number) => void
): Promise<void> {
  const steps = [10, 30, 50, 70, 85, 100]
  for (const progress of steps) {
    onProgress(progress)
    await new Promise((resolve) => setTimeout(resolve, 300))
  }
}

export function useFileUpload(options: UseFileUploadOptions = {}) {
  const {
    maxFiles = 10,
    maxSizeMB = 50,
    onFilesChange,
    uploadFn = defaultUploadFn,
  } = options

  const [files, setFiles] = useState<UploadedFile[]>([])
  const [inputKey, setInputKey] = useState(0)
  const onFilesChangeRef = useRef(onFilesChange)
  const uploadFnRef = useRef(uploadFn)

  useEffect(() => {
    onFilesChangeRef.current = onFilesChange
  }, [onFilesChange])

  useEffect(() => {
    uploadFnRef.current = uploadFn
  }, [uploadFn])

  const notifyParent = useCallback(() => {
    setFiles((currentFiles) => {
      const doneFiles = currentFiles.filter((f) => f.status === "done").map((f) => f.file)
      onFilesChangeRef.current?.(doneFiles)
      return currentFiles
    })
  }, [])

  const simulateUpload = useCallback(
    async (fileId: string) => {
      const updateProgress = (progress: number) => {
        setFiles((prev) =>
          prev.map((f) =>
            f.id === fileId ? { ...f, status: "uploading" as const, progress } : f
          )
        )
      }

      try {
        await uploadFnRef.current(
          files.find((f) => f.id === fileId)!.file,
          updateProgress
        )

        setFiles((prev) =>
          prev.map((f) =>
            f.id === fileId ? { ...f, status: "processing" as const, progress: 100 } : f
          )
        )

        await new Promise((resolve) => setTimeout(resolve, 300))

        setFiles((prev) =>
          prev.map((f) =>
            f.id === fileId ? { ...f, status: "done" as const, progress: 100 } : f
          )
        )
        notifyParent()
      } catch (error) {
        setFiles((prev) =>
          prev.map((f) =>
            f.id === fileId
              ? { ...f, status: "error" as const, error: (error as Error).message }
              : f
          )
        )
      }
    },
    [files, notifyParent]
  )

  const handleFileSelect = useCallback(
    (event: React.ChangeEvent<HTMLInputElement>) => {
      const selectedFiles = Array.from(event.target.files || [])
      if (selectedFiles.length === 0) return

      const validFiles: UploadedFile[] = []
      const errors: string[] = []

      for (const file of selectedFiles) {
        if (files.length + validFiles.length >= maxFiles) {
          errors.push(`Maximum ${maxFiles} files allowed`)
          break
        }
        const error = validateFile(file, maxSizeMB)
        if (error) {
          errors.push(`${file.name}: ${error}`)
          continue
        }

        let preview: string | undefined
        if (file.type.startsWith("image/")) {
          preview = URL.createObjectURL(file)
        }

        validFiles.push({
          id: generateId(),
          file,
          status: "idle",
          progress: 0,
          preview,
        })
      }

      if (errors.length > 0) {
        alert(errors.join("\n"))
      }

      if (validFiles.length > 0) {
        setFiles((prev) => [...prev, ...validFiles])
        setInputKey((k) => k + 1)

        validFiles.forEach((f) => {
          setTimeout(() => simulateUpload(f.id), 100)
        })
      }
    },
    [files.length, maxFiles, maxSizeMB, simulateUpload]
  )

  const removeFile = useCallback(
    (id: string) => {
      setFiles((prev) => {
        const file = prev.find((f) => f.id === id)
        if (file?.preview) URL.revokeObjectURL(file.preview)
        const next = prev.filter((f) => f.id !== id)
        notifyParent()
        return next
      })
    },
    [notifyParent]
  )

  const retryUpload = useCallback(
    (id: string) => {
      setFiles((prev) =>
        prev.map((f) =>
          f.id === id ? { ...f, status: "idle" as const, progress: 0, error: undefined } : f
        )
      )
      setTimeout(() => simulateUpload(id), 100)
    },
    [simulateUpload]
  )

  return {
    files,
    inputKey,
    handleFileSelect,
    removeFile,
    retryUpload,
  }
}

export { validateFile, generateId, ALLOWED_TYPES }