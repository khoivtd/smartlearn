import Constants from 'expo-constants';

type Extra = {
  apiBaseUrl?: string;
};

const extra = (Constants.expoConfig?.extra ?? {}) as Extra;

export const env = {
  apiBaseUrl: extra.apiBaseUrl ?? '',
  isProduction: process.env.NODE_ENV === 'production',
};
