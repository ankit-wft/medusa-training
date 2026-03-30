(function () {
  const STORAGE_KEYS = {
    medusaBaseUrl: "medusa_google_test_base_url",
    actorType: "medusa_google_test_actor_type",
    providerId: "medusa_google_test_provider_id",
    token: "medusa_google_test_token",
  };

  const DEFAULTS = {
    medusaBaseUrl: "http://localhost:9000",
    actorType: "customer",
    providerId: "google",
  };

  const page = document.body.dataset.page;

  const byId = (id) => document.getElementById(id);

  const outputEl = byId("output");
  const statusEl = byId("status");
  const tokenEl = byId("tokenView");

  const safeJson = async (response) => {
    const text = await response.text();
    if (!text) {
      return null;
    }

    try {
      return JSON.parse(text);
    } catch {
      return { raw: text };
    }
  };

  const setStatus = (message, type) => {
    if (!statusEl) return;
    statusEl.textContent = message;
    statusEl.className = "status";
    if (type) {
      statusEl.classList.add(type);
    }
  };

  const setOutput = (value) => {
    if (!outputEl) return;
    const asString = typeof value === "string" ? value : JSON.stringify(value, null, 2);
    outputEl.textContent = asString;
  };

  const getConfig = () => {
    return {
      medusaBaseUrl: localStorage.getItem(STORAGE_KEYS.medusaBaseUrl) || DEFAULTS.medusaBaseUrl,
      actorType: localStorage.getItem(STORAGE_KEYS.actorType) || DEFAULTS.actorType,
      providerId: localStorage.getItem(STORAGE_KEYS.providerId) || DEFAULTS.providerId,
    };
  };

  const setToken = (token) => {
    if (token) {
      localStorage.setItem(STORAGE_KEYS.token, token);
    } else {
      localStorage.removeItem(STORAGE_KEYS.token);
    }
    renderToken();
  };

  const renderToken = () => {
    if (!tokenEl) return;
    const token = localStorage.getItem(STORAGE_KEYS.token);
    tokenEl.textContent = token || "No token saved yet.";
  };

  const saveConfigFromInputs = () => {
    const baseInput = byId("medusaBaseUrl");
    const actorInput = byId("actorType");
    const providerInput = byId("providerId");

    const values = {
      medusaBaseUrl: (baseInput?.value || DEFAULTS.medusaBaseUrl).trim().replace(/\/$/, ""),
      actorType: (actorInput?.value || DEFAULTS.actorType).trim(),
      providerId: (providerInput?.value || DEFAULTS.providerId).trim(),
    };

    localStorage.setItem(STORAGE_KEYS.medusaBaseUrl, values.medusaBaseUrl);
    localStorage.setItem(STORAGE_KEYS.actorType, values.actorType);
    localStorage.setItem(STORAGE_KEYS.providerId, values.providerId);

    return values;
  };

  const fillInputs = () => {
    const config = getConfig();
    const baseInput = byId("medusaBaseUrl");
    const actorInput = byId("actorType");
    const providerInput = byId("providerId");
    if (baseInput) baseInput.value = config.medusaBaseUrl;
    if (actorInput) actorInput.value = config.actorType;
    if (providerInput) providerInput.value = config.providerId;
  };

  const startGoogleFlow = async () => {
    const config = saveConfigFromInputs();
    const callbackUrl = `${window.location.origin}/auth/google/callback`;
    const authUrl = `${config.medusaBaseUrl}/auth/${config.actorType}/${config.providerId}`;

    setStatus("Starting Google login...", "");
    setOutput({ authUrl, callbackUrl });

    const response = await fetch(authUrl, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      credentials: "include",
      body: JSON.stringify({ callback_url: callbackUrl }),
    });

    const data = await safeJson(response);

    if (!response.ok) {
      throw new Error(`Auth start failed (${response.status}): ${JSON.stringify(data, null, 2)}`);
    }

    setOutput(data);

    if (data && typeof data.location === "string") {
      setStatus("Redirecting to Google...", "ok");
      window.location.assign(data.location);
      return;
    }

    if (data && typeof data.token === "string") {
      setToken(data.token);
      setStatus("Received token directly. Google auth is working.", "ok");
      return;
    }

    setStatus("Auth route returned success but no location/token. See output.", "");
  };

  const validateCallback = async () => {
    const config = getConfig();
    const params = Object.fromEntries(new URLSearchParams(window.location.search).entries());

    if (params.error) {
      throw new Error(`Google returned an error: ${params.error}`);
    }

    if (!params.code) {
      setStatus("No code query parameter found. Callback did not run via Google.", "error");
      setOutput({ queryParams: params });
      return;
    }

    const query = new URLSearchParams(params).toString();
    const callbackApi = `${config.medusaBaseUrl}/auth/${config.actorType}/${config.providerId}/callback?${query}`;
    setOutput({ callbackApi, queryParams: params, mode: "POST-with-query" });

    let response = await fetch(callbackApi, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      credentials: "include",
      body: JSON.stringify(params),
    });

    let data = await safeJson(response);

    // Some auth callback implementations only read query params with GET semantics.
    if (!response.ok && (response.status === 401 || response.status === 400)) {
      setOutput({
        callbackApi,
        queryParams: params,
        postResult: data,
        mode: "GET-fallback",
      });

      response = await fetch(callbackApi, {
        method: "GET",
        credentials: "include",
      });
      data = await safeJson(response);
    }

    if (!response.ok) {
      throw new Error(`Callback validation failed (${response.status}): ${JSON.stringify(data, null, 2)}`);
    }

    setOutput(data);

    if (data && typeof data.token === "string") {
      setToken(data.token);
      setStatus("Google callback validated. Token saved in browser localStorage.", "ok");
      return;
    }

    setStatus("Callback succeeded but no token in response. Check output.", "");
  };

  const checkCustomerMe = async () => {
    const config = saveConfigFromInputs();
    const token = localStorage.getItem(STORAGE_KEYS.token);
    if (!token) {
      setStatus("No token found. Login first.", "error");
      return;
    }

    const meUrl = `${config.medusaBaseUrl}/store/customers/me`;
    setStatus("Calling /store/customers/me...", "");

    const response = await fetch(meUrl, {
      method: "GET",
      headers: {
        Authorization: `Bearer ${token}`,
      },
      credentials: "include",
    });

    const data = await safeJson(response);
    setOutput(data);

    if (!response.ok) {
      throw new Error(`/store/customers/me failed (${response.status})`);
    }

    setStatus("Success: token can access /store/customers/me.", "ok");
  };

  const initStartPage = () => {
    fillInputs();
    renderToken();

    byId("startGoogleLogin")?.addEventListener("click", async () => {
      try {
        await startGoogleFlow();
      } catch (error) {
        setStatus("Failed to start Google login.", "error");
        setOutput(error instanceof Error ? error.message : String(error));
      }
    });

    byId("checkMe")?.addEventListener("click", async () => {
      try {
        await checkCustomerMe();
      } catch (error) {
        setStatus("Customer check failed.", "error");
        setOutput(error instanceof Error ? error.message : String(error));
      }
    });

    byId("clearToken")?.addEventListener("click", () => {
      setToken("");
      setStatus("Saved token cleared.", "");
      setOutput("Token removed from localStorage.");
    });
  };

  const initCallbackPage = async () => {
    try {
      await validateCallback();
    } catch (error) {
      setStatus("Callback validation failed.", "error");
      setOutput(error instanceof Error ? error.message : String(error));
    }
  };

  if (page === "callback") {
    initCallbackPage();
  } else {
    initStartPage();
  }
})();