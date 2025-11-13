'use server';

import { detectDeliveryRootCauses } from '@/ai/flows/detect-delivery-root-causes';

export async function analyzeRootCauses(deliveryData: string) {
  try {
    const result = await detectDeliveryRootCauses({ deliveryData });
    return { success: true, data: result };
  } catch (error) {
    console.error('Error analyzing root causes:', error);
    // It's better to return a generic error message to the client
    return { success: false, error: 'An unexpected error occurred during analysis.' };
  }
}
