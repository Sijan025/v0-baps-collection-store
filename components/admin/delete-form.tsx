"use client"

import { useActionState } from "react"
import { Trash2 } from "lucide-react"
import type { ActionState } from "@/lib/types"

interface DeleteFormProps {
  action: (state: ActionState, formData: FormData) => Promise<ActionState>
  id: string
  label: string
  confirmMessage: string
}

export function DeleteForm({ action, id, label, confirmMessage }: DeleteFormProps) {
  const [state, formAction, pending] = useActionState(action, {})

  return (
    <form
      action={formAction}
      onSubmit={(event) => {
        if (!window.confirm(confirmMessage)) event.preventDefault()
      }}
      className="flex flex-col items-end gap-1"
    >
      <input type="hidden" name="id" value={id} />
      <button
        type="submit"
        disabled={pending}
        aria-label={label}
        title={label}
        className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-border text-muted-foreground transition-colors hover:border-destructive/60 hover:text-destructive disabled:opacity-50"
      >
        <Trash2 className="h-4 w-4" />
      </button>
      {state.error && (
        <p role="alert" className="max-w-48 text-right text-xs text-destructive">
          {state.error}
        </p>
      )}
    </form>
  )
}
