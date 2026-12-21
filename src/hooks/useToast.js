import { useCallback, useRef, useState } from 'react';

export function useToast() {
  const [toast, setToast] = useState({ visible: false, message: '', icon: 'bi-info-circle' });
  const timerRef = useRef(null);

  const showToast = useCallback((message, icon = 'bi-info-circle') => {
    setToast({ visible: true, message, icon });
    if (timerRef.current) clearTimeout(timerRef.current);
    timerRef.current = setTimeout(() => {
      setToast((prev) => ({ ...prev, visible: false }));
    }, 3400);
  }, []);

  return { toast, showToast };
}
