import axios from "axios";

let accessToken: string | null =
  typeof window !== "undefined"
    ? localStorage.getItem("token")
    : null;

export const setAccessToken = (token: string) => {
  accessToken = token;
  localStorage.setItem("token", token);
};

export const clearAccessToken = () => {
  accessToken = null;
  localStorage.removeItem("token");
};

export const api = axios.create({
  baseURL: "http://localhost:4000",
  withCredentials: true
});

// Attach token to every request
api.interceptors.request.use(config => {
  if (accessToken) {
    config.headers.Authorization = `Bearer ${accessToken}`;
  }
  return config;
});

// Handle token expiry
api.interceptors.response.use(
  res => res,
  async error => {
    if (error.response?.status === 401) {
      try {
        const refreshRes = await axios.post(
          "http://localhost:4000/auth/refresh",
          {},
          { withCredentials: true }
        );

        setAccessToken(refreshRes.data.accessToken);
        error.config.headers.Authorization = `Bearer ${refreshRes.data.accessToken}`;
        return api.request(error.config);
      } catch {
        clearAccessToken();
        window.location.href = "/login";
      }
    }
    return Promise.reject(error);
  }
);
