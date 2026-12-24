import { SettingsForm } from "@/components/admin/settings-form"
import { getSettings } from "@/lib/data"

export default async function AdminSettingsPage() {
  const settings = await getSettings()

  return (
    <div className="flex flex-col gap-8">
      <div>
        <h1 className="text-3xl font-bold tracking-tight text-foreground">Store settings</h1>
        <p className="mt-2 text-sm text-muted-foreground">
          Brand name, hero copy, and the lookbook callout on the home page.
        </p>
      </div>

      <SettingsForm settings={settings} />
    </div>
  )
}
