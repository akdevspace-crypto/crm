export const metadata = {
  title: 'Reports | ElderCare CRM',
};

export default function ReportsPage() {
  return (
    <div className="h-full flex flex-col">
      <header className="mb-8">
        <h1 className="text-3xl font-extrabold tracking-tight">Analytics & Reports</h1>
        <p className="text-slate-500 mt-1">Review SLA metrics, AI insights, and agent performance data.</p>
      </header>
      
      <div className="flex-1 bg-card rounded-3xl border border-border shadow-sm p-8 flex items-center justify-center">
        <div className="text-center">
          <h2 className="text-xl font-bold mb-2">Performance Analytics</h2>
          <p className="text-slate-500">Aggregating historical data from PostgreSQL...</p>
        </div>
      </div>
    </div>
  );
}
