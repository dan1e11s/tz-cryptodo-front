import React, { useState, useEffect } from 'react';
import { fetchTokenTransfers } from '../api/tokenTransfers';
import { TransfersTable } from '../components/TransfersTable';
import type { TransferEvent, TransferFilters } from '../types/transfer';

export const Home: React.FC = () => {
  const [filters, setFilters] = useState<TransferFilters>({
    blocks: 50,
    skip: 0,
    limit: 20,
  });

  const [transfers, setTransfers] = useState<TransferEvent[]>([]);
  const [total, setTotal] = useState<number>(0);
  const [loading, setLoading] = useState<boolean>(false);
  const [error, setError] = useState<string | null>(null);

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setFilters((prev) => ({
      ...prev,
      [name]: parseInt(value, 10) || 0,
    }));
  };

  const loadTransfers = async () => {
    setLoading(true);
    setError(null);

    try {
      const response = await fetchTokenTransfers(filters);
      setTransfers(response.data);
      setTotal(response.total);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Unknown error');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (total > 0) {
      const load = async () => {
        setLoading(true);
        setError(null);

        try {
          const response = await fetchTokenTransfers(filters);
          setTransfers(response.data);
          setTotal(response.total);
        } catch (err) {
          setError(err instanceof Error ? err.message : 'Unknown error');
        } finally {
          setLoading(false);
        }
      };
      load();
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [filters.skip]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    loadTransfers();
  };

  const currentPage = Math.floor(filters.skip / filters.limit) + 1;
  const totalPages = Math.ceil(total / filters.limit);

  const handlePreviousPage = () => {
    if (currentPage > 1) {
      const newSkip = (currentPage - 2) * filters.limit;
      setFilters((prev) => ({ ...prev, skip: newSkip }));
    }
  };

  const handleNextPage = () => {
    if (currentPage < totalPages) {
      const newSkip = currentPage * filters.limit;
      setFilters((prev) => ({ ...prev, skip: newSkip }));
    }
  };

  return (
    <div style={styles.container}>
      <h1 style={styles.title}>USDT Transfer Events</h1>

      <form onSubmit={handleSubmit} style={styles.form}>
        <div style={styles.inputsRow}>
          <div style={styles.formGroup}>
            <label style={styles.label}>Blocks:</label>
            <input
              type="number"
              name="blocks"
              value={filters.blocks}
              onChange={handleInputChange}
              min="1"
              max="100"
              required
              style={styles.input}
            />
          </div>

          <div style={styles.formGroup}>
            <label style={styles.label}>Skip:</label>
            <input
              type="number"
              name="skip"
              value={filters.skip}
              onChange={handleInputChange}
              min="0"
              required
              style={styles.input}
            />
          </div>

          <div style={styles.formGroup}>
            <label style={styles.label}>Limit:</label>
            <input
              type="number"
              name="limit"
              value={filters.limit}
              onChange={handleInputChange}
              min="1"
              max="100"
              required
              style={styles.input}
            />
          </div>
        </div>

        <button type="submit" disabled={loading} style={styles.button}>
          {loading ? 'Loading...' : 'Load Transfers'}
        </button>
      </form>

      {total > 0 && (
        <>
          <p style={styles.total}>
            Total transfers found: <strong>{total}</strong>
          </p>
        </>
      )}

      <TransfersTable transfers={transfers} loading={loading} error={error} />

      {total > 0 && !loading && transfers.length > 0 && (
        <div style={styles.pagination}>
          <button
            onClick={handlePreviousPage}
            disabled={currentPage === 1}
            style={styles.paginationButton}
          >
            ← Previous
          </button>

          <span style={styles.pageInfo}>
            Page <strong>{currentPage}</strong> of <strong>{totalPages}</strong>
          </span>

          <button
            onClick={handleNextPage}
            disabled={currentPage === totalPages}
            style={styles.paginationButton}
          >
            Next →
          </button>
        </div>
      )}
    </div>
  );
};

const styles = {
  container: {
    maxWidth: '1200px',
    margin: '0 auto',
  },
  title: {
    fontSize: '24px',
    fontWeight: 'bold',
    marginBottom: '20px',
    color: '#000000',
  },
  form: {
    border: '1px solid #000000',
    padding: '20px',
    marginBottom: '20px',
  },
  inputsRow: {
    display: 'flex',
    gap: '20px',
    marginBottom: '20px',
  },
  formGroup: {
    flex: 1,
  },
  label: {
    display: 'block',
    fontSize: '14px',
    fontWeight: 'bold',
    color: '#000000',
    marginBottom: '5px',
  },
  input: {
    width: '100%',
    padding: '8px',
    border: '1px solid #000000',
    fontSize: '14px',
    backgroundColor: '#ffffff',
    color: '#000000',
  } as React.CSSProperties,
  button: {
    backgroundColor: '#000000',
    color: '#ffffff',
    padding: '10px 20px',
    border: 'none',
    fontSize: '14px',
    fontWeight: 'bold',
    cursor: 'pointer',
    width: '100%',
  } as React.CSSProperties,
  total: {
    fontSize: '16px',
    color: '#000000',
    marginBottom: '10px',
    textAlign: 'center' as const,
    padding: '10px',
    border: '1px solid #000000',
  },
  pagination: {
    display: 'flex',
    justifyContent: 'center',
    alignItems: 'center',
    gap: '20px',
    padding: '20px',
    border: '1px solid #000000',
    marginTop: '20px',
  },
  paginationButton: {
    backgroundColor: '#000000',
    color: '#ffffff',
    padding: '8px 16px',
    border: 'none',
    fontSize: '14px',
    fontWeight: 'bold',
    cursor: 'pointer',
  } as React.CSSProperties,
  pageInfo: {
    fontSize: '14px',
    color: '#000000',
  },
};
