// Next.js-safe localStorage service
// All functions check for window before accessing localStorage

export const saveLoginData = (userData) => {
  if (typeof window !== "undefined") {
    const payload = userData || {};
    const normalized = {
      ...payload,
      user: payload.user || payload.profile || null,
      accessToken: payload.accessToken || payload.token || null,
    };

    localStorage.setItem("userData", JSON.stringify(normalized));

    if (normalized.accessToken) {
      localStorage.setItem("accessToken", normalized.accessToken);
    }
  }
};

export const getLoginData = () => {
  if (typeof window !== "undefined") {
    const userDataStr = localStorage.getItem("userData");
    if (userDataStr) {
      try {
        return JSON.parse(userDataStr);
      } catch {
        return null;
      }
    }
  }
  return null;
};

export const getUserFromLocalStorage = () => {
  return getLoginData()?.user || getLoginData()?.profile || null;
};

export const getAccessTokenFromLocalStorage = () => {
  if (typeof window !== "undefined") {
    const storageValue = getLoginData()?.accessToken || localStorage.getItem("accessToken");
    if (storageValue) return storageValue;
  }
  return null;
};

export const removeLoginData = () => {
  if (typeof window !== "undefined") {
    localStorage.removeItem("userData");
    localStorage.removeItem("accessToken");
  }
};

export const isUserLogin = () => {
  return !!(getUserFromLocalStorage() && getAccessTokenFromLocalStorage());
};
