import axios, { AxiosError, type InternalAxiosRequestConfig } from "axios";

const $api = axios.create({
  withCredentials: true,
  baseURL: import.meta.env.VITE_ENDPOINT_ADDRESS,
});

$api.interceptors.request.use((config) => {
  const accessToken = localStorage.getItem("accessToken");
  config.headers.Authorization = `Bearer ${accessToken}`;
  return config;
});

$api.interceptors.response.use(
  (response) => response,
  async (error) => {
    const originalRequest = error.config;

    if (
      error instanceof AxiosError &&
      error.response?.status === 401 &&
      error.config &&
      !(error.config as InternalAxiosRequestConfig & { _isRetry?: boolean })
        ._isRetry
    ) {
      originalRequest._isRetry = true;

      try {
        const response = await axios.get(
          `${import.meta.env.VITE_ENDPOINT_ADDRESS}/refresh-auth`,
          { withCredentials: true },
        );

        console.log("RESPONSE: ");
        console.log(response);

        localStorage.setItem("accessToken", response.data.accessToken);

        return $api.request(originalRequest);
      } catch (e) {
        console.log(e);
      }
    }

    throw error;
  },
);

export default $api;
