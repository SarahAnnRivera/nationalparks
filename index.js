const parkListEl = document.querySelector(".park-list");
const API_KEY = "uwyAfy6Wl02SxKrrfQOKT7j2YHbxX0F1zCXwIB14"
let allParks = [];

async function main() {
    const park = await fetch(`https://developer.nps.gov/api/v1/parks?api_key=${API_KEY}`);
    const parkData = await park.json();
   
    allParks = parkData.data;
    console.log(allParks)

    renderParks(allParks);
   
}

main();

 function renderParks(parks) {
    parkListEl.innerHTML =
        parks.map(park => parkHTML(park)).join("");
}

function parkHTML(park) {
  return `
    <div class="park-card">

      <img
        class="park-card__img"
        src="${park.images[0].url}"
        alt="${park.fullName}"
      >

      <div class="park-card__container">

        <h3>${park.name}</h3>

        <p><b>State:</b> ${park.states}</p>

        <p>${park.description}</p>

        <p>
          <a href="${park.directionsUrl}" target="_blank">
            Directions
          </a>
        </p>

      </div>

    </div>
  `;
}

const stateFilterEl = document.querySelector(".state-filter");

function stateFilter() {

    if (stateFilterEl.value === "") {

        renderParks(allParks);

    } else {

        const result = allParks.filter(
            park => park.states.includes(stateFilterEl.value)
        );

        renderParks(result);
    }
}

const searchInputEl = document.querySelector(".search-input");

function searchParks() {
  const searchTerm = searchInputEl.value.toLowerCase();

  const result = allParks.filter(park =>
    park.name.toLowerCase().includes(searchTerm) ||
    park.description.toLowerCase().includes(searchTerm)
  );

  renderParks(result);
}