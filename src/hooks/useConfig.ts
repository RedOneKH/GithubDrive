import { use } from 'react';
import { ConfigContext, ConfigContextProps } from 'contexts/ConfigContext';

// ==============================|| CONFIG - HOOKS ||============================== //

export default function useConfig(): ConfigContextProps {
  const context = use(ConfigContext);

  if (!context) throw new Error('useConfig must be used inside ConfigProvider');

  return context;
}
