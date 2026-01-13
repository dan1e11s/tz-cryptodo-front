import React from 'react';
import type { TransferEvent } from '../types/transfer';
import { shortenAddress, formatAmount } from '../utils/formatters';

interface TransfersTableProps {
  transfers: TransferEvent[];
  loading: boolean;
  error: string | null;
}

export const TransfersTable: React.FC<TransfersTableProps> = ({
  transfers,
  loading,
  error,
}) => {
  if (loading) {
    return (
      <div style={styles.messageContainer}>
        <div style={styles.loader}></div>
        <p style={styles.loadingText}>Loading transfers...</p>
      </div>
    );
  }

  if (error) {
    return (
      <div style={styles.errorContainer}>
        <div style={styles.errorIcon}>⚠️</div>
        <p style={styles.errorTitle}>Oops! Something went wrong</p>
        <p style={styles.errorMessage}>{error}</p>
      </div>
    );
  }

  if (transfers.length === 0) {
    return (
      <div style={styles.messageContainer}>
        <p style={styles.emptyText}>No transfers found</p>
      </div>
    );
  }

  return (
    <div style={styles.tableContainer}>
      <table style={styles.table}>
        <thead>
          <tr>
            <th style={styles.th}>Block</th>
            <th style={styles.th}>Tx Hash</th>
            <th style={styles.th}>From</th>
            <th style={styles.th}>To</th>
            <th style={styles.th}>Amount (USDT)</th>
          </tr>
        </thead>
        <tbody>
          {transfers.map((transfer, index) => (
            <tr key={`${transfer.transactionHash}-${index}`} style={styles.tr}>
              <td style={styles.td}>{transfer.blockNumber}</td>
              <td style={styles.td}>
                <a
                  href={`https://etherscan.io/tx/${transfer.transactionHash}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  style={styles.link}
                >
                  {shortenAddress(transfer.transactionHash)}
                </a>
              </td>
              <td style={styles.td}>
                <a
                  href={`https://etherscan.io/address/${transfer.from}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  style={styles.link}
                >
                  {shortenAddress(transfer.from)}
                </a>
              </td>
              <td style={styles.td}>
                <a
                  href={`https://etherscan.io/address/${transfer.to}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  style={styles.link}
                >
                  {shortenAddress(transfer.to)}
                </a>
              </td>
              <td style={styles.td}>{formatAmount(transfer.amount)}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

const styles = {
  tableContainer: {
    overflowX: 'auto' as const,
    border: '1px solid #000000',
  },
  table: {
    width: '100%',
    borderCollapse: 'collapse' as const,
    backgroundColor: '#ffffff',
  },
  th: {
    backgroundColor: '#000000',
    color: '#ffffff',
    padding: '16px',
    textAlign: 'left' as const,
    fontWeight: 'bold',
    fontSize: '14px',
    border: '1px solid #000000',
  },
  tr: {
    borderBottom: '1px solid #000000',
  } as React.CSSProperties,
  td: {
    padding: '16px',
    fontSize: '14px',
    color: '#000000',
    border: '1px solid #000000',
  },
  link: {
    color: '#000000',
    textDecoration: 'none',
  } as React.CSSProperties,
  messageContainer: {
    display: 'flex',
    flexDirection: 'column' as const,
    justifyContent: 'center',
    alignItems: 'center',
    padding: '40px 20px',
    backgroundColor: '#ffffff',
    border: '1px solid #000000',
    minHeight: '300px',
  },
  errorContainer: {
    display: 'flex',
    flexDirection: 'column' as const,
    justifyContent: 'center',
    alignItems: 'center',
    padding: '40px 20px',
    backgroundColor: '#ffffff',
    border: '1px solid #000000',
    minHeight: '300px',
  },
  errorIcon: {
    fontSize: '48px',
  },
  errorTitle: {
    fontSize: '18px',
    color: '#000000',
    fontWeight: 'bold',
    margin: '10px 0',
  },
  errorMessage: {
    fontSize: '14px',
    color: '#000000',
    margin: 0,
  },
  loader: {
    width: '50px',
    height: '50px',
    border: '4px solid #ffffff',
    borderTop: '4px solid #000000',
    borderRadius: '50%',
    animation: 'spin 1s linear infinite',
  },
  loadingText: {
    fontSize: '16px',
    color: '#000000',
    margin: '10px 0 0 0',
  },
  emptyIcon: {
    fontSize: '48px',
  },
  emptyText: {
    fontSize: '18px',
    color: '#000000',
    fontWeight: 'bold',
    margin: '10px 0',
  },
  emptySubtext: {
    fontSize: '14px',
    color: '#000000',
    margin: '10px 0 0 0',
  },
};
