import { GroupChatView } from "@/features/chat/components/group-chat-view";

type GroupChatPageProps = {
  params: Promise<{
    tripId: string;
  }>;
};

export default async function GroupChatPage({ params }: GroupChatPageProps) {
  const { tripId } = await params;

  return <GroupChatView tripId={tripId} />;
}
