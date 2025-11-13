"use client";

import { useState } from 'react';
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Alert, AlertDescription, AlertTitle } from '@/components/ui/alert';
import { Sparkles, Terminal, Wand2 } from 'lucide-react';
import { analyzeRootCauses } from '@/app/actions';
import { Skeleton } from '@/components/ui/skeleton';

interface AiAnalyzerProps {
  rawData: string;
}

export default function AiAnalyzer({ rawData }: AiAnalyzerProps) {
  const [analysis, setAnalysis] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState(false);

  const handleAnalyze = async () => {
    setIsLoading(true);
    setError(null);
    setAnalysis(null);

    const result = await analyzeRootCauses(rawData);

    if (result.success && result.data) {
      setAnalysis(result.data.rootCauses);
    } else {
      setError(result.error || 'Falha ao obter análise.');
    }
    setIsLoading(false);
  };

  return (
    <Card className="lg:col-span-3">
      <CardHeader>
        <CardTitle className="flex items-center">
          <Wand2 className="mr-2 text-primary" />
          Análise de Causa Raiz com IA
        </CardTitle>
        <CardDescription>
          Utilize IA para identificar as causas mais comuns dos problemas de entrega.
        </CardDescription>
      </CardHeader>
      <CardContent>
        <div className="space-y-4">
          <Button onClick={handleAnalyze} disabled={isLoading} className="w-full">
            {isLoading ? 'Analisando...' : 'Analisar Causas Raízes'}
            <Sparkles className="ml-2 h-4 w-4" />
          </Button>

          {isLoading && (
            <div className="space-y-2 pt-4">
                <Skeleton className="h-4 w-full" />
                <Skeleton className="h-4 w-full" />
                <Skeleton className="h-4 w-4/5" />
            </div>
          )}

          {analysis && (
            <Alert>
              <Terminal className="h-4 w-4" />
              <AlertTitle>Resultados da Análise</AlertTitle>
              <AlertDescription className="prose prose-sm dark:prose-invert">
                <p className="whitespace-pre-wrap">{analysis}</p>
              </AlertDescription>
            </Alert>
          )}
          {error && (
            <Alert variant="destructive">
              <Terminal className="h-4 w-4" />
              <AlertTitle>Erro na Análise</AlertTitle>
              <AlertDescription>{error}</AlertDescription>
            </Alert>
          )}
        </div>
      </CardContent>
    </Card>
  );
}
