export interface TransferEvent {
  blockNumber: number;
  transactionHash: string;
  from: string;
  to: string;
  amount: string;
}

export interface TokenTransfersResponse {
  total: number;
  skip: number;
  limit: number;
  data: TransferEvent[];
}

export interface TransferFilters {
  blocks: number;
  skip: number;
  limit: number;
}
