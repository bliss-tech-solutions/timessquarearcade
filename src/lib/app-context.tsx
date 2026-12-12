import { createContext, useContext } from 'react';

export interface EnquiryOptions {
  project?: string;
  intent?: string;
}

export interface AppContextValue {
  /** true once the splash screen has finished (or was skipped) */
  introDone: boolean;
  openEnquiry: (opts?: EnquiryOptions) => void;
}

export const AppContext = createContext<AppContextValue>({
  introDone: true,
  openEnquiry: () => {},
});

export const useApp = () => useContext(AppContext);
