'use server';

import { categorizeServiceDescription, CategorizeServiceDescriptionInput } from '@/ai/flows/categorize-service-descriptions';

export async function categorizeServiceDescriptionAction(input: CategorizeServiceDescriptionInput) {
  try {
    const data = await categorizeServiceDescription(input);
    return { data };
  } catch (e: any) {
    console.error(e);
    return { error: e.message || 'An unknown error occurred.' };
  }
}
