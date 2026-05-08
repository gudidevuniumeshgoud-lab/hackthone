export const getAIResponse = async (req, res) => {
  const { query } = req.body;
  const input = query.toLowerCase();

  let response = "";
  let category = "general";

  // Smart matching logic
  if (input.includes("health") || input.includes("vitals") || input.includes("how am i")) {
    response = "Based on your latest vitals, your health score is 82%. Your heart rate is stable, but I recommend increasing your water intake by 2 glasses today.";
    category = "health";
  } else if (input.includes("medicine") || input.includes("pill") || input.includes("reminder")) {
    response = "You have your Metformin 500mg scheduled for 6:00 PM. No other medications are due right now.";
    category = "reminders";
  } else if (input.includes("emergency") || input.includes("help") || input.includes("sos")) {
    response = "I can trigger an emergency alert for you. Should I notify your primary caregiver right now?";
    category = "emergency";
  } else if (input.includes("food") || input.includes("eat") || input.includes("diet")) {
    response = "For elderly heart health, a Mediterranean diet with olive oil, nuts, and fish is excellent. Avoid high-sodium processed foods.";
    category = "health";
  } else if (input.includes("exercise") || input.includes("walk") || input.includes("steps")) {
    response = "Walking is the best low-impact exercise. You've done 2,840 steps today. Another 15-minute walk would reach your daily goal.";
    category = "health";
  } else if (input.includes("tired") || input.includes("sleep") || input.includes("exhausted")) {
    response = "You only got 6.5 hours of sleep last night. I suggest a 20-minute power nap this afternoon to recharge.";
    category = "health";
  } else {
    response = "That's an interesting question. While I'm still learning, I recommend staying hydrated and keeping your vitals within range. Is there something specific about your health you'd like me to track?";
  }

  // Simulate AI delay
  setTimeout(() => {
    res.json({ response, category });
  }, 1000);
};
