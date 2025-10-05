/**
 * Performance Monitoring Utilities
 * Track and log performance metrics for optimization
 */

// Performance metrics interface
interface PerformanceMetric {
  name: string;
  value: number;
  rating: 'good' | 'needs-improvement' | 'poor';
  timestamp: number;
}

// Web Vitals thresholds
const THRESHOLDS = {
  FCP: { good: 1800, poor: 3000 }, // First Contentful Paint
  LCP: { good: 2500, poor: 4000 }, // Largest Contentful Paint
  FID: { good: 100, poor: 300 },   // First Input Delay
  CLS: { good: 0.1, poor: 0.25 },  // Cumulative Layout Shift
  TTFB: { good: 800, poor: 1800 }, // Time to First Byte
};

/**
 * Get rating based on value and thresholds
 */
function getRating(
  value: number,
  thresholds: { good: number; poor: number }
): 'good' | 'needs-improvement' | 'poor' {
  if (value <= thresholds.good) return 'good';
  if (value <= thresholds.poor) return 'needs-improvement';
  return 'poor';
}

/**
 * Log performance metric
 */
export function logMetric(metric: PerformanceMetric) {
  if (process.env.NODE_ENV === 'development') {
    const emoji = metric.rating === 'good' ? '✅' : metric.rating === 'needs-improvement' ? '⚠️' : '❌';
    console.log(
      `${emoji} ${metric.name}: ${metric.value.toFixed(2)}ms (${metric.rating})`
    );
  }

  // Send to analytics if configured
  if (typeof window !== 'undefined' && window.gtag) {
    window.gtag('event', metric.name, {
      value: Math.round(metric.value),
      metric_rating: metric.rating,
    });
  }
}

/**
 * Measure API request performance
 */
export async function measureApiCall<T>(
  name: string,
  apiCall: () => Promise<T>
): Promise<T> {
  const start = performance.now();
  
  try {
    const result = await apiCall();
    const duration = performance.now() - start;
    
    logMetric({
      name: `API: ${name}`,
      value: duration,
      rating: getRating(duration, { good: 500, poor: 2000 }),
      timestamp: Date.now(),
    });
    
    return result;
  } catch (error) {
    const duration = performance.now() - start;
    logMetric({
      name: `API Error: ${name}`,
      value: duration,
      rating: 'poor',
      timestamp: Date.now(),
    });
    throw error;
  }
}

/**
 * Measure component render time
 */
export function measureRender(componentName: string) {
  if (typeof window === 'undefined') return;
  
  const start = performance.now();
  
  return () => {
    const duration = performance.now() - start;
    logMetric({
      name: `Render: ${componentName}`,
      value: duration,
      rating: getRating(duration, { good: 100, poor: 500 }),
      timestamp: Date.now(),
    });
  };
}

/**
 * Track Web Vitals
 */
export function trackWebVitals() {
  if (typeof window === 'undefined') return;

  // Track First Contentful Paint (FCP)
  const paintObserver = new PerformanceObserver((list) => {
    for (const entry of list.getEntries()) {
      if (entry.name === 'first-contentful-paint') {
        logMetric({
          name: 'FCP',
          value: entry.startTime,
          rating: getRating(entry.startTime, THRESHOLDS.FCP),
          timestamp: Date.now(),
        });
      }
    }
  });
  
  try {
    paintObserver.observe({ entryTypes: ['paint'] });
  } catch {
    // Paint timing not supported
  }

  // Track Time to First Byte (TTFB)
  const navigationObserver = new PerformanceObserver((list) => {
    for (const entry of list.getEntries()) {
      const navEntry = entry as PerformanceNavigationTiming;
      const ttfb = navEntry.responseStart - navEntry.requestStart;
      
      logMetric({
        name: 'TTFB',
        value: ttfb,
        rating: getRating(ttfb, THRESHOLDS.TTFB),
        timestamp: Date.now(),
      });
    }
  });
  
  try {
    navigationObserver.observe({ entryTypes: ['navigation'] });
  } catch {
    // Navigation timing not supported
  }
}

/**
 * Cache utilities for API responses
 */
const cache = new Map<string, { data: unknown; timestamp: number }>();

export function cacheSet<T>(key: string, data: T, ttlMs = 5 * 60 * 1000): void {
  cache.set(key, { data, timestamp: Date.now() + ttlMs });
}

export function cacheGet<T>(key: string): T | null {
  const cached = cache.get(key);
  
  if (!cached) return null;
  
  if (Date.now() > cached.timestamp) {
    cache.delete(key);
    return null;
  }
  
  return cached.data as T;
}

export function cacheClear(pattern?: string): void {
  if (!pattern) {
    cache.clear();
    return;
  }
  
  for (const key of cache.keys()) {
    if (key.includes(pattern)) {
      cache.delete(key);
    }
  }
}

/**
 * Debounce utility for performance
 */
export function debounce<T extends (...args: unknown[]) => unknown>(
  func: T,
  waitMs: number
): (...args: Parameters<T>) => void {
  let timeoutId: NodeJS.Timeout;
  
  return (...args: Parameters<T>) => {
    clearTimeout(timeoutId);
    timeoutId = setTimeout(() => func(...args), waitMs);
  };
}

/**
 * Throttle utility for performance
 */
export function throttle<T extends (...args: unknown[]) => unknown>(
  func: T,
  limitMs: number
): (...args: Parameters<T>) => void {
  let lastRun = 0;
  
  return (...args: Parameters<T>) => {
    const now = Date.now();
    
    if (now - lastRun >= limitMs) {
      func(...args);
      lastRun = now;
    }
  };
}

// Add gtag types
declare global {
  interface Window {
    gtag?: (
      command: string,
      targetId: string,
      config?: Record<string, unknown>
    ) => void;
  }
}
