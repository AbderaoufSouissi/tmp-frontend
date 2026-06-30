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
import {
  Empty,
  EmptyContent,
  EmptyDescription,
  EmptyHeader,
  EmptyMedia,
  EmptyTitle,
} from "@/components/ui/empty"
import { cn } from "@/lib/utils"
import { useFileUpload } from "../../../hooks/useFileUpload"

function getFileIcon(type: string) {
  if (type.startsWith("image/")) return ImageIcon
  return FileIcon
}

function formatSize(bytes: number) {
  if (bytes < 1024) return `${bytes} B`
  if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(1)} KB`
  return `${(bytes / (1024 * 1024)).toFixed(1)} MB`
}

interface TicketAttachmentUploadProps {
  onFilesChange?: (files: File[]) => void
  maxFiles?: number
  maxSizeMB?: number
  accept?: string
  className?: string
}

export function TicketAttachmentUpload({
  onFilesChange,
  maxFiles = 10,
  maxSizeMB = 50,
  accept = ".pdf,.doc,.docx,.png,.jpg,.jpeg,.csv",
  className,
}: TicketAttachmentUploadProps) {
  const { files, inputKey, handleFileSelect, removeFile, retryUpload } = useFileUpload({
    maxFiles,
    maxSizeMB,
    accept,
    onFilesChange,
  })

  const doneFiles = files.filter((f) => f.status === "done")

  return (
    <div className={cn("space-y-3", className)}>
      <Empty className="border border-dashed relative py-3">
  <EmptyHeader className="gap-1">
    <EmptyMedia variant="icon" className="size-8">
      <Upload className="size-4" />
    </EmptyMedia>
    <EmptyTitle className="text-sm">Click to attach files</EmptyTitle>
    <EmptyDescription className="text-xs">
      PDF, DOC, PNG, JPG, CSV · Max 300MB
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
        </EmptyContent>
      </Empty>

      {files.length > 0 && (
        <div className="grid grid-cols-2 gap-2">
          {files.map((uploadedFile) => {
            const Icon = getFileIcon(uploadedFile.file.type)
            return (
              <Attachment
                size="xs"
                key={uploadedFile.id}
                state={uploadedFile.status}
                className="w-full"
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