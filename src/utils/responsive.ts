import { Dimensions, Platform } from 'react-native';
import { useEffect, useState } from 'react';

const { width: initialWidth, height: initialHeight } = Dimensions.get('window');

export type BreakpointSize = 'xs' | 'sm' | 'md' | 'lg' | 'xl' | '2xl';

export const BREAKPOINTS = {
  xs: 0,
  sm: 640,
  md: 768,
  lg: 1024,
  xl: 1280,
  '2xl': 1536,
} as const;

export function getBreakpoint(width: number): BreakpointSize {
  if (width >= BREAKPOINTS['2xl']) return '2xl';
  if (width >= BREAKPOINTS.xl) return 'xl';
  if (width >= BREAKPOINTS.lg) return 'lg';
  if (width >= BREAKPOINTS.md) return 'md';
  if (width >= BREAKPOINTS.sm) return 'sm';
  return 'xs';
}

export function getGridColumns(width: number): number {
  const breakpoint = getBreakpoint(width);
  switch (breakpoint) {
    case '2xl':
      return 6;
    case 'xl':
      return 5;
    case 'lg':
      return 4;
    case 'md':
      return 3;
    case 'sm':
      return 2;
    case 'xs':
    default:
      return 1;
  }
}

export function getShortsColumns(width: number): number {
  const breakpoint = getBreakpoint(width);
  switch (breakpoint) {
    case '2xl':
      return 7;
    case 'xl':
      return 6;
    case 'lg':
      return 5;
    case 'md':
      return 4;
    case 'sm':
      return 3;
    case 'xs':
    default:
      return 2;
  }
}

export function useWindowDimensions() {
  const [dimensions, setDimensions] = useState({
    width: initialWidth,
    height: initialHeight,
    breakpoint: getBreakpoint(initialWidth),
    columns: getGridColumns(initialWidth),
    shortsColumns: getShortsColumns(initialWidth),
    isWeb: Platform.OS === 'web',
    isMobile: initialWidth < BREAKPOINTS.md,
    isTablet: initialWidth >= BREAKPOINTS.md && initialWidth < BREAKPOINTS.lg,
    isDesktop: initialWidth >= BREAKPOINTS.lg,
  });

  useEffect(() => {
    const subscription = Dimensions.addEventListener('change', ({ window }) => {
      setDimensions({
        width: window.width,
        height: window.height,
        breakpoint: getBreakpoint(window.width),
        columns: getGridColumns(window.width),
        shortsColumns: getShortsColumns(window.width),
        isWeb: Platform.OS === 'web',
        isMobile: window.width < BREAKPOINTS.md,
        isTablet: window.width >= BREAKPOINTS.md && window.width < BREAKPOINTS.lg,
        isDesktop: window.width >= BREAKPOINTS.lg,
      });
    });

    return () => subscription?.remove();
  }, []);

  return dimensions;
}

export function responsive<T>(values: {
  xs?: T;
  sm?: T;
  md?: T;
  lg?: T;
  xl?: T;
  '2xl'?: T;
  default?: T;
}): T | undefined {
  const { width } = useWindowDimensions();
  const breakpoint = getBreakpoint(width);

  const breakpointOrder: BreakpointSize[] = ['xs', 'sm', 'md', 'lg', 'xl', '2xl'];
  const currentIndex = breakpointOrder.indexOf(breakpoint);

  for (let i = currentIndex; i >= 0; i--) {
    const bp = breakpointOrder[i];
    if (values[bp] !== undefined) {
      return values[bp];
    }
  }

  return values.default;
}