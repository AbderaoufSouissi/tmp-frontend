
import { useState, useCallback, useRef, useEffect } from "react"
import { XIcon, FileIcon, ImageIcon, AlertCircleIcon, RefreshCwIcon, Upload } from "lucide-react"
import {
  Attachment,
  AttachmentAction,
  AttachmentActions,
  AttachmentContent,
  AttachmentDescription,
  AttachmentMedia,
  AttachmentTitle,
} from "@/components/ui/attachment"
import { Spinner } from "@/components/ui/spinner"
import { Button } from "@/components/ui/button"
import {
  Empty,
  EmptyContent,
  EmptyDescription,
  EmptyHeader,
  EmptyMedia,
  EmptyTitle,
} from "@/components/ui/empty"
import { cn } from "@/lib/utils"

const ALLOWED_TYPES = [
  "application/pdf",
  "application/msword",
  "application/vnd.openxmlformats-officedocument.wordprocessingml.document",
  "image/png",
  "image/jpeg",
  "text/csv",
]

interface UploadedFile {
  id: string
  file: File
  status: "idle" | "uploading" | "processing" | "error" | "done"
  progress: number
  error?: string
  preview?: string
}

interface FileUploadProps {
  onFilesChange: (files: File[]) => void
  maxFiles?: number
  maxSizeMB?: number
  accept?: string
  className?: string
}

function getFileIcon(type: string) {
  if (type.startsWith("image/")) return ImageIcon
  return FileIcon
}

function formatSize(bytes: number) {
  if (bytes < 1024) return `${bytes} B`
  if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(1)} KB`
  return `${(bytes / (1024 * 1024)).toFixed(1)} MB`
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

function generateId() {
  return `${Date.now()}-${Math.random().toString(36).slice(2, 9)}`
}

export function FileUpload({
  onFilesChange,
  maxFiles = 10,
  maxSizeMB = 50,
  accept = ".pdf,.doc,.docx,.png,.jpg,.jpeg,.csv",
  className,
}: FileUploadProps) {
  const [files, setFiles] = useState<UploadedFile[]>([])
  const [inputKey, setInputKey] = useState(0)
  const onFilesChangeRef = useRef(onFilesChange)

  useEffect(() => {
    onFilesChangeRef.current = onFilesChange
  }, [onFilesChange])

  const notifyParent = useCallback(() => {
    setFiles((currentFiles) => {
      const doneFiles = currentFiles.filter((f) => f.status === "done").map((f) => f.file)
      onFilesChangeRef.current(doneFiles)
      return currentFiles
    })
  }, [])

  const simulateUpload = useCallback(
    (fileId: string) => {
      const steps = [10, 30, 50, 70, 85, 100]
      let currentStep = 0

      const updateProgress = () => {
        setFiles((prev) =>
          prev.map((f) => {
            if (f.id !== fileId) return f
            if (currentStep >= steps.length) {
              return { ...f, status: "processing" as const, progress: 100 }
            }
            const progress = steps[currentStep]
            currentStep++
            if (progress === 100) {
              setTimeout(() => {
                setFiles((p) =>
                  p.map((ff) =>
                    ff.id === fileId ? { ...ff, status: "done" as const, progress: 100 } : ff
                  )
                )
                notifyParent()
              }, 300)
            }
            return { ...f, status: "uploading" as const, progress }
          })
        )
        if (currentStep < steps.length) {
          setTimeout(updateProgress, 300)
        }
      }

      updateProgress()
    },
    [notifyParent]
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

  const removeFile = useCallback((id: string) => {
    setFiles((prev) => {
      const file = prev.find((f) => f.id === id)
      if (file?.preview) URL.revokeObjectURL(file.preview)
      const next = prev.filter((f) => f.id !== id)
      notifyParent()
      return next
    })
  }, [notifyParent])

  const retryUpload = useCallback((id: string) => {
    setFiles((prev) =>
      prev.map((f) =>
        f.id === id ? { ...f, status: "idle" as const, progress: 0, error: undefined } : f
      )
    )
    setTimeout(() => simulateUpload(id), 100)
  }, [simulateUpload])

  const doneFiles = files.filter((f) => f.status === "done")

  return (
    <div className={cn("space-y-3", className)}>
      <Empty className="border border-dashed relative">
        <EmptyHeader>
          <EmptyMedia variant="icon">
            <Upload />
          </EmptyMedia>
          <EmptyTitle>Click to attach files</EmptyTitle>
          <EmptyDescription>
            PDF, DOC, PNG, JPG, CSV Max size of 50MB
          </EmptyDescription>
        </EmptyHeader>
        <EmptyContent>
          <input
            type="file"
            key={inputKey}
            multiple
            accept={accept}
            onChange={handleFileSelect}
            className="absolute inset-0 w-full h-full opacity-0 cursor-pointer"
            aria-label="Attach files"
          />
          <Button variant="outline" size="sm" className="pointer-events-none">
            Upload Files
          </Button>
        </EmptyContent>
      </Empty>

      {files.length > 0 && (
        <div className="flex flex-col gap-2">
          {files.map((uploadedFile) => {
            const Icon = getFileIcon(uploadedFile.file.type)
            return (
              <Attachment
                key={uploadedFile.id}
                state={uploadedFile.status}
                className="w-full max-w-xs"
              >
                <AttachmentMedia variant={uploadedFile.preview ? "image" : "icon"}>
                  {uploadedFile.status === "uploading" || uploadedFile.status === "processing" ? (
                    <Spinner className="h-5 w-5" />
                  ) : uploadedFile.preview ? (
                    <img src={uploadedFile.preview} alt={uploadedFile.file.name} />
                  ) : (
                    <Icon className="h-5 w-5" />
                  )}
                </AttachmentMedia>
              <AttachmentContent>
                <AttachmentTitle>{uploadedFile.file.name}</AttachmentTitle>
                <AttachmentDescription>
                  {uploadedFile.status === "error"
                    ? uploadedFile.error || "Upload failed"
                    : uploadedFile.status === "uploading" || uploadedFile.status === "processing"
                    ? `Uploading · ${uploadedFile.progress}%`
                    : formatSize(uploadedFile.file.size)}
                </AttachmentDescription>
              </AttachmentContent>
              <AttachmentActions>
                {uploadedFile.status === "error" && (
                  <AttachmentAction
                    variant="outline"
                    size="icon-xs"
                    onClick={() => retryUpload(uploadedFile.id)}
                    aria-label="Retry upload"
                    title="Retry"
                  >
                    <RefreshCwIcon className="h-3.5 w-3.5" />
                  </AttachmentAction>
                )}
                <AttachmentAction
                  variant="ghost"
                  size="icon-xs"
                  onClick={() => removeFile(uploadedFile.id)}
                  aria-label={`Remove ${uploadedFile.file.name}`}
                  title="Remove"
                  disabled={uploadedFile.status === "uploading" || uploadedFile.status === "processing"}
                >
                  <XIcon className="h-3.5 w-3.5" />
                </AttachmentAction>
              </AttachmentActions>
            </Attachment>
          )
        })}
        </div>
      )}

      {files.some((f) => f.status === "error") && (
        <div className="text-sm text-destructive flex items-center gap-1.5">
          <AlertCircleIcon className="h-4 w-4" />
          Some files failed to upload. Click retry or remove them.
        </div>
      )}

      {doneFiles.length > 0 && (
        <div className="text-xs text-muted-foreground">
          {doneFiles.length} file{doneFiles.length !== 1 ? "s" : ""} ready
        </div>
      )}
    </div>
  )
}