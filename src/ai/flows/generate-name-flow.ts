'use server';

import { ai } from '@/ai/genkit';
import { z } from 'zod';
import { babyNames } from '@/lib/baby-names';

const GenerateNameInputSchema = z.object({
  gender: z.enum(['All', 'Boy', 'Girl', 'Unisex']).default('All'),
  origin: z.string().default('All'),
  startsWith: z.string().length(1).or(z.string().length(0)).default('All'),
  dislikedNames: z.array(z.string()).optional().describe('A list of names to avoid.'),
});

const BabyNameSchema = z.object({
  name: z.string().describe('The generated baby name.'),
  meaning: z.string().describe('The meaning of the name.'),
  gender: z.enum(['Boy', 'Girl', 'Unisex']).describe('The gender associated with the name.'),
  origin: z.string().describe('The cultural or linguistic origin of the name.'),
});

export type GenerateNameInput = z.infer<typeof GenerateNameInputSchema>;
export type BabyNameOutput = z.infer<typeof BabyNameSchema>;

const generateNameFlow = ai.defineFlow(
  {
    name: 'generateNameFlow',
    inputSchema: GenerateNameInputSchema,
    outputSchema: BabyNameSchema,
  },
  async (input) => {

    const existingNames = babyNames.map(n => n.name).join(', ');

    const { output } = await ai.generate({
      prompt: `
        You are a creative expert in baby names. Your task is to generate a single, unique baby name based on the following criteria.
        Avoid common or overused names. Try to find interesting and beautiful names.

        Criteria:
        - Gender: ${input.gender === 'All' ? 'Any' : input.gender}
        - Origin: ${input.origin === 'All' || input.origin === 'Any' ? 'Any' : input.origin}
        - IMPORTANT: The name MUST start with the letter: ${input.startsWith === 'All' ? 'Any' : input.startsWith}

        Do not generate any of the following names: ${input.dislikedNames?.join(', ') || 'None'}.
        
        Here are some examples of names already in our system, try to suggest something different: ${existingNames.substring(0, 200)}...

        Return only the name, its meaning, gender, and origin in a JSON object.
      `,
      output: {
        schema: BabyNameSchema,
      },
      model: 'googleai/gemini-1.5-flash',
      config: {
        temperature: 1.0,
      }
    });

    return output!;
  }
);

export async function generateName(input: GenerateNameInput): Promise<BabyNameOutput> {
  return generateNameFlow(input);
}
