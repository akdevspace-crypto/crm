import { ConversationSidebar } from '@/components/omnichannel/ConversationSidebar';
import { ConversationThread } from '@/components/omnichannel/ConversationThread';
import { Customer360Panel } from '@/components/omnichannel/Customer360Panel';

export const metadata = {
  title: 'Omnichannel | ElderCare CRM',
};

export default function OmnichannelPage() {
  return (
    <div className="absolute inset-0 bg-background rounded-tl-2xl overflow-hidden flex border-t border-l border-border shadow-2xl">
      <ConversationSidebar />
      <ConversationThread />
      <Customer360Panel />
    </div>
  );
}
