import { createContext, useContext, useEffect, useState, type ReactNode } from 'react';
import { supabase, DEFAULT_SETTINGS, type Settings } from '@/lib/supabase';

type SettingsContextValue = {
  settings: Settings;
  loading: boolean;
};

const SettingsContext = createContext<SettingsContextValue>({
  settings: DEFAULT_SETTINGS,
  loading: true,
});

export function SettingsProvider({ children }: { children: ReactNode }) {
  const [settings, setSettings] = useState<Settings>(DEFAULT_SETTINGS);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let mounted = true;
    (async () => {
      const { data } = await supabase
        .from('settings')
        .select('phone, whatsapp, address, hours, google_review_link, instagram, facebook')
        .eq('id', 1)
        .maybeSingle();
    //   if (mounted && data) {
    //     setSettings(data as Settings);
    //   }
      if (mounted) setLoading(false);
    })();
    return () => {
      mounted = false;
    };
  }, []);

  return (
    <SettingsContext.Provider value={{ settings, loading }}>
      {children}
    </SettingsContext.Provider>
  );
}

export function useSettings() {
  return useContext(SettingsContext);
}
