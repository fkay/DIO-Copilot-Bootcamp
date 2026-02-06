/**
 * UI - Global UI Object
 * Handles all DOM manipulation, formatting, and rendering for the CO2 calculator
 */

const UI = {
  /**
   * ===========================================
   * UTILITY METHODS - Formatting & DOM Helpers
   * ===========================================
   */

  /**
   * Format number with decimal places and thousand separators
   * @param {number} number - Number to format
   * @param {number} decimals - Number of decimal places
   * @returns {string} Formatted number string (e.g., "1.234,56")
   */
  formatNumber: function(number, decimals = 2) {
    // Use toLocaleString for Brazilian format (1.234,56)
    return Number(number).toLocaleString("pt-BR", {
      minimumFractionDigits: decimals,
      maximumFractionDigits: decimals
    });
  },

  /**
   * Format value as Brazilian Real currency
   * @param {number} value - Value to format
   * @returns {string} Formatted currency string (e.g., "R$ 1.234,56")
   */
  formatCurrency: function(value) {
    return value.toLocaleString("pt-BR", {
      style: "currency",
      currency: "BRL"
    });
  },

  /**
   * Show hidden element by removing --hidden modifier class
   * @param {string} elementId - ID of element to show
   */
  showElement: function(elementId) {
    const element = document.getElementById(elementId);
    if (element) {
      element.classList.remove(`${elementId}--hidden`);
      console.log(`Element ${elementId} shown`);
    }
  },

  /**
   * Hide element by adding --hidden modifier class
   * @param {string} elementId - ID of element to hide
   */
  hideElement: function(elementId) {
    const element = document.getElementById(elementId);
    if (element) {
      element.classList.add(`${elementId}--hidden`);
      console.log(`Element ${elementId} hidden`);
    }
  },

  /**
   * Scroll page to element with smooth animation
   * @param {string} elementId - ID of element to scroll to
   */
  scrollToElement: function(elementId) {
    const element = document.getElementById(elementId);
    if (element) {
      element.scrollIntoView({ behavior: "smooth", block: "start" });
      console.log(`Scrolled to ${elementId}`);
    }
  },

  /**
   * ===========================================
   * RENDERING METHODS - Generate HTML Content
   * ===========================================
   */

  /**
   * Render emission results cards in a grid
   * Displays route information, distance, emission, modal, and savings
   * @param {Object} data - Result data {origin, destination, distance, emission, modal, savings, carEmission}
   * @returns {string} HTML string with results cards in 2-column grid
   */
  renderResults: function(data) {
    const modal = CONFIG.TRANSPORT_MODALS[data.modal];
    const hasSavings = data.modal !== "car" && data.savings;

    // HTML structure:
    // - Grid container with 2 columns
    // - Each card has icon on left, title and content on right

    let html = `<div class="results__grid">`;

    // Route card
    html += `
      <div class="results__card results__card--route">
        <span class="results__card-icon">🗺️</span>
        <div class="results__card-body">
          <h3 class="results__card-title">Rota</h3>
          <div class="results__card-content">
            <span class="results__card-value">${data.origin} → ${data.destination}</span>
          </div>
        </div>
      </div>
    `;

    // Distance card
    html += `
      <div class="results__card">
        <span class="results__card-icon">📏</span>
        <div class="results__card-body">
          <h3 class="results__card-title">Distância</h3>
          <div class="results__card-content">
            <span class="results__card-value">${this.formatNumber(data.distance, 1)} km</span>
          </div>
        </div>
      </div>
    `;

    // Emission card
    html += `
      <div class="results__card results__card--emission">
        <span class="results__card-icon">💨</span>
        <div class="results__card-body">
          <h3 class="results__card-title">Emissão de CO₂</h3>
          <div class="results__card-content">
            <span class="results__card-value">${this.formatNumber(data.emission, 2)} kg</span>
          </div>
        </div>
      </div>
    `;

    // Modal card
    html += `
      <div class="results__card results__card--modal">
        <span class="results__card-icon">${modal.icon}</span>
        <div class="results__card-body">
          <h3 class="results__card-title">Transporte</h3>
          <div class="results__card-content">
            <span class="results__card-value">${modal.label}</span>
          </div>
        </div>
      </div>
    `;

    // Comparison vs Car card
    if (data.modal !== "car" && data.carEmission) {
      const difference = data.carEmission - data.emission;
      const percentageSaved = (difference / data.carEmission) * 100;

      html += `
      <div class="results__card results__card--comparison">
        <span class="results__card-icon">🌿</span>
        <div class="results__card-body">
          <h3 class="results__card-title">Economia vs Carro</h3>
          <div class="results__card-content">
            <span class="results__card-value">${this.formatNumber(difference, 2)} kg</span>
            <span class="results__card-footer">${this.formatNumber(percentageSaved, 1)}% menos emissão</span>
          </div>
        </div>
      </div>
      `;
    }

    html += `</div>`; // Close grid
    return html;
  },

  /**
   * Render modal comparison with progress bars
   * Shows all transport modals with emissions and color-coded progress bars
   * @param {Array} modalsArray - Array of modal emissions from Calculator.calculateAllModals()
   * @param {string} selectedModal - Currently selected modal
   * @returns {string} HTML string with comparison items and tip
   */
  renderComparison: function(modalsArray, selectedModal) {
    // Find maximum emission for progress bar scaling (100% reference)
    const maxEmission = Math.max(...modalsArray.map(m => m.emission));

    // HTML structure:
    // - Container: comparison__item for each modal
    // - Selected state: comparison__item--selected class
    // - Header: modal icon, label, emission stats
    // - Badge: "Selecionado" if selected
    // - Progress bar: color-coded by emission level
    //   - Green: 0-25% (eco-friendly)
    //   - Yellow: 25-75% (moderate)
    //   - Orange: 75-100% (high)
    //   - Red: >100% (very high)

    let html = '<div class="comparison__list">';

    modalsArray.forEach(item => {
      const modal = CONFIG.TRANSPORT_MODALS[item.mode];
      const isSelected = item.mode === selectedModal;

      // Calculate progress bar color based on percentage vs car
      let barColor = "#27ae60"; // Green - eco-friendly
      if (item.percentageVsCar > 100) {
        barColor = "#c0392b"; // Red - worse than car
      } else if (item.percentageVsCar > 75) {
        barColor = "#e74c3c"; // Orange-red - high emissions
      } else if (item.percentageVsCar > 25) {
        barColor = "#f39c12"; // Orange - moderate
      }

      // Calculate progress bar width (relative to max emission)
      const barWidth = (item.emission / maxEmission) * 100;

      html += `
      <div class="comparison__item ${isSelected ? "comparison__item--selected" : ""}">
        <div class="comparison__item-header">
          <div class="comparison__item-modal">
            <span class="comparison__item-icon">${modal.icon}</span>
            <span class="comparison__item-label">${modal.label}</span>
          </div>
          ${isSelected ? '<span class="comparison__item-badge">✓ Selecionado</span>' : ""}
        </div>

        <div class="comparison__item-stats">
          <span class="comparison__item-emission">${this.formatNumber(item.emission, 2)} kg CO₂</span>
          <span class="comparison__item-percentage">${this.formatNumber(item.percentageVsCar, 1)}% vs Carro</span>
        </div>

        <div class="comparison__item-bar-container">
          <div
            class="comparison__item-bar"
            style="width: ${barWidth}%; background-color: ${barColor};"
          ></div>
        </div>
      </div>
      `;
    });

    html += "</div>";

    // Add helpful tip box
    html += `
      <div class="comparison__tip">
        <h4 class="comparison__tip-title">💡 Dica</h4>
        <p class="comparison__tip-text">
          Considere usar transporte público ou bicicleta para reduzir significativamente
          suas emissões de carbono!
        </p>
      </div>
    `;

    return html;
  },

  /**
   * Render carbon credits information
   * Shows credits earned and estimated market price
   * @param {Object} creditsData - Data {credits, price: {min, max, average}}
   * @returns {string} HTML string with credits and pricing information
   */
  renderCarbonCredits: function(creditsData) {
    // HTML structure:
    // - Grid container with 2 cards
    // - Card 1: Number of credits earned with helper text
    // - Card 2: Estimated price (average) with min-max range
    // - Info box: Explanation of carbon credits
    // - Action button: "Compensar emissões" (non-functional for now)

    const { credits, price } = creditsData;

    const html = `
      <div class="carbon-credits__grid">
        <div class="carbon-credits__card">
          <h3 class="carbon-credits__card-title">Créditos de Carbono</h3>
          <div class="carbon-credits__card-value">${this.formatNumber(credits, 4)}</div>
          <p class="carbon-credits__card-helper">1 crédito = 1.000 kg de CO₂</p>
        </div>

        <div class="carbon-credits__card">
          <h3 class="carbon-credits__card-title">Valor Estimado</h3>
          <div class="carbon-credits__card-value">${this.formatCurrency(price.average)}</div>
          <p class="carbon-credits__card-range">
            de ${this.formatCurrency(price.min)} a ${this.formatCurrency(price.max)}
          </p>
        </div>
      </div>

      <div class="carbon-credits__info">
        <h4 class="carbon-credits__info-title">O que são Créditos de Carbono?</h4>
        <p class="carbon-credits__info-text">
          Créditos de carbono são certificados que representam o direito de emitir uma tonelada
          de CO₂. Ao reduzir emissões, você pode gerar créditos que podem ser comercializados
          ou usados para compensar outras emissões.
        </p>
      </div>

      <button class="carbon-credits__button" disabled>
        ♻️ Compensar emissões
      </button>
    `;

    return html;
  },

  /**
   * Show loading state on button
   * Saves original text and shows spinner
   * @param {HTMLElement} buttonElement - Button element to show loading
   */
  showLoading: function(buttonElement) {
    // Save original text in data attribute for restoration
    buttonElement.dataset.originalText = buttonElement.innerText;

    // Disable button to prevent multiple submissions
    buttonElement.disabled = true;

    // Replace content with spinner and loading text
    buttonElement.innerHTML = '<span class="spinner"></span> Calculando...';

    console.log("Loading state activated");
  },

  /**
   * Hide loading state on button
   * Restores original text and enables button
   * @param {HTMLElement} buttonElement - Button element to restore
   */
  hideLoading: function(buttonElement) {
    // Enable button
    buttonElement.disabled = false;

    // Restore original text from data attribute
    buttonElement.innerText = buttonElement.dataset.originalText;

    console.log("Loading state deactivated");
  }
};
