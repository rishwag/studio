'use server';
/**
 * @fileOverview A baby-related chat AI agent.
 *
 * - chatWithBabyExpert - A function that handles the chat process.
 * - ChatMessage - The type for a single chat message.
 */
import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const ChatMessageSchema = z.object({
  role: z.enum(['user', 'model']),
  content: z.string(),
});
export type ChatMessage = z.infer<typeof ChatMessageSchema>;

export async function chatWithBabyExpert(history: ChatMessage[]): Promise<ChatMessage> {
  return chatFlow(history);
}

const chatFlow = ai.defineFlow(
  {
    name: 'chatFlow',
    inputSchema: z.array(ChatMessageSchema),
    outputSchema: ChatMessageSchema,
  },
  async history => {
    const chat = ai.getmodel().startChat({history});

    const lastUserMessage = history.pop();
    if (!lastUserMessage || lastUserMessage.role !== 'user') {
      throw new Error('Last message must be from the user.');
    }

    const response = await chat.sendMessage(lastUserMessage.content);

    return {
      role: 'model',
      content: response.text,
    };
  }
);
