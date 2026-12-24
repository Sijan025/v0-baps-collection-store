"use client"

import { useActionState } from "react"
import { saveSettings } from "@/app/admin/actions"
import { Field, FormMessage, SubmitButton, TextInput } from "@/components/admin/fields"
import type { StoreSettings } from "@/lib/types"

export function SettingsForm({ settings }: { settings: StoreSettings }) {
  const [state, formAction, pending] = useActionState(saveSettings, {})

  return (
    <form action={formAction} className="flex flex-col gap-6">
      <section className="rounded-2xl border border-border bg-card p-6 flex flex-col gap-5">
        <h2 className="text-sm font-semibold uppercase tracking-widest text-foreground">Brand</h2>
        <div className="grid gap-5 sm:grid-cols-2">
          <Field label="Store name" htmlFor="store_name">
            <TextInput
              id="store_name"
              name="store_name"
              required
              maxLength={60}
              defaultValue={settings.store_name}
            />
          </Field>
          <Field label="Store tagline" htmlFor="store_tagline" hint="Shown in the footer and search results.">
            <TextInput
              id="store_tagline"
              name="store_tagline"
              maxLength={300}
              defaultValue={settings.store_tagline}
            />
          </Field>
        </div>
      </section>

      <section className="rounded-2xl border border-border bg-card p-6 flex flex-col gap-5">
        <h2 className="text-sm font-semibold uppercase tracking-widest text-foreground">Hero</h2>
        <div className="grid gap-5 sm:grid-cols-2">
          <Field label="Eyebrow" htmlFor="hero_eyebrow" hint="Small uppercase line above the headline.">
            <TextInput
              id="hero_eyebrow"
              name="hero_eyebrow"
              maxLength={60}
              defaultValue={settings.hero_eyebrow}
            />
          </Field>
          <Field label="Headline" htmlFor="hero_title">
            <TextInput
              id="hero_title"
              name="hero_title"
              maxLength={80}
              defaultValue={settings.hero_title}
            />
          </Field>
          <Field label="Subheadline" htmlFor="hero_subtitle" className="sm:col-span-2">
            <TextInput
              id="hero_subtitle"
              name="hero_subtitle"
              maxLength={120}
              defaultValue={settings.hero_subtitle}
            />
          </Field>
        </div>
      </section>

      <section className="rounded-2xl border border-border bg-card p-6 flex flex-col gap-5">
        <h2 className="text-sm font-semibold uppercase tracking-widest text-foreground">
          Lookbook callout
        </h2>
        <div className="grid gap-5 sm:grid-cols-2">
          <Field label="Eyebrow" htmlFor="lookbook_eyebrow">
            <TextInput
              id="lookbook_eyebrow"
              name="lookbook_eyebrow"
              maxLength={60}
              defaultValue={settings.lookbook_eyebrow}
            />
          </Field>
          <Field label="Title" htmlFor="lookbook_title">
            <TextInput
              id="lookbook_title"
              name="lookbook_title"
              maxLength={80}
              defaultValue={settings.lookbook_title}
            />
          </Field>
          <Field label="Description" htmlFor="lookbook_description" className="sm:col-span-2">
            <TextInput
              id="lookbook_description"
              name="lookbook_description"
              maxLength={300}
              defaultValue={settings.lookbook_description}
            />
          </Field>
        </div>
      </section>

      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <FormMessage state={state} />
        <SubmitButton pending={pending} className="sm:ml-auto">
          Save settings
        </SubmitButton>
      </div>
    </form>
  )
}
