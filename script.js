"use strict";

/* BURGER MENU */
const burger = document.getElementById("burger");
const sidebar = document.getElementById("sidebar");

burger.addEventListener("click", () => {
  sidebar.classList.toggle("active");

  setTimeout(() => {
    if (map) map.invalidateSize();
  }, 300);
});

/* LOGIN */
document.getElementById("togglePass").addEventListener("click", () => {
  const pass = document.getElementById("password");
  pass.type = pass.type === "password" ? "text" : "password";
});

/* COOKIES */
const cookies = document.getElementById("cookies");
if (!localStorage.getItem("cookiesAccepted")) {
  cookies.style.display = "block";
}
document.getElementById("acceptCookies").onclick = () => {
  localStorage.setItem("cookiesAccepted", "yes");
  cookies.style.display = "none";
};

/* MAP */
const form = document.querySelector(".form");
const inputType = document.querySelector(".form__input--type");
const inputCadence = document.querySelector(".form__input--cadence");
const inputElevation = document.querySelector(".form__input--elevation");
const containerWorkouts = document.querySelector(".workouts");

let map;
let workouts = JSON.parse(localStorage.getItem("workouts")) || [];

navigator.geolocation.getCurrentPosition(
  pos => {
    const { latitude, longitude } = pos.coords;

    map = L.map("map").setView([latitude, longitude], 13);

    L.tileLayer("https://tile.openstreetmap.org/{z}/{x}/{y}.png", {
      attribution: "© OpenStreetMap"
    }).addTo(map);

    map.on("click", e => {
      form.classList.remove("hidden");
      form.dataset.lat = e.latlng.lat;
      form.dataset.lng = e.latlng.lng;
    });

    workouts.forEach(w => {
      renderWorkout(w);
      L.marker(w.coords).addTo(map);
    });
  },
  () => alert("Geolocation blocked")
);

inputType.addEventListener("change", () => {
  inputCadence.classList.toggle("hidden");
  inputElevation.classList.toggle("hidden");
});

form.addEventListener("submit", e => {
  e.preventDefault();

  const workout = {
    type: inputType.value,
    coords: [+form.dataset.lat, +form.dataset.lng]
  };

  workouts.push(workout);
  localStorage.setItem("workouts", JSON.stringify(workouts));

  renderWorkout(workout);
  L.marker(workout.coords).addTo(map);

  form.reset();
  form.classList.add("hidden");
});

function renderWorkout(workout) {
  const li = document.createElement("li");
  li.textContent = workout.type.toUpperCase();
  containerWorkouts.appendChild(li);
}


