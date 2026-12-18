const BASEURL = "http://localhost:8000";
let refreshPromise = null;

const REFRESHABLE_ERROR_CODES = [
  "NO_ACCESS_TOKEN",
  "ACCESS_TOKEN_EXPIRED",
  "INVALID_ACCESS_TOKEN",
  "AUTHENTICATION_FAILED",
];

export function RefreshToken() {
  if (!refreshPromise) {
    refreshPromise = fetch(`${BASEURL}/api/refresh_token`, {
      method: "POST",
      credentials: "include",
    })
      .then(async (response) => {
        if (!response.ok) {
          throw new Error("Refresh token failed");
        }

        return response.json();
      })
      .finally(() => {
        refreshPromise = null;
      });
  }

  return refreshPromise;
}

export async function fetch_records(
  endPoint,
  option = {},
  dispatch,
  accessToken,
) {
  const headers = new Headers(option.headers);
  if (!headers.has("Content-Type")) {
    headers.set("Content-Type", "application/json");
  }
  if (accessToken) {
    headers.set("authorization", accessToken);
  }

  const requestOptions = {
    ...option,
    credentials: "include",
    headers,
  };

  let request = await fetch(`${BASEURL}${endPoint}`, requestOptions);
  if (request.status !== 401) {
    return request;
  }

  let responseData;
  try {
    responseData = await request.clone().json();
  } catch {
    return request;
  }

  if (!REFRESHABLE_ERROR_CODES.includes(responseData?.code)) {
    return request;
  }

  let refreshData;
  try {
    refreshData = await RefreshToken();
    if (!refreshData?.message?.accessToken) {
      throw new Error("Refresh response did not include an access token");
    }
  } catch {
    if (typeof dispatch === "function") {
      dispatch({ type: "LOGOUT" });
    }

    return new Response(
      JSON.stringify({
        sent: false,
        code: "LOGIN_REQUIRED",
        message: "Please login again.",
      }),
      {
        status: 401,
        headers: {
          "Content-Type": "application/json",
        },
      },
    );
  }

  headers.set("authorization", refreshData.message.accessToken);
  if (typeof dispatch === "function") {
    dispatch({
      type: "REFRESH_TOKEN",
      payload: refreshData.message,
    });
  }

  return fetch(`${BASEURL}${endPoint}`, requestOptions);
}
