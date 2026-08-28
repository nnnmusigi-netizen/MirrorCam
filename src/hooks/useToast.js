import { useCallback, useEffect, useRef, useState } from 'react';

/** 화면 가운데에 잠깐 떴다 사라지는 안내 문구를 관리한다. */
export default function useToast(duration = 2000) {
  const [message, setMessage] = useState('');
  const timerRef = useRef(null);

  const show = useCallback(
    (text) => {
      if (timerRef.current) clearTimeout(timerRef.current);
      setMessage(text);
      timerRef.current = setTimeout(() => {
        timerRef.current = null;
        setMessage('');
      }, duration);
    },
    [duration]
  );

  useEffect(() => () => {
    if (timerRef.current) clearTimeout(timerRef.current);
  }, []);

  return { message, show };
}
