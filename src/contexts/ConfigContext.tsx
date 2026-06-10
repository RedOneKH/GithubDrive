import { createContext, useMemo, ReactNode } from 'react';

// project imports
import config, { ConfigProps } from 'config';
import { useLocalStorage } from 'hooks/useLocalStorage';

// types
export interface ConfigContextProps {
  state: ConfigProps;
  setState: (state: ConfigProps) => void;
  setField: (field: keyof ConfigProps, value: any) => void;
  resetState: () => void;
}

// ==============================|| CONFIG CONTEXT ||============================== //

export const ConfigContext = createContext<ConfigContextProps | undefined>(undefined);

// ==============================|| CONFIG PROVIDER ||============================== //

export function ConfigProvider({ children }: { children: ReactNode }) {
  const { state, setState, setField, resetState } = useLocalStorage('material-config-vite-js', config);

  const memoizedValue = useMemo(() => ({ state, setState, setField, resetState }), [state, setField, setState, resetState]);

  return <ConfigContext.Provider value={memoizedValue}>{children}</ConfigContext.Provider>;
}
