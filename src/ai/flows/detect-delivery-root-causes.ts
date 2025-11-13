 'use server';
/**
 * @fileOverview A Genkit flow that uses generative AI to analyze delivery data and correlate seemingly disparate data points
 * to discover common root causes of delivery exceptions.
 *
 * - detectDeliveryRootCauses - A function that handles the detection of delivery root causes.
 * - DetectDeliveryRootCausesInput - The input type for the detectDeliveryRootCauses function.
 * - DetectDeliveryRootCausesOutput - The return type for the detectDeliveryRootCauses function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const DetectDeliveryRootCausesInputSchema = z.object({
  deliveryData: z
    .string()
    .describe("A string containing the delivery data to analyze. Each row should represent a delivery with fields like 'Ocorrencia_ID', 'TIPO', 'DATA_OCORRENCIA', 'CLIENTE_NOME', 'CLASSIFICACAO_DESCRI', 'REMETENTE_NOME', 'ORIGEM_DESCRI', 'DESTINATARIO_NOME', 'DESTINO_DESCRI', 'MOTORISTA', 'PLACA', 'PLACA2', 'DATA_VIAGEM', 'PEDIDO_CLIENTE', 'OBSERV', 'PRODUTO_NOME', 'QTD', 'PRODUTO_TIPO', and 'Motivo_Descricao'."),
});
export type DetectDeliveryRootCausesInput = z.infer<typeof DetectDeliveryRootCausesInputSchema>;

const DetectDeliveryRootCausesOutputSchema = z.object({
  rootCauses: z
    .string()
    .describe('A summary of the common root causes of delivery exceptions identified in the data.'),
});
export type DetectDeliveryRootCausesOutput = z.infer<typeof DetectDeliveryRootCausesOutputSchema>;

export async function detectDeliveryRootCauses(input: DetectDeliveryRootCausesInput): Promise<DetectDeliveryRootCausesOutput> {
  return detectDeliveryRootCausesFlow(input);
}

const prompt = ai.definePrompt({
  name: 'detectDeliveryRootCausesPrompt',
  input: {schema: DetectDeliveryRootCausesInputSchema},
  output: {schema: DetectDeliveryRootCausesOutputSchema},
  prompt: `You are an AI data analyst tasked with identifying the root causes of delivery exceptions.

Analyze the following delivery data, which includes information about each delivery such as its ID, type, date, client, classification, remitter, origin, destination, driver, vehicle, trip date, client order, observations, product name, quantity, product type, and reason for the exception. This will be used as context to determine potential causes.

Delivery Data:
{{{deliveryData}}}

Identify and summarize the common root causes of these delivery exceptions. Focus on patterns and correlations between different data points to uncover underlying issues. Consider the types of exceptions (e.g., falta, devolução, avaria), the clients involved, the products affected, and any recurring patterns in the descriptions or observations.

Summarize your findings in a concise and actionable report.

Your analysis MUST be very clear, concise, and accurate.
`,config: {model: 'googleai/gemini-2.5-flash'}
});

const detectDeliveryRootCausesFlow = ai.defineFlow(
  {
    name: 'detectDeliveryRootCausesFlow',
    inputSchema: DetectDeliveryRootCausesInputSchema,
    outputSchema: DetectDeliveryRootCausesOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
