import { useSyncExternalStore } from 'react';
import { pythonClient } from './client';

export function usePythonStatus() {
  return useSyncExternalStore(
    pythonClient.subscribe,
    pythonClient.getStatus,
    pythonClient.getStatus,
  );
}

export function usePythonStatusError() {
  return useSyncExternalStore(
    pythonClient.subscribe,
    pythonClient.getStatusError,
    pythonClient.getStatusError,
  );
}

