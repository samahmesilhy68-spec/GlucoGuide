import { useEffect, useState } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';

/**
 * Tracks browser history so the navbar can show back/forward buttons that mirror
 * the browser's own stack. Uses window.history directly to detect whether there
 * is a previous/next entry to navigate to.
 */
export function useNavHistory() {
  const navigate = useNavigate();
  const location = useLocation();
  const [canBack, setCanBack] = useState(false);
  const [canForward, setCanForward] = useState(false);

  useEffect(() => {
    // window.history.length is the total number of entries; index isn't exposed,
    // so we approximate: if length > 1 there is likely a back entry.
    setCanBack(window.history.length > 1);
    setCanForward(false);
  }, [location.pathname]);

  const goBack = () => {
    if (window.history.length > 1) navigate(-1);
  };
  const goForward = () => {
    navigate(1);
  };

  return { canBack, canForward, goBack, goForward };
}
