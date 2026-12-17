async function parseResponse(response) {
  const text = await response.text();
  let data = {};

  if (text) {
    try {
      data = JSON.parse(text);
    } catch {
      data = { message: text };
    }
  }

  if (!response.ok) {
    throw new Error(data.message || data.error || `HTTP ${response.status}`);
  }

  return data;
}

export async function postData(url, body) {
  const token = sessionStorage.getItem("repair-service-token");
  const response = await fetch((url.startsWith('/') ? 'https://washing-machine-render-demo.onrender.com' + url : url), {
    method: "POST",
    headers: { "Content-Type": "application/json", ...(token ? { Authorization: `Bearer ${token}` } : {}) },
    body: JSON.stringify(body)
  });
  return parseResponse(response);
}

export async function getData(url) {
  const token = sessionStorage.getItem("repair-service-token");
  const response = await fetch((url.startsWith('/') ? 'https://washing-machine-render-demo.onrender.com' + url : url), { method: "GET", headers: token ? { Authorization: `Bearer ${token}` } : {} });
  return parseResponse(response);
}
