import axios from 'axios';

const API_BASE_URL = import.meta.env.VITE_API_BASE_URL || 'http://localhost:5000/api';

const client = axios.create({
  baseURL: API_BASE_URL,
  timeout: 20000,
  headers: { 'Content-Type': 'application/json' },
});

/**
 * Requests an audit report for the given URL.
 * Normalizes every failure mode (network down, timeout, 4xx/5xx from our
 * own API) into a single Error with a friendly `message`, so the UI layer
 * never has to know about axios or HTTP internals.
 */
export async function auditWebsite(url) {
  try {
    const response = await client.post('/audit', { url });
    return response.data.data;
  } catch (err) {
    throw new Error(resolveErrorMessage(err));
  }
}

function resolveErrorMessage(err) {
  if (err.code === 'ECONNABORTED') {
    return 'The request took too long. Please try again.';
  }

  if (!err.response) {
    return 'Can\u2019t reach the Page Pulse server. Check your connection and try again.';
  }

  const apiMessage = err.response.data?.error?.message;
  return apiMessage || 'Something went wrong while analyzing that site.';
}
