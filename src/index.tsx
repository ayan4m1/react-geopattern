import { ElementType, HTMLAttributes } from 'react';
import { generate, Pattern, PatternOptions } from 'geopattern';

const moduleCache = new Map<string, Pattern>();

// Without options, the key is the input string itself.
const getCacheKey = (string: string, options?: PatternOptions): string =>
  options ? JSON.stringify([string, options]) : string;

/**
 * Create and cache or return a cached GeoPattern object.
 *
 * @param string The data to hash. Combined with options (if any) to form the cache key.
 * @param options? PatternOptions, see GeoPattern docs.
 * @param cache? Map to use as a cache. If none is passed, a module-level cache is used.
 * @returns A Pattern object.
 */
export const useGeoPattern = (
  string: string,
  options?: PatternOptions,
  cache: Map<string, Pattern> = moduleCache
): Pattern => {
  const key = getCacheKey(string, options);
  const isCached = cache.has(key);
  const pattern = isCached ? cache.get(key)! : generate(string, options);

  if (!isCached) {
    cache.set(key, pattern);
  }

  return pattern;
};

interface GeoPatternProps extends HTMLAttributes<HTMLElement> {
  as?: ElementType;
  cache?: Map<string, Pattern>;
  options?: PatternOptions;
  value: string;
}

/**
 * Wraps a component or element with a GeoPattern-generated background image.
 *
 * @see GeoPatternProps
 * @param props Props
 * @returns Component
 */
export const GeoPattern = ({
  as: Tag = 'div',
  cache = moduleCache,
  children,
  options,
  value,
  ...props
}: GeoPatternProps) => {
  const pattern = useGeoPattern(value, options, cache);

  return (
    <Tag
      {...props}
      style={{ ...props.style, backgroundImage: pattern.toDataUrl() }}
    >
      {children}
    </Tag>
  );
};
