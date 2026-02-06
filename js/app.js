/**
 * app.js - Main Application Initialization & Event Handlers
 * Orchestrates the CO2 calculator functionality
 */

// Initialize application when DOM is fully loaded
document.addEventListener("DOMContentLoaded", function() {
  console.log("📱 DOM carregado, iniciando aplicação...");

  // ===========================================
  // INITIALIZATION
  // ===========================================

  // 1. Populate datalist with available cities from RoutesDB
  CONFIG.populateDataList();

  // 2. Setup auto-fill functionality for distance field
  CONFIG.setupDistanceAutoFill();

  // 3. Get form element
  const calculatorForm = document.getElementById("calculator-form");

  // 4. Add submit event listener to form
  calculatorForm.addEventListener("submit", handleFormSubmit);

  console.log("✅ Calculadora inicializada");

  // ===========================================
  // FORM SUBMIT HANDLER
  // ===========================================

  /**
   * Handle form submission
   * Validates inputs, calculates emissions, and renders results
   * @param {Event} event - Form submit event
   */
  function handleFormSubmit(event) {
    // Prevent default form submission behavior
    event.preventDefault();

    console.log("📋 Formulário enviado, processando...");

    // =========================================
    // 1. GET FORM VALUES
    // =========================================

    // Get and normalize origin input (trim whitespace and convert to lowercase)
    const origin = document.getElementById("origin").value.trim().toLowerCase();

    // Get and normalize destination input
    const destination = document.getElementById("destination").value.trim().toLowerCase();

    // Get and parse distance as float
    const distanceInput = document.getElementById("distance");
    const distance = parseFloat(distanceInput.value);

    // Get selected transport modal from checked radio button
    const transportModalElement = document.querySelector(
      'input[name="modal-selector"]:checked'
    );
    const transportModal = transportModalElement.value;

    console.log(
      `Valores capturados: ${origin} → ${destination}, ${distance}km, ${transportModal}`
    );

    // =========================================
    // 2. VALIDATE INPUTS
    // =========================================

    // Check if all required fields are filled
    if (!origin || !destination || !distanceInput.value) {
      alert("❌ Por favor, preencha todos os campos obrigatórios (origem, destino e distância)");
      return;
    }

    // Check if distance is valid and greater than 0
    if (isNaN(distance) || distance <= 0) {
      alert(
        "❌ Por favor, insira uma distância válida maior que 0 km"
      );
      return;
    }

    console.log("✓ Validação concluída com sucesso");

    // =========================================
    // 3. GET SUBMIT BUTTON & SHOW LOADING
    // =========================================

    // Get the form submit button
    const submitButton = calculatorForm.querySelector(".calculator-form__submit");

    // Show loading state (spinner + text)
    UI.showLoading(submitButton);

    // =========================================
    // 4. HIDE PREVIOUS RESULTS
    // =========================================

    // Hide previous results sections if they were visible
    UI.hideElement("results");
    UI.hideElement("comparison");
    UI.hideElement("carbon-credits");

    // =========================================
    // 5. SIMULATE PROCESSING & CALCULATE
    // =========================================

    // Use setTimeout to simulate server processing (1500ms delay)
    setTimeout(() => {
      try {
        console.log("🔄 Iniciando cálculos...");

        // =====================================
        // EMISSION CALCULATIONS
        // =====================================

        // Calculate emission for selected transport modal
        const selectedEmission = Calculator.calculateEmission(distance, transportModal);

        // Calculate car emission as baseline for comparison
        const carEmission = Calculator.calculateEmission(distance, "car");

        // Calculate savings compared to car baseline
        const savingsData = Calculator.calculateSavings(selectedEmission, carEmission);

        // Calculate all modals for comparison display
        const allModalsData = Calculator.calculateAllModals(distance);

        // Calculate carbon credits generated
        const creditsGenerated = Calculator.calculateCarbonCredits(selectedEmission);

        // Estimate carbon credit prices
        const priceEstimate = Calculator.estimateCreditPrice(creditsGenerated);

        console.log("✓ Cálculos concluídos");
        console.log(`  - Emissão: ${selectedEmission} kg CO2`);
        console.log(`  - Economia: ${savingsData.savedKg} kg (${savingsData.percentage}%)`);
        console.log(`  - Créditos: ${creditsGenerated}`);

        // =====================================
        // BUILD DATA OBJECTS FOR RENDERING
        // =====================================

        // Build results data object
        const resultsData = {
          origin: document.getElementById("origin").value, // Get original (non-lowercase) value for display
          destination: document.getElementById("destination").value, // Get original value for display
          distance: distance,
          emission: selectedEmission,
          modal: transportModal,
          savings: savingsData,
          carEmission: carEmission // Include car baseline for comparison card
        };

        // Build credits data object
        const creditsData = {
          credits: creditsGenerated,
          price: priceEstimate
        };

        // =====================================
        // RENDER RESULTS TO DOM
        // =====================================

        // Render results cards and insert into results section
        const resultsContext = document.getElementById("results-context");
        resultsContext.innerHTML = UI.renderResults(resultsData);

        // Render comparison cards and insert into comparison section
        const comparisonContext = document.getElementById("comparison-context");
        comparisonContext.innerHTML = UI.renderComparison(allModalsData, transportModal);

        // Render carbon credits information and insert into credits section
        const creditsContext = document.getElementById("carbon-credits-context");
        creditsContext.innerHTML = UI.renderCarbonCredits(creditsData);

        console.log("✓ Resultados renderizados");

        // =====================================
        // SHOW RESULTS SECTIONS & SCROLL
        // =====================================

        // Show all three results sections
        UI.showElement("results");
        UI.showElement("comparison");
        UI.showElement("carbon-credits");

        // Scroll page to results section smoothly
        UI.scrollToElement("results");

        console.log("✓ Seções visíveis, usuário redirecionado");

        // =====================================
        // RESTORE BUTTON STATE
        // =====================================

        // Hide loading state and restore button text
        UI.hideLoading(submitButton);

        console.log("✅ Processamento concluído com sucesso");
      } catch (error) {
        // =====================================
        // ERROR HANDLING
        // =====================================

        // Log detailed error to console for debugging
        console.error("❌ Erro durante o cálculo:", error);
        console.error("Stack:", error.stack);

        // Show user-friendly error message
        alert(
          "❌ Ocorreu um erro ao processar sua solicitação. Por favor, tente novamente."
        );

        // Restore button to normal state
        UI.hideLoading(submitButton);
      }
    }, 1500); // 1.5 second delay to simulate processing
  }
});
