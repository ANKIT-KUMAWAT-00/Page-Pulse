import { useCallback, useRef, useState } from 'react';
import { auditWebsite } from '../services/auditService';

export const AUDIT_STATUS = {
  IDLE: 'idle',
  LOADING: 'loading',
  SUCCESS: 'success',
  ERROR: 'error',
};

/**
 * Owns the full lifecycle of a single audit request so <Home> can stay a
 * thin composition layer. Guards against out-of-order responses (a slow
 * first request resolving after a faster second one) by tagging each
 * request with a ticket and ignoring any response that isn't the latest.
 */
export function useAudit() {
  const [status, setStatus] = useState(AUDIT_STATUS.IDLE);
  const [data, setData] = useState(null);
  const [errorMessage, setErrorMessage] = useState('');
  const latestTicket = useRef(0);

  const runAudit = useCallback(async (url) => {
    const ticket = latestTicket.current + 1;
    latestTicket.current = ticket;
    setStatus(AUDIT_STATUS.LOADING);
    setErrorMessage('');

    try {
      const result = await auditWebsite(url);
      if (latestTicket.current !== ticket) return; // a newer request superseded this one
      setData(result);
      setStatus(AUDIT_STATUS.SUCCESS);
    } catch (err) {
      if (latestTicket.current !== ticket) return;
      setErrorMessage(err.message || 'Something went wrong. Please try again.');
      setStatus(AUDIT_STATUS.ERROR);
    }
  }, []);

  const reset = useCallback(() => {
    setStatus(AUDIT_STATUS.IDLE);
    setData(null);
    setErrorMessage('');
  }, []);

  return { status, data, errorMessage, runAudit, reset };
}
