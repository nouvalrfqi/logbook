import React, { createContext, useContext } from 'react';

export interface RecapSectionsValue {
  open: Record<string, boolean>;
  toggle: (id: string) => void;
  openSection: (id: string) => void;
}

const RecapSectionsContext = createContext<RecapSectionsValue | null>(null);

export const RecapSectionsProvider: React.FC<{
  value: RecapSectionsValue;
  children: React.ReactNode;
}> = ({ value, children }) => (
  <RecapSectionsContext.Provider value={value}>{children}</RecapSectionsContext.Provider>
);

export function useRecapSections(): RecapSectionsValue {
  const ctx = useContext(RecapSectionsContext);
  return ctx ?? { open: {}, toggle: () => undefined, openSection: () => undefined };
}
