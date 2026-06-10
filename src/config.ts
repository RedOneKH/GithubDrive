export const DASHBOARD_PATH = '/dashboard/default';
export const DEFAULT_THEME_MODE = 'system';

export const CSS_VAR_PREFIX = '';

export interface ConfigProps {
  fontFamily: string;
  borderRadius: number;
  miniDrawer: boolean;
  outlinedFilled: boolean;
  presetColor: string;
}

const config: ConfigProps = {
  fontFamily: `'Roboto', sans-serif`,
  borderRadius: 8,
  miniDrawer: false,
  outlinedFilled: true,
  presetColor: 'default'
};

export default config;
