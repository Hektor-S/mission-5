// Form code
document.addEventListener("DOMContentLoaded", function () {
  const otherBtn = document.getElementById("issue");
  const otherInput = document.getElementById("otherInput");
  const buttons = document.getElementsByClassName("allBtn");
  const form = document.querySelector("form");
  const errorDiv = document.querySelector("#errorDiv");
  const errorP = document.querySelector("#errorP");
  let selectedIssue = 0;

  if (otherBtn) {
    otherBtn.addEventListener("click", function () {
      if (
        otherInput.style.display === "none" ||
        otherInput.style.display === ""
      ) {
        otherInput.style.display = "block";
        otherInput.focus();
      } else {
        otherInput.style.display = "none";
      }
    });

    for (let btn of buttons) {
      btn.addEventListener("click", function () {
        for (let b of buttons) {
          b.classList.remove("selected");
        }

        this.classList.add("selected");
        selectedIssue = this.innerText;
        localStorage.setItem("selectedIssue", selectedIssue);

        if (this === otherBtn) {
          otherInput.style.display = "block";
          otherInput.focus();
        } else {
          otherInput.style.display = "none";
        }

        if (errorDiv.style.border !== "none") {
          errorDiv.style.border = "none";
          errorP.style.display = "none";
          return;
        }
      });
    }
  }

  form.addEventListener("submit", function (e) {
    if (!selectedIssue) {
      e.preventDefault();
      errorDiv.style.border = "2px solid red";
      errorP.style.display = "inline";
      return;
    }

    if (selectedIssue.includes("Other") && otherInput.value.trim() === "") {
      e.preventDefault();
      alert("Please describe your issue.");
    }
  });
});

// Map code

const mapElement = document.getElementById("map");

if (mapElement) {
  const map = L.map("map").setView([0, 0], 2);

  L.tileLayer("https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png", {
    maxZoom: 19,
  }).addTo(map);

  let userMarker;
  let selectedMarker;

  if (navigator.geolocation) {
    navigator.geolocation.getCurrentPosition(
      (position) => {
        const lat = position.coords.latitude;
        const lon = position.coords.longitude;

        map.setView([lat, lon], 15);

        userMarker = L.marker([lat, lon])
          .addTo(map)
          .bindPopup("You are here (approx.)")
          .openPopup();
      },
      () => {
        alert("Could not get your location.");
      },
    );
  }

  map.on("click", function (e) {
    const lat = e.latlng.lat;
    const lon = e.latlng.lng;

    if (selectedMarker) {
      map.removeLayer(selectedMarker);
    }
    selectedMarker = L.marker([lat, lon]).addTo(map);

    document.getElementById("lat").value = lat;
    document.getElementById("lon").value = lon;

    document.getElementById("locationDisplay").value =
      `Lat: ${lat.toFixed(5)}, Lon: ${lon.toFixed(5)}`;

    fetch(
      `https://nominatim.openstreetmap.org/reverse?format=json&lat=${lat}&lon=${lon}`,
    )
      .then((res) => res.json())
      .then((data) => {
        if (data.display_name) {
          document.getElementById("locationDisplay").value = data.display_name;
        }
      });
  });
}


//stummery page
const form = document.querySelector("form");

form.addEventListener("submit", function () {
  const locationText = document.getElementById("locationDisplay").value;

  localStorage.setItem("locationText", locationText);1
});

document.addEventListener("DOMContentLoaded", function () {
  const locationEl = document.getElementById("savedLocation");
  const issueEl = document.getElementById("savedIssue");

  const locationText = localStorage.getItem("locationText");
  const issue = localStorage.getItem("selectedIssue");

  if (locationEl && locationText) {
    locationEl.innerText = locationText;
  }

  if (issueEl && issue) {
    issueEl.innerText = issue;
  }
});

//modal code
// Get the modal
var modal = document.getElementById("myModal");

// Get the button that opens the modal
var btn = document.getElementById("myBtn");

// Get the <span> element that closes the modal
var span = document.getElementsByClassName("close")[0];

// When the user clicks on the button, open the modal
btn.onclick = function() {
  modal.style.display = "block";
}


// When the user clicks anywhere outside of the modal, close it
window.onclick = function(event) {
  if (event.target == modal) {
    modal.style.display = "none";
  }
}

// Function to generate random reference number
function generateReference() {
  const chars = '0123456789ABCDEFGHIJKLMNOPQRSTUVWXYZ';
  let result = 'NZ-';
  for (let i = 0; i < 6; i++) {
    result += chars[Math.floor(Math.random() * chars.length)];
  }
  console.log(result);
  return result;
}

// Add event listener to modal submit button
document.addEventListener("DOMContentLoaded", function() {
  const modalButton = document.querySelector("#myBtn");
  const modalSection = document.querySelector(".modal-section-subtitle");
  if (modalButton) {
    modalButton.addEventListener("click", function() {
      const ref = generateReference();
      modalSection.innerText = ref;
      localStorage.removeItem('selectedIssue');
    });
  }

  // Summary page: display based on choice
  const contactChoice = localStorage.getItem('contactChoice');
  const detailsDivs = document.querySelectorAll('.sumDiv3');
  if (detailsDivs.length > 0) {
    const detailsH4 = detailsDivs[0].querySelector('h4');
    if (detailsH4) {
      if (contactChoice === 'anonymous') {
        detailsH4.innerHTML = 'Anonymous';
      } else {
        detailsH4.innerHTML = 'John Jones<br>272 532 613';
      }
    }
  }
});