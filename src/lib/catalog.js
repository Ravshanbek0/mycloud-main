import { useEffect, useState } from "react";
import { API_URL } from "./config";

/**
 * Backenddagi ochiq katalog: xizmatlar va ularning tariflari.
 * Bir marta yuklanadi va barcha sahifalar uchun keshlanadi.
 */
let cache = null;
let inflight = null;

const loadCatalog = () => {
  if (cache) return Promise.resolve(cache);
  if (!inflight) {
    inflight = fetch(`${API_URL}/user-side-services/services-with-tariff-names/`, {
      headers: { Accept: "application/json" },
    })
      .then((res) => {
        if (!res.ok) throw new Error(`HTTP ${res.status}`);
        return res.json();
      })
      .then((data) => {
        cache = Array.isArray(data) ? data : data.results || [];
        return cache;
      })
      .finally(() => {
        inflight = null;
      });
  }
  return inflight;
};

/** Tarif "properties" maydoni — har bir qator alohida imkoniyat. */
export const splitProperties = (text) =>
  String(text || "")
    .split(/\r?\n/)
    .map((s) => s.trim())
    .filter(Boolean);

/** kind: "hosting" | "vps" | "colocation" — shu turdagi tariflar. */
export const useTariffs = (kind) => {
  const [state, setState] = useState({ loading: !cache, error: null, tariffs: pick(cache, kind) });

  useEffect(() => {
    let alive = true;
    if (cache) {
      setState({ loading: false, error: null, tariffs: pick(cache, kind) });
      return undefined;
    }
    loadCatalog()
      .then((data) => alive && setState({ loading: false, error: null, tariffs: pick(data, kind) }))
      .catch((error) => alive && setState({ loading: false, error, tariffs: [] }));
    return () => {
      alive = false;
    };
  }, [kind]);

  return state;
};

function pick(services, kind) {
  if (!services) return [];
  return services
    .flatMap((s) => s.tariffs || [])
    .filter((t) => !kind || t.kind === kind)
    .sort((a, b) => Number(a.starting_price) - Number(b.starting_price));
}

/** Eng arzon narx (xizmat kartalarida "...dan boshlab" uchun). */
export const useStartingPrices = () => {
  const { tariffs, loading } = useTariffs(null);
  const min = {};
  tariffs.forEach((t) => {
    const p = Number(t.starting_price);
    if (!Number.isFinite(p)) return;
    if (min[t.kind] === undefined || p < min[t.kind]) min[t.kind] = p;
  });
  return { prices: min, loading };
};

/** Oddiy ochiq ro'yxat endpointlari (OS, colocation qo'shimchalari) uchun. */
const listCache = {};
export const usePublicList = (path) => {
  const [state, setState] = useState(() => ({ loading: !listCache[path], error: null, items: listCache[path] || [] }));
  useEffect(() => {
    if (listCache[path]) return undefined;
    let alive = true;
    fetch(`${API_URL}${path}`, { headers: { Accept: "application/json" } })
      .then((res) => {
        if (!res.ok) throw new Error(`HTTP ${res.status}`);
        return res.json();
      })
      .then((data) => {
        const items = Array.isArray(data) ? data : data.results || [];
        listCache[path] = items;
        if (alive) setState({ loading: false, error: null, items });
      })
      .catch((error) => alive && setState({ loading: false, error, items: [] }));
    return () => {
      alive = false;
    };
  }, [path]);
  return state;
};
