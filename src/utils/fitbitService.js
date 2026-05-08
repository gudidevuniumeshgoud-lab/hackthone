/**
 * Fitbit Service for handling OAuth2 and fetching health data.
 */

const CLIENT_ID = import.meta.env.VITE_FITBIT_CLIENT_ID;
const REDIRECT_URI = window.location.origin + "/health";
const SCOPES = "heartrate activity sleep profile nutrition";

export const getFitbitAuthUrl = () => {
  return `https://www.fitbit.com/oauth2/authorize?response_type=token&client_id=${CLIENT_ID}&redirect_uri=${encodeURIComponent(REDIRECT_URI)}&scope=${encodeURIComponent(SCOPES)}&expires_in=604800`;
};

export const fetchFitbitData = async (token) => {
  try {
    const [heartResponse, stepsResponse, sleepResponse] = await Promise.all([
      fetch("https://api.fitbit.com/1/user/-/activities/heart/date/today/1d.json", {
        headers: { Authorization: `Bearer ${token}` }
      }),
      fetch("https://api.fitbit.com/1/user/-/activities/steps/date/today/1d.json", {
        headers: { Authorization: `Bearer ${token}` }
      }),
      fetch("https://api.fitbit.com/1.2/user/-/sleep/date/today.json", {
        headers: { Authorization: `Bearer ${token}` }
      })
    ]);

    const heartData = await heartResponse.json();
    const stepsData = await stepsResponse.json();
    const sleepData = await sleepResponse.json();

    return {
      heartRate: heartData["activities-heart"]?.[0]?.value?.restingHeartRate || 72,
      steps: stepsData["activities-steps"]?.[0]?.value || 0,
      sleep: (sleepData.summary?.totalMinutesAsleep / 60).toFixed(1) || 0,
      calories: stepsData["activities-calories"]?.[0]?.value || 0,
    };
  } catch (error) {
    console.error("Fitbit API error:", error);
    return null;
  }
};

export const getSimulationData = () => {
  return {
    heartRate: Math.floor(Math.random() * (85 - 65 + 1)) + 65,
    steps: Math.floor(Math.random() * 5000),
    sleep: (Math.random() * (9 - 6) + 6).toFixed(1),
    calories: Math.floor(Math.random() * 2000),
  };
};
