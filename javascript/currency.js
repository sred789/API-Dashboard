const currencyOutput = document.getElementById("currency-output");
const baseCurrency = document.getElementById("base-currency");
const targetCurrency = document.getElementById("target-currency");

async function getExchangeRate() {
  const base = baseCurrency.value;
  const target = targetCurrency.value;
  try {
    const response = await fetch("https://open.er-api.com/v6/latest/" + base);
    const data = await response.json();
    console.log(data);
    if (data.result !== "success") {
      throw new Error("API call was not successful");
    }

    const rate = data.rates[target];
    if (!rate) {
      currencyOutput.innerHTML = "This exchange rate conversion is unsupported";
      return;
    }
    currencyOutput.innerHTML = `1 ${base} = <strong>${rate.toFixed(
      2
    )} ${target}</strong>`;
  } catch (error) {
    console.error("Error fetching exchange rate: ", error);
    currencyOutput.innerHTML = "Could not retreieve exchange rate data. ";
  }
}
