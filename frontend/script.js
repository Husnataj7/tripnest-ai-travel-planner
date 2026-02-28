// ================= LOGIN FUNCTION =================
function login() {
  const username = document.getElementById("username").value;
  const password = document.getElementById("password").value;

  if (username && password) {
    window.location.href = "planner.html";
  } else {
    alert("Please enter username and password");
  }
}

// ================= GENERATE PLAN FUNCTION =================
async function generatePlan() {

  const destination = document.getElementById("destination").value;
  const budget = document.getElementById("budget").value;
  const days = document.getElementById("days").value;

  const interestOptions = document.getElementById("interests");
  const interests = Array.from(interestOptions.selectedOptions)
                         .map(option => option.value);

  if (!destination || !budget || !days) {
    alert("Please fill all fields!");
    return;
  }

  try {
    const response = await fetch("http://localhost:5000/api/travel/plan", {
      method: "POST",
      headers: {
        "Content-Type": "application/json"
      },
      body: JSON.stringify({
        destination,
        budget: parseInt(budget),
        days: parseInt(days),
        interests
      })
    });

    const data = await response.json();

    let output = `<h2>Trip to ${data.destination}</h2>`;
    output += `<p><strong>Total Budget Used:</strong> ₹${data.totalCost}</p>`;

    data.itinerary.forEach(dayPlan => {
      output += `<h3>${dayPlan.day}</h3><ul>`;
      dayPlan.activities.forEach(activity => {
        output += `<li>${activity}</li>`;
      });
      output += `</ul>`;
    });

    document.getElementById("result").innerHTML = output;

  } catch (error) {
    console.error(error);
    alert("Server error. Make sure backend is running.");
  }
}