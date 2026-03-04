import Link from "next/link";
import { ArrowLeft, Settings } from "lucide-react";

export const metadata = {
  title: "Settings | Admin | Praxis Casion",
  description: "Admin settings.",
};

export default function SettingsPage() {
  return (
    <div className="space-y-8">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-4">
          <Link
            href="/admin"
            className="p-2 text-muted-foreground hover:text-foreground hover:bg-secondary rounded transition-colors"
          >
            <ArrowLeft className="w-5 h-5" />
          </Link>
          <div>
            <h1 className="text-2xl font-medium tracking-tight">Settings</h1>
            <p className="text-sm text-muted-foreground mt-1">
              Configure admin settings
            </p>
          </div>
        </div>
      </div>

      {/* Coming Soon */}
      <div className="flex flex-col items-center justify-center py-24 text-center">
        <Settings className="w-12 h-12 text-muted-foreground mb-4" />
        <h2 className="text-lg font-medium">Settings</h2>
        <p className="text-sm text-muted-foreground mt-2 max-w-md">
          Advanced settings are managed through Strapi CMS Admin Panel.
          This interface will be available in a future update.
        </p>
        <a
          href={process.env.STRAPI_URL || "http://localhost:1337/admin"}
          target="_blank"
          rel="noopener noreferrer"
          className="mt-6 inline-flex items-center gap-2 px-4 py-2 bg-secondary text-foreground text-sm font-medium rounded hover:bg-secondary/80 transition-colors"
        >
          Open Strapi Admin
        </a>
      </div>
    </div>
  );
}
