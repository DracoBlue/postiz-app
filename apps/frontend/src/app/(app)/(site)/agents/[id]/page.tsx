import { Metadata } from 'next';
import { Agent } from '@gitroom/frontend/components/agents/agent';
import { AgentChat } from '@gitroom/frontend/components/agents/agent.chat';
import { brandName } from '@gitroom/helpers/utils/brand.name';
export const metadata: Metadata = {
  title: `${brandName()} - Agent`,
  description: '',
};
export default async function Page() {
  return (
    <AgentChat />
  );
}
