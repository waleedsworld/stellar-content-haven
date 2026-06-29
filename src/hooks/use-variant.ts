import { useLocation } from 'react-router-dom';

export type Variant = 'a' | 'b';

/**
 * Reads the active A/B variant from the URL query string (`?variant=b`).
 *
 * Any value other than `b` (including a missing param) resolves to the
 * default variant `a`, so the control experience is always the fallback.
 * The lookup is intentionally case-insensitive.
 */
export function useVariant(): Variant {
  const { search } = useLocation();
  const value = new URLSearchParams(search).get('variant')?.toLowerCase();
  return value === 'b' ? 'b' : 'a';
}
