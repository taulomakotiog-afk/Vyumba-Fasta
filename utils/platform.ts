import { Platform } from 'react-native';

export const isWeb = Platform.OS === 'web';
export const isIOS = Platform.OS === 'ios';
export const isAndroid = Platform.OS === 'android';

/**
 * Helper to execute platform-specific code
 */
export const platformSelect = <T,>(options: {
  web?: T;
  ios?: T;
  android?: T;
  native?: T;
}): T | undefined => {
  if (isWeb && options.web !== undefined) return options.web;
  if (isIOS && options.ios !== undefined) return options.ios;
  if (isAndroid && options.android !== undefined) return options.android;
  if ((isIOS || isAndroid) && options.native !== undefined) return options.native;
  return undefined;
};

/**
 * Get optimal screen dimensions considering web viewport
 */
export const getScreenDimensions = () => {
  try {
    const { width, height } = require('react-native').Dimensions.get('window');
    return { width, height };
  } catch {
    // Fallback for web if needed
    return {
      width: typeof window !== 'undefined' ? window.innerWidth : 1024,
      height: typeof window !== 'undefined' ? window.innerHeight : 768,
    };
  }
};

/**
 * Check if running in development environment
 */
export const isDev = __DEV__;
