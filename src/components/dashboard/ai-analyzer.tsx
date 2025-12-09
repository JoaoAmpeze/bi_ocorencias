'use client';

import { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Wand2, RefreshCw } from 'lucide-react';
import { Alert, AlertDescription, AlertTitle } from '@/components/ui/alert';
import { analyzeOcorrencias } from '@/ai/flows/detect-delivery-root-causes';
import { Ocorrencia } from '@/lib/types';
import { Skeleton } from '@/components/ui/skeleton';

interface AiAnalyzerProps {
  data: Ocorrencia[];
}

export default function AiAnalyzer({ data }: AiAnalyzerProps) {
  const [analysis, setAnalysis] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleAnalyze = async () => {
    setLoading(true);
    setError(null);
    setAnalysis(null);
    try {
      // Limiting the data sent to the AI to avoid overly large payloads.
      const sampleData = data.slice(0, 100);
      const result = await analyzeOcorrencias(sampleData);
      setAnalysis(result);
    } catch (e) {
      console.error(e);
      setError('Ocorreu um erro ao analisar os dados. Tente novamente.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <Card>
      <CardHeader>
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3">
             <div className="bg-primary p-2 rounded-lg">
                <Wand2 className="text-primary-foreground" />
              </div>
            <div>
              <CardTitle>Análise com IA</CardTitle>
              <CardDescription>
                Use a IA para identificar as principais causas de problemas nas entregas.
              </CardDescription>
            </div>
          </div>
          <Button onClick={handleAnalyze} disabled={loading || data.length === 0}>
            {loading ? (
              <RefreshCw className="mr-2 h-4 w-4 animate-spin" />
            ) : (
              <Wand2 className="mr-2 h-4 w-4" />
            )}
            Analisar Dados
          </Button>
        </div>
      </CardHeader>
      {(loading || analysis || error) && (
        <CardContent>
          {loading && (
             <div className="space-y-2">
                <Skeleton className="h-4 w-full" />
                <Skeleton className="h-4 w-full" />
                <Skeleton className="h-4 w-3/4" />
            </div>
          )}
          {error && (
            <Alert variant="destructive">
              <AlertTitle>Erro na Análise</AlertTitle>
              <AlertDescription>{error}</AlertDescription>
            </Alert>
          )}
          {analysis && (
            <Alert>
              <AlertTitle className="flex items-center"><Wand2 className="mr-2"/> Insights da IA</AlertTitle>
              <AlertDescription>
                <div className="prose prose-sm dark:prose-invert" dangerouslySetInnerHTML={{ __html: analysis }} />
              </AlertDescription>
            </Alert>
          )}
        </CardContent>
      )}
    </Card>
  );
}