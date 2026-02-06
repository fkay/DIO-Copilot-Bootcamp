/**
 * CONFIG - Global Configuration Object
 * Contains application constants and configuration methods
 * for the CO2 emissions calculator
 */

const CONFIG = {
  /**
   * Emission factors - CO2 emissions in kg per km
   * Based on average emissions for each transport modal
   */
  EMISSION_FACTORS: {
    bicycle: 0,      // Zero emissions for bicycles
    car: 0.12,       // 120g CO2 per km
    bus: 0.089,      // 89g CO2 per km (distributed among passengers)
    truck: 0.96      // 960g CO2 per km
  },

  /**
   * Transport modals metadata
   * Contains display information and styling for each transport option
   */
  TRANSPORT_MODALS: {
    bicycle: {
      label: "Bicicleta",
      icon: "🚲",
      color: "#3498db"  // Light blue for eco-friendly
    },
    car: {
      label: "Carro",
      icon: "🚗",
      color: "#e74c3c"  // Red-orange for higher emissions
    },
    bus: {
      label: "Ônibus",
      icon: "🚌",
      color: "#f39c12"  // Orange for moderate emissions
    },
    truck: {
      label: "Caminhão",
      icon: "🚚",
      color: "#c0392b"  // Dark red for highest emissions
    }
  },

  /**
   * Carbon credit configuration
   * Used for calculating carbon offset credits
   */
  CARBON_CREDIT: {
    KG_PER_CREDIT: 1000,      // 1 credit = 1000 kg CO2
    PRICE_MIN_BRL: 50,        // Minimum price in Brazilian Real
    PRICE_MAX_BRL: 150        // Maximum price in Brazilian Real
  },

  /**
   * Populate the datalist with cities from RoutesDB
   * Fills the cities-list datalist with all unique cities from available routes
   */
  populateDataList: function() {
    // Get cities array from RoutesDB
    const cities = RoutesDB.getAllCities();

    // Get the datalist element
    const datalist = document.getElementById("cities-list");

    // Clear existing options
    datalist.innerHTML = "";

    // Create and append option elements for each city
    cities.forEach(city => {
      const option = document.createElement("option");
      option.value = city;
      datalist.appendChild(option);
    });

    console.log(`Datalist populated with ${cities.length} cities`);
  },

  /**
   * Setup auto-fill functionality for distance field
   * Automatically calculates distance between selected cities
   * Allows manual override via checkbox
   */
  setupDistanceAutoFill: function() {
    // Get form elements
    const originInput = document.getElementById("origin");
    const destinationInput = document.getElementById("destination");
    const distanceInput = document.getElementById("distance");
    const manualDistanceCheckbox = document.getElementById("manual-distance");
    const helperText = document.querySelector(".calculator-form__helper");

    /**
     * Helper function to attempt auto-fill distance
     * Searches RoutesDB for route between origin and destination
     */
    const attemptAutoFill = () => {
      const origin = originInput.value.trim();
      const destination = destinationInput.value.trim();

      // Only attempt if both fields are filled
      if (origin && destination) {
        const distance = RoutesDB.findDistance(origin, destination);

        if (distance !== null) {
          // Route found - fill distance and show success
          distanceInput.value = distance;
          distanceInput.readOnly = true;
          helperText.textContent = "✓ Distância encontrada automaticamente";
          helperText.style.color = "#27ae60";
          manualDistanceCheckbox.checked = false;
          console.log(`Route found: ${origin} → ${destination} = ${distance} km`);
        } else {
          // Route not found - clear and suggest manual input
          distanceInput.value = "";
          distanceInput.readOnly = false;
          helperText.textContent = "⚠ Rota não encontrada. Insira a distância manualmente.";
          helperText.style.color = "#e74c3c";
          console.log(`No route found for: ${origin} → ${destination}`);
        }
      }
    };

    // Add change listeners to origin and destination inputs
    originInput.addEventListener("change", attemptAutoFill);
    destinationInput.addEventListener("change", attemptAutoFill);

    // Add change listener to manual distance checkbox
    manualDistanceCheckbox.addEventListener("change", (event) => {
      if (event.target.checked) {
        // Checkbox is checked - allow manual entry
        distanceInput.readOnly = false;
        helperText.textContent = "Insira a distância manualmente em km";
        helperText.style.color = "#7f8c8d";
        distanceInput.focus();
        console.log("Manual distance entry enabled");
      } else {
        // Checkbox is unchecked - reset to auto-fill
        distanceInput.value = "0";
        distanceInput.readOnly = true;
        helperText.textContent = "A distância será preenchida automaticamente";
        helperText.style.color = "#7f8c8d";

        // Try to auto-fill if both origin and destination are filled
        attemptAutoFill();
        console.log("Switched back to automatic distance detection");
      }
    });

    console.log("Distance auto-fill setup complete");
  }
};
