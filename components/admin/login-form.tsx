"use client"

import { useActionState } from "react"
import { signIn } from "@/app/admin/actions"
import { Field, FormMessage, SubmitButton, TextInput } from "@/components/admin/fields"

export function LoginForm() {
  const [state, formAction, pending] = useActionState(signIn, {})

  return (
    <form action={formAction} className="flex flex-col gap-5">
      <Field label="Email" htmlFor="email">
        <TextInput
          id="email"
          name="email"
          type="email"
          autoComplete="email"
          required
          placeholder="you@example.com"
        />
      </Field>
      <Field label="Password" htmlFor="password">
        <TextInput
          id="password"
          name="password"
          type="password"
          autoComplete="current-password"
          required
        />
      </Field>

      <FormMessage state={state} />

      <SubmitButton pending={pending} pendingLabel="Signing in..." className="w-full py-3">
        Sign in
      </SubmitButton>
    </form>
  )
}
