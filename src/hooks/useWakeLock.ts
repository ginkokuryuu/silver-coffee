import { useCallback, useEffect, useRef, useState } from 'react';

export type WakeLockStatus = 'idle' | 'active' | 'unsupported' | 'error';

export function useWakeLock(shouldKeepAwake: boolean) {
  const isSupported =
    typeof navigator !== 'undefined' && 'wakeLock' in navigator && typeof navigator.wakeLock?.request === 'function';

  const [status, setStatus] = useState<WakeLockStatus>(isSupported ? 'idle' : 'unsupported');
  const sentinelRef = useRef<WakeLockSentinel | null>(null);
  const enabledRef = useRef(shouldKeepAwake);
  enabledRef.current = shouldKeepAwake;

  const release = useCallback(async () => {
    const sentinel = sentinelRef.current;
    sentinelRef.current = null;
    if (sentinel && !sentinel.released) {
      try {
        await sentinel.release();
      } catch {
        // Ignore release errors when browser already released the lock
      }
    }
    setStatus(isSupported ? 'idle' : 'unsupported');
  }, [isSupported]);

  const acquire = useCallback(async () => {
    if (!isSupported) {
      setStatus('unsupported');
      return false;
    }

    if (sentinelRef.current && !sentinelRef.current.released) {
      setStatus('active');
      return true;
    }

    try {
      const sentinel = await navigator.wakeLock.request('screen');
      sentinelRef.current = sentinel;
      setStatus('active');

      const handleRelease = () => {
        sentinelRef.current = null;
        if (!enabledRef.current) {
          setStatus('idle');
        }
      };

      sentinel.addEventListener('release', handleRelease);
      return true;
    } catch {
      setStatus('error');
      return false;
    }
  }, [isSupported]);

  useEffect(() => {
    if (shouldKeepAwake) {
      void acquire();
    } else {
      void release();
    }
  }, [shouldKeepAwake, acquire, release]);

  useEffect(() => {
    if (!isSupported) return;

    const handleVisibilityChange = () => {
      if (document.visibilityState === 'visible' && enabledRef.current) {
        void acquire();
      }
    };

    document.addEventListener('visibilitychange', handleVisibilityChange);
    return () => {
      document.removeEventListener('visibilitychange', handleVisibilityChange);
    };
  }, [isSupported, acquire]);

  useEffect(() => {
    return () => {
      void release();
    };
  }, [release]);

  return {
    status,
    isSupported,
    acquire,
    release,
  };
}
