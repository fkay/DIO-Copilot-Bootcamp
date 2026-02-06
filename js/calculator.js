/**
 * Calculator - Global Calculator Object
 * Contains methods for CO2 emissions calculations
 * and carbon credit estimation
 */

const Calculator = {
  /**
   * Calculate CO2 emission for a given distance and transport modal
   * @param {number} distanceKm - Distance in kilometers
   * @param {string} transportModal - Transport modal key (bicycle, car, bus, truck)
   * @returns {number} CO2 emission in kg, rounded to 2 decimal places
   */
  calculateEmission: function(distanceKm, transportModal) {
    // Get emission factor from CONFIG for the specified modal
    const emissionFactor = CONFIG.EMISSION_FACTORS[transportModal];

    // Calculate emission: distance * factor
    const emission = distanceKm * emissionFactor;

    // Round to 2 decimal places
    return Math.round(emission * 100) / 100;
  },

  /**
   * Calculate emissions for all transport modals
   * Compares each modal's emission to car baseline
   * @param {number} distanceKm - Distance in kilometers
   * @returns {Array} Sorted array of emission objects [{mode, emission, percentageVsCar}, ...]
   *                  Sorted by emission (lowest first)
   */
  calculateAllModals: function(distanceKm) {
    const results = [];

    // Calculate car baseline for comparison
    const carBaseline = this.calculateEmission(distanceKm, "car");

    // Iterate through all transport modals in CONFIG.EMISSION_FACTORS
    Object.keys(CONFIG.EMISSION_FACTORS).forEach(modal => {
      // Calculate emission for this modal
      const emission = this.calculateEmission(distanceKm, modal);

      // Calculate percentage vs car baseline
      // If car baseline is 0, percentage is 0
      const percentageVsCar = carBaseline > 0
        ? Math.round((emission / carBaseline) * 10000) / 100  // Round to 2 decimals
        : 0;

      // Create result object
      const result = {
        mode: modal,
        emission: emission,
        percentageVsCar: percentageVsCar
      };

      results.push(result);
    });

    // Sort by emission (lowest first - most eco-friendly)
    results.sort((a, b) => a.emission - b.emission);

    return results;
  },

  /**
   * Calculate CO2 savings compared to baseline emission
   * @param {number} emission - Current emission in kg
   * @param {number} baselineEmission - Baseline emission to compare against (usually car)
   * @returns {Object} {savedKg, percentage} - Rounded to 2 decimal places
   */
  calculateSavings: function(emission, baselineEmission) {
    // Calculate saved kg: baseline - current emission
    const savedKg = Math.round((baselineEmission - emission) * 100) / 100;

    // Calculate percentage saved: (saved / baseline) * 100
    const percentage = baselineEmission > 0
      ? Math.round((savedKg / baselineEmission) * 10000) / 100  // Round to 2 decimals
      : 0;

    return {
      savedKg: savedKg,
      percentage: percentage
    };
  },

  /**
   * Calculate carbon credits from CO2 emission
   * Based on CONFIG.CARBON_CREDIT.KG_PER_CREDIT (1 credit = 1000 kg CO2)
   * @param {number} emissionKg - Emission in kilograms
   * @returns {number} Number of carbon credits, rounded to 4 decimal places
   */
  calculateCarbonCredits: function(emissionKg) {
    // Divide emission by KG per credit
    const credits = emissionKg / CONFIG.CARBON_CREDIT.KG_PER_CREDIT;

    // Round to 4 decimal places
    return Math.round(credits * 10000) / 10000;
  },

  /**
   * Estimate carbon credit price range based on market prices
   * Uses min and max prices from CONFIG.CARBON_CREDIT
   * @param {number} credits - Number of carbon credits
   * @returns {Object} {min, max, average} - Prices in BRL, rounded to 2 decimal places
   */
  estimateCreditPrice: function(credits) {
    const priceMin = CONFIG.CARBON_CREDIT.PRICE_MIN_BRL;
    const priceMax = CONFIG.CARBON_CREDIT.PRICE_MAX_BRL;

    // Calculate total min price
    const minTotal = Math.round(credits * priceMin * 100) / 100;

    // Calculate total max price
    const maxTotal = Math.round(credits * priceMax * 100) / 100;

    // Calculate average price
    const averageTotal = Math.round((minTotal + maxTotal) / 2 * 100) / 100;

    return {
      min: minTotal,
      max: maxTotal,
      average: averageTotal
    };
  }
};
