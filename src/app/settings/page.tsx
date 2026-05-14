export const metadata = {
  title: 'Settings | ElderCare CRM',
};

export default function SettingsPage() {
  return (
    <div className="h-full flex flex-col">
      <header className="mb-8">
        <h1 className="text-3xl font-extrabold tracking-tight">System Settings</h1>
        <p className="text-slate-500 mt-1">Configure integrations, agents, Exotel Webhooks, and security roles.</p>
      </header>
      
      <div className="flex-1 bg-card rounded-3xl border border-border shadow-sm p-8 flex items-center justify-center">
        <div className="text-center">
          <h2 className="text-xl font-bold mb-2">Configuration Hub</h2>
          <p className="text-slate-500">Loading system preferences...</p>
        </div>
      </div>
    </div>
  );
}
