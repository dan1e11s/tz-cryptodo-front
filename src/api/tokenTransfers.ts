import axios from 'axios';
import type { TokenTransfersResponse, TransferFilters } from '../types/transfer';

const API_BASE_URL = import.meta.env.VITE_API_BASE_URL || 'http://localhost:3000';

export const fetchTokenTransfers = async (
  filters: TransferFilters
): Promise<TokenTransfersResponse> => {
  try {
    const response = await axios.get<TokenTransfersResponse>(
      `${API_BASE_URL}/token-transfers`,
      {
        params: {
          blocks: filters.blocks,
          skip: filters.skip,
          limit: filters.limit,
        },
      }
    );
    return response.data;
  } catch (error) {
    if (axios.isAxiosError(error)) {
      throw new Error(error.response?.data?.message || 'Failed to fetch transfers');
    }
    throw error;
  }
};
