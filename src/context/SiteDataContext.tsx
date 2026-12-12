import React, { createContext, useContext } from 'react';
import { DEFAULT_SITE_DATA } from '../data/defaultSiteData';
import { SiteData } from '../types/site';

interface SiteDataContextValue {
  data: SiteData;
}

const SiteDataContext = createContext<SiteDataContextValue>({
  data: DEFAULT_SITE_DATA,
});

export function SiteDataProvider({ children }: { children: React.ReactNode }) {
  return (
    <SiteDataContext.Provider value={{ data: DEFAULT_SITE_DATA }}>
      {children}
    </SiteDataContext.Provider>
  );
}

export function useSiteData(): SiteDataContextValue {
  return useContext(SiteDataContext);
}
