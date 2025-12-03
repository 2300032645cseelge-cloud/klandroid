// Capacitor initialization and native bridge setup
import { App as CapApp } from '@capacitor/app';
import { StatusBar, Style } from '@capacitor/status-bar';
import { Keyboard } from '@capacitor/keyboard';
import { SplashScreen } from '@capacitor/splash-screen';
import { Network } from '@capacitor/network';
import { Haptics, ImpactStyle } from '@capacitor/haptics';

// Check if running in Capacitor native environment
export const isNative = (): boolean => {
  return (window as any).Capacitor?.isNativePlatform?.() ?? false;
};

// Initialize all Capacitor plugins
export const initializeCapacitor = async () => {
  if (!isNative()) {
    console.log('Running in web browser mode');
    return;
  }

  try {
    // Hide splash screen after app is ready
    await SplashScreen.hide();

    // Set status bar style
    await StatusBar.setStyle({ style: Style.Light });
    await StatusBar.setBackgroundColor({ color: '#3b82f6' });

    // Handle back button on Android
    CapApp.addListener('backButton', ({ canGoBack }) => {
      if (canGoBack) {
        window.history.back();
      } else {
        CapApp.exitApp();
      }
    });

    // Handle app state changes
    CapApp.addListener('appStateChange', ({ isActive }) => {
      console.log('App state changed. Is active:', isActive);
    });

    // Handle keyboard events
    Keyboard.addListener('keyboardWillShow', (info) => {
      console.log('Keyboard will show with height:', info.keyboardHeight);
      document.body.style.setProperty('--keyboard-height', `${info.keyboardHeight}px`);
    });

    Keyboard.addListener('keyboardWillHide', () => {
      console.log('Keyboard will hide');
      document.body.style.setProperty('--keyboard-height', '0px');
    });

    // Monitor network status
    Network.addListener('networkStatusChange', (status) => {
      console.log('Network status changed:', status);
      if (!status.connected) {
        // You can show a toast or notification here
        console.warn('Network disconnected');
      }
    });

    console.log('Capacitor initialized successfully');
  } catch (error) {
    console.error('Error initializing Capacitor:', error);
  }
};

// Haptic feedback utilities
export const hapticFeedback = {
  light: async () => {
    if (isNative()) {
      await Haptics.impact({ style: ImpactStyle.Light });
    }
  },
  medium: async () => {
    if (isNative()) {
      await Haptics.impact({ style: ImpactStyle.Medium });
    }
  },
  heavy: async () => {
    if (isNative()) {
      await Haptics.impact({ style: ImpactStyle.Heavy });
    }
  },
};

// Network utilities
export const getNetworkStatus = async () => {
  if (isNative()) {
    return await Network.getStatus();
  }
  return { connected: navigator.onLine, connectionType: 'unknown' };
};

// Storage utilities (using Capacitor Preferences for persistence)
export const storage = {
  get: async (key: string): Promise<string | null> => {
    if (isNative()) {
      const { Preferences } = await import('@capacitor/preferences');
      const { value } = await Preferences.get({ key });
      return value;
    }
    return localStorage.getItem(key);
  },
  set: async (key: string, value: string): Promise<void> => {
    if (isNative()) {
      const { Preferences } = await import('@capacitor/preferences');
      await Preferences.set({ key, value });
    } else {
      localStorage.setItem(key, value);
    }
  },
  remove: async (key: string): Promise<void> => {
    if (isNative()) {
      const { Preferences } = await import('@capacitor/preferences');
      await Preferences.remove({ key });
    } else {
      localStorage.removeItem(key);
    }
  },
};
