import React, { useEffect, useState } from 'react';
import { View } from 'react-native';
import * as Font from 'expo-font';

// The app's own fonts, chosen with its design when the app was created ({} = the system font).
// Their names are in Theme.typography.fontFamily.
export const FONT_FILES: Record<string, string> = {
  'snapp-Outfit-700': 'https://snappbundlestorage.blob.core.windows.net/app-assets/fonts/v1/Outfit-700.ttf',
  'snapp-Outfit-400': 'https://snappbundlestorage.blob.core.windows.net/app-assets/fonts/v1/Outfit-400.ttf',
  'snapp-Outfit-500': 'https://snappbundlestorage.blob.core.windows.net/app-assets/fonts/v1/Outfit-500.ttf',
};
const BACKGROUND = '#0D0B1E';

/**
 * Wrap the whole app in it (App.tsx). Shows the plain background until the fonts are loaded, at most 3 s;
 * a font that cannot load leaves the system font in its place.
 */
export function AppFonts({ children }: { children: React.ReactNode }) {
  const names = Object.keys(FONT_FILES);
  const [ready, setReady] = useState(() => names.every((n) => Font.isLoaded(n)));
  useEffect(() => {
    if (ready) return undefined;
    let active = true;
    const done = () => { if (active) setReady(true); };
    const timer = setTimeout(done, 3000);
    Font.loadAsync(FONT_FILES).then(done, done);
    return () => { active = false; clearTimeout(timer); };
  }, []);
  if (!ready) return <View style={{ flex: 1, backgroundColor: BACKGROUND }} />;
  return <>{children}</>;
}

export default AppFonts;
