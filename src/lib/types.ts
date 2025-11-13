export interface Ocorrencia {
  Ocorrencia_ID: number;
  TIPO: string;
  DATA_OCORRENCIA: string;
  CLIENTE_NOME: string;
  CLASSIFICACAO_DESCRI: string | null;
  REMETENTE_NOME: string;
  ORIGEM_DESCRI: string;
  DESTINATARIO_NOME: string;
  DESTINO_DESCRI: string;
  MOTORISTA: string;
  PLACA: string;
  PLACA2: string;
  DATA_VIAGEM: string;
  PEDIDO_CLIENTE: string | null;
  OBSERV: string | null;
  PRODUTO_NOME: string;
  QTD: number;
  PRODUTO_TIPO: string;
  Motivo_Descricao: string | null;
}
