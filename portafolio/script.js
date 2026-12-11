function addRecommendation() {
  // Get the message of the new recommendation
  let recommendation = document.getElementById("new_recommendation");
  // If the user has left a recommendation, display a pop-up
  if (recommendation.value != null && recommendation.value.trim() != "") {
    console.log("New recommendation added");
    //Call showPopup here
    showPopup(true);

    // Create a new 'recommendation' element and set it's value to the user's message
    var element = document.createElement("div");
    element.setAttribute("class","recommendation");
    element.innerHTML = "\<span\>&#8220;\</span\>" + recommendation.value + "\<span\>&#8221;\</span\>";
    // Add this element to the end of the list of recommendations
    document.getElementById("all_recommendations").appendChild(element); 
    
    // Reset the value of the textarea
    recommendation.value = "";
  }
}

function showPopup(bool) {
  if (bool) {
    document.getElementById('popup').style.visibility = 'visible'
  } else {
    document.getElementById('popup').style.visibility = 'hidden'
  }
}


// ===== Modo claro / oscuro =====
// Aplica el tema guardado antes de mostrar la página
try {
  if (localStorage.getItem("theme") === "light") {
    document.documentElement.setAttribute("data-theme", "light");
  }
} catch (e) {}

function updateThemeButton() {
  let button = document.getElementById("theme_toggle");
  if (!button) return;
  let isLight = document.documentElement.getAttribute("data-theme") === "light";
  button.textContent = isLight ? "🌙 Modo oscuro" : "☀️ Modo claro";
}

function toggleTheme() {
  let isLight = document.documentElement.getAttribute("data-theme") === "light";
  if (isLight) {
    document.documentElement.removeAttribute("data-theme");
  } else {
    document.documentElement.setAttribute("data-theme", "light");
  }
  try {
    localStorage.setItem("theme", isLight ? "dark" : "light");
  } catch (e) {}
  updateThemeButton();
}

document.addEventListener("DOMContentLoaded", updateThemeButton);
