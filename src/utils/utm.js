export const captureUTMParams = () => {
  const params = new URLSearchParams(window.location.search);
  const utmKeys = [
    "utm_source",
    "utm_medium",
    "utm_campaign",
    "utm_term",
    "utm_content",
  ];

  let hasNewUTM = false;

  utmKeys.forEach((key) => {
    const value = params.get(key);
    if (value && !localStorage.getItem(key)) {
      localStorage.setItem(key, value);
      hasNewUTM = true;
    }
  });

  return hasNewUTM;
};
