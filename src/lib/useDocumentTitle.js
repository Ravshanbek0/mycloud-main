import { useEffect } from "react";

const DEFAULT_TITLE = typeof document !== "undefined" ? document.title : "MyCloud";

/** Brauzer yorlig'idagi sarlavha: "<sahifa> — MyCloud"; sahifadan chiqilganda asl holiga qaytadi. */
export default function useDocumentTitle(title) {
  useEffect(() => {
    if (!title) return undefined;
    document.title = `${title} — MyCloud`;
    return () => {
      document.title = DEFAULT_TITLE;
    };
  }, [title]);
}
