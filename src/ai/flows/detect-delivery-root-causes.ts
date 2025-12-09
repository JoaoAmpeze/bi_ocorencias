'use server';

import { ai } from '@/ai/genkit';
import { z } from 'zod';
import type { Ocorrencia } from '@/lib/types';
import MarkdownIt from 'markdown-it';

export async function analyzeOcorrencias(ocorrencias: Ocorrencia[]): Promise<string> {
  if (ocorrencias.length === 0) {
    return '<p>Não há dados para analisar.</p>';
  }

  const result = await analyzeOcorrenciasFlow(ocorrencias);
  const md = new MarkdownIt();
  return md.render(result);
}

const OcorrenciaSchema = z.object({
  Ocorrencia_ID: z.number(),
  TIPO: z.string(),
  DATA_OCORRENCIA: z.string(),
  CLIENTE_NOME: z.string(),
  CLASSIFICACAO_DESCRI: z.string().nullable(),
  REMETENTE_NOME: z.string(),
  ORIGEM_DESCRI: z.string(),
  DESTINATARIO_NOME: z.string(),
  DESTINO_DESCRI: z.string(),
  MOTORISTA: z.string(),
  PLACA: z.string(),
  PLACA2: z.string(),
  DATA_VIAGEM: z.string(),
  PEDIDO_CLIENTE: z.string().nullable(),
  OBSERV: z.string().nullable(),
  PRODUTO_NOME: z.string(),
  QTD: z.number(),
  PRODUTO_TIPO: z.string(),
  Motivo_Descricao: z.string().nullable(),
});

const analyzeOcorrenciasFlow = ai.defineFlow(
  {
    name: 'analyzeOcorrenciasFlow',
    inputSchema: z.array(OcorrenciaSchema),
    outputSchema: z.string(),
  },
  async (ocorrencias) => {
    const prompt = `
      Você é um especialista em logística e análise de dados. Sua tarefa é analisar um conjunto de dados de ocorrências de entrega e identificar as principais causas-raiz dos problemas.

      Baseado nos dados a seguir, forneça uma análise concisa e acionável em formato de bullet points.
      
      ## Principais Pontos a Analisar:
      - **Padrões Recorrentes:** Identifique os tipos de ocorrência mais comuns (ex: Avaria, Falta, Devolução).
      - **Clientes/Destinos Problemáticos:** Verifique se há clientes ou cidades de destino com uma frequência desproporcional de problemas.
      - **Produtos Afetados:** Note se determinados produtos são mais suscetíveis a ocorrências.
      - **Possíveis Causas:** Com base nas observações e motivos, sugira as causas mais prováveis para os problemas (ex: problemas na embalagem, erros de agendamento, recusa do cliente).
      - **Recomendações:** Ofereça 2 ou 3 sugestões práticas e diretas para mitigar os problemas identificados.

      Formate a saída em **Markdown**. Use títulos e listas para organizar a informação.

      ## Dados de Ocorrências:
      \`\`\`json
      ${JSON.stringify(ocorrencias, null, 2)}
      \`\`\`
    `;

    const llmResponse = await ai.generate({
      prompt: prompt,
      model: 'gemini-2.5-flash',
      config: {
        temperature: 0.2,
      },
    });

    return llmResponse.text;
  }
);