async function generateItinerary(destination, budget, days, interests) {

  const fullPlan = {
    Day1: ["City Palace", "Local Market Visit", "Street Food Tour"],
    Day2: ["Museum Visit", "Lake View Sunset", "Shopping Street"],
    Day3: ["Adventure Park", "Nature Walk", "Photography Spot"],
    Day4: ["Historic Temple", "Cultural Show", "Night Cafe"],
    Day5: ["Hilltop Sunrise", "Boat Ride", "Farewell Dinner"]
  };

  let totalCost = 0;
  let costPerDay = Math.floor(budget / days);

  let itinerary = [];

  for (let i = 1; i <= days; i++) {
    itinerary.push({
      day: `Day ${i}`,
      activities: fullPlan[`Day${i}`] || ["Explore City", "Local Experience"]
    });
    totalCost += costPerDay;
  }

  return {
    destination,
    totalCost,
    itinerary
  };
}

module.exports = generateItinerary;