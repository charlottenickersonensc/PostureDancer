export type EnvironmentSnapshot = {
  apiBaseUrl: string;
  clientVersion: string;
};

const defaultApiBaseUrl = "http://localhost:8000/api/v1";
const defaultClientVersion = "0.1.0";

export function useEnvironmentSnapshot(): EnvironmentSnapshot {
  return {
    apiBaseUrl: import.meta.env.VITE_API_BASE_URL ?? defaultApiBaseUrl,
    clientVersion: import.meta.env.VITE_APP_VERSION ?? defaultClientVersion,
  };
}
