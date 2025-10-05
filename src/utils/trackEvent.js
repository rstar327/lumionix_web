export const trackEvent = async (event, date) => {
  const utm_source = localStorage.getItem("utm_source") || undefined;
  const utm_medium = localStorage.getItem("utm_medium") || undefined;
  const utm_campaign = localStorage.getItem("utm_campaign") || undefined;
  const utm_term = localStorage.getItem("utm_term") || undefined;
  const utm_content = localStorage.getItem("utm_content") || undefined;
  const eventDate = date instanceof Date ? date : new Date();
  const baseUrl =
    process.env.NODE_ENV === "development"
      ? "http://localhost:9000"
      : process.env.NEXT_PUBLIC_MEDUSA_BACKEND_URL;

  try {
    const res = await fetch(`${baseUrl}/events`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        event,
        date: eventDate.toISOString(),
        utm_source,
        utm_medium,
        utm_campaign,
        utm_term,
        utm_content,
      }),
    });

    const data = await res.json();

    return data;
  } catch (err) {
    console.error("Error tracking event:", err);
  }
};
