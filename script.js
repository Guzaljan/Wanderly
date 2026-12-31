console.log("JavaScript is connected")
const searchInput = document.getElementById("searchInput");
const catogeryFilter = document.getElementById("categoryFilter")
const countries = document.querySelectorAll(".country-section")
function normalize(text) {
    return text.toLowerCase()
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .trim();
    }
    function filterDestinations() {
    const searchText = normalize(searchInput.value);
    const selectedCountry = normalize(catogeryFilter.value);
    countries.forEach(country => {
const countryText = normalize(country.textContent);
const matchSearch = countryText.includes(searchText);
const matchesCategory = 
selectedCountry === "all" ||
countryText.includes(selectedCountry)
if (matchSearch && matchesCategory) {
    country.style.display = "";
} else {
    country.style.display ="none";
}
  });
    }
searchInput.addEventListener("input", filterDestinations);
catogeryFilter.addEventListener("change", filterDestinations)
const saveAllBtn = document.getElementById("saveAllBtn");
let allSaved = localStorage.getItem("allCountriesSaved") === "true"
if (allSaved) {
    saveAllBtn.textContent = "Saved";
}
saveAllBtn.addEventListener("click", function() {
    allSaved = !allSaved;
    if (allSaved) {
        localStorage.setItem("allCountriesSaved", "true");
        saveAllBtn.textContent = "Saved";
    } else {
localStorage.removeItem("allCountriesSaved");
saveAllBtn.textContent = "Save";
    }
})
const showSavedBtn = document.getElementById("showSavedBtn");
const savedDestinations = document.getElementById("savedDestinations");
showSavedBtn.addEventListener("click", function() {
const isSaved = localStorage.getItem("allCountriesSaved");
if (isSaved === "true") {
    savedDestinations.innerHTML = `
    <h3>My Saved Destinations</h3>
    <p>Turkiye</p>
    <p>London</p>
    <p>Saudi Arabia</p>
    `;
} else {
    savedDestinations.innerHTML =
    "<p> You haven't saved any destinations yet.</p>";
}
});
const moreButtons = document.querySelectorAll(".more-info");
moreButtons.forEach(button => {
    button.addEventListener("click", function() {
        const details = this.nextElementSibling;
        if (details.style.display === "none") {
            details.style.display = "block";
            this.textContent = "See less";
        } else {
            details.style.display = "none";
            this.textContent = "See more";
        }
        
  });
});