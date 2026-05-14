export const metadata = {
  title: 'Call Center | ElderCare CRM',
};

export default function CallCenterPage() {
  return (
    <div className="h-full flex flex-col">
      <header className="mb-8">
        <h1 className="text-3xl font-extrabold tracking-tight">Call Center</h1>
        <p className="text-slate-500 mt-1">Manage active WebRTC calls, queue board, and live interactions.</p>
      </header>
      
      <div className="flex-1 bg-card rounded-3xl border border-border shadow-sm p-8 flex items-center justify-center">
        <div className="text-center">
          <h2 className="text-xl font-bold mb-2">WebRTC Phone System</h2>
          <p className="text-slate-500">Agent module preparing WebRTC ICE connection to Exotel...</p>
        </div>
      </div>
    </div>
  );
}
