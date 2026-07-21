// • Grab the button, status div, & result div
const statusEl = document.querySelector("#status");
const resultEl = document.querySelector("#result");
const actionEl = document.querySelector("#action");
const ipUrl = "https://free.freeipapi.com/api/json";

// • Listen for a click on the button
actionEl.addEventListener("click", async (event) => {
    // • Show "loading…" in the status div before either fetch starts
    statusEl.innerText = "loading . . .";
    resultEl.innerHTML = "";

    try {
        // • Fetch #1 — call ipapi to get user's location data
        const ipResult = await fetch(ipUrl);
        if (!ipResult.ok) {
            throw new Error(`ipwho.is failed: ${ipResult.status}`);
        }
        const ipData = await ipResult.json();

        // • Grab country_code out of response
        const countryCode = ipData.countryCode;
        const countryUrl = `https://countries.dev/alpha/${countryCode}`;


        // • Fetch #2 — call REST Countries using that code
        const countryResult = await fetch(countryUrl);
        const countryData = await countryResult.json();
        console.log(countryData);

        // • Clear "loading…" once both fetches are done
        statusEl.innerText = "";
        const country = countryData;

        const currencyNames = Object.values(country.currencies).map(c => c.name).join(", ");
        const languageNames = Object.values(country.languages).map(l => l.name).join(", ");

        // • Turn the country data into cards — loop over the fields I 
        //   want to show (name, population, capital, flag, etc.) and 
        //   build a DOM element for each
        const card = document.createElement("div");
        card.className = "country-card";
        card.innerHTML = `
        <img src="${country.flags.png}" alt="Flag of ${country.name}" width="80">
        <h2>${country.name}</h2>
        <p>Capital: ${country.capital}</p>
        <p>Population: ${country.population.toLocaleString()}</p>
        <p>Currencies: ${currencyNames}</p>
        <p>Languages: ${languageNames}</p>
    `;

        // • Append the cards to the result div
        resultEl.append(card);

        // • Wrap it in try/catch — if either fetch fails, clear "loading…" 
        //   then show an error msg in the status div
    } catch (error) {
        console.error(error);
        statusEl.innerText = "Something went wrong. Try again.";
    }
});