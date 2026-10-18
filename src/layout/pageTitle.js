import { createContext, useContext, useEffect } from 'react';

/** Lets a page override the document title the layout would otherwise set. */
export const PageTitleContext = createContext(() => {});

export function useDocumentTitle(title) {
  const setTitle = useContext(PageTitleContext);
  useEffect(() => {
    setTitle(title || null);
    return () => setTitle(null);
  }, [setTitle, title]);
}
