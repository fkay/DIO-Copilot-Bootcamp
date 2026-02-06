/**
 * RoutesDB - Global Routes Database
 * Contains popular Brazilian routes with distance information
 * and utility methods to retrieve city data and calculate distances
 */

const RoutesDB = {
  /**
   * Array of route objects
   * Each route contains:
   * - origin: City name with state abbreviation (e.g., "São Paulo - SP")
   * - destination: City name with state abbreviation
   * - distanceKM: Distance in kilometers between the cities
   */
  routes: [
    // Southeast - Major Capital Routes
    { origin: "São Paulo - SP", destination: "Rio de Janeiro - RJ", distanceKM: 430 },
    { origin: "São Paulo - SP", destination: "Belo Horizonte - MG", distanceKM: 590 },
    { origin: "Rio de Janeiro - RJ", destination: "Belo Horizonte - MG", distanceKM: 580 },
    { origin: "Vitória - ES", destination: "Rio de Janeiro - RJ", distanceKM: 520 },

    // Southeast - Regional Routes
    { origin: "São Paulo - SP", destination: "Campinas - SP", distanceKM: 95 },
    { origin: "São Paulo - SP", destination: "Santos - SP", distanceKM: 80 },
    { origin: "São Paulo - SP", destination: "Sorocaba - SP", distanceKM: 115 },
    { origin: "São Paulo - SP", destination: "Ribeirão Preto - SP", distanceKM: 315 },
    { origin: "Rio de Janeiro - RJ", destination: "Niterói - RJ", distanceKM: 25 },
    { origin: "Rio de Janeiro - RJ", destination: "Duque de Caxias - RJ", distanceKM: 45 },
    { origin: "Belo Horizonte - MG", destination: "Montes Claros - MG", distanceKM: 360 },
    { origin: "Belo Horizonte - MG", destination: "Uberlândia - MG", distanceKM: 550 },
    { origin: "Vitória - ES", destination: "Linhares - ES", distanceKM: 135 },

    // South - Capital Routes
    { origin: "São Paulo - SP", destination: "Curitiba - PR", distanceKM: 408 },
    { origin: "Curitiba - PR", destination: "Porto Alegre - RS", distanceKM: 1050 },
    { origin: "Curitiba - PR", destination: "Florianópolis - SC", distanceKM: 375 },
    { origin: "Porto Alegre - RS", destination: "Florianópolis - SC", distanceKM: 650 },

    // South - Regional Routes
    { origin: "Curitiba - PR", destination: "Londrina - PR", distanceKM: 350 },
    { origin: "Porto Alegre - RS", destination: "Pelotas - RS", distanceKM: 260 },
    { origin: "Florianópolis - SC", destination: "Blumenau - SC", distanceKM: 140 },

    // Northeast - Capital Routes
    { origin: "Salvador - BA", destination: "Recife - PE", distanceKM: 800 },
    { origin: "Recife - PE", destination: "Fortaleza - CE", distanceKM: 700 },
    { origin: "Fortaleza - CE", destination: "Teresina - PI", distanceKM: 500 },
    { origin: "Teresina - PI", destination: "São Luís - MA", distanceKM: 550 },

    // Northeast - Regional Routes
    { origin: "Salvador - BA", destination: "Feira de Santana - BA", distanceKM: 115 },
    { origin: "Fortaleza - CE", destination: "Natal - RN", distanceKM: 290 },
    { origin: "Recife - PE", destination: "João Pessoa - PB", distanceKM: 130 },
    { origin: "João Pessoa - PB", destination: "Natal - RN", distanceKM: 180 },
    { origin: "Maceió - AL", destination: "Recife - PE", distanceKM: 260 },
    { origin: "Natal - RN", destination: "Caicó - RN", distanceKM: 270 },

    // Center-West - Capital Routes
    { origin: "São Paulo - SP", destination: "Brasília - DF", distanceKM: 1015 },
    { origin: "Rio de Janeiro - RJ", destination: "Brasília - DF", distanceKM: 1145 },
    { origin: "Brasília - DF", destination: "Goiânia - GO", distanceKM: 210 },
    { origin: "Goiânia - GO", destination: "Cuiabá - MT", distanceKM: 650 },

    // North - Capital Routes
    { origin: "Manaus - AM", destination: "Boa Vista - RR", distanceKM: 700 },
    { origin: "Belém - PA", destination: "Macapá - AP", distanceKM: 590 },
    { origin: "Manaus - AM", destination: "Porto Velho - RO", distanceKM: 1300 },
    { origin: "Macapá - AP", destination: "Manaus - AM", distanceKM: 1150 },

    // North - Regional Routes
    { origin: "Belém - PA", destination: "Marabá - PA", distanceKM: 345 },
    { origin: "Rio Branco - AC", destination: "Cruzeiro do Sul - AC", distanceKM: 420 },
    { origin: "Porto Velho - RO", destination: "Ariquemes - RO", distanceKM: 185 },
  ],

  /**
   * Get all unique cities from routes
   * @returns {Array<string>} Sorted array of unique city names with state abbreviation
   */
  getAllCities: function() {
    const cities = new Set();

    this.routes.forEach(route => {
      // Add the complete city-state format (e.g., "São Paulo - SP")
      cities.add(route.origin);
      cities.add(route.destination);
    });
    // Convert Set to Array, sort alphabetically, and return
    return Array.from(cities).sort();
  },

  /**
   * Find distance between two cities
   * Searches in both directions and normalizes input
   * @param {string} origin - Origin city name
   * @param {string} destination - Destination city name
   * @returns {number|null} Distance in kilometers or null if route not found
   */
  findDistance: function(origin, destination) {
    // Normalize input: trim whitespace and convert to lowercase for comparison
    const normalizedOrigin = origin.trim().toLowerCase();
    const normalizedDestination = destination.trim().toLowerCase();

    // Search for route in both directions
    for (const route of this.routes) {
      const routeOrigin = route.origin.toLowerCase();
      const routeDestination = route.destination.toLowerCase();

      // Check if route matches origin -> destination
      if (routeOrigin === normalizedOrigin && routeDestination === normalizedDestination) {
        return route.distanceKM;
      }

      // Check if route matches destination -> origin (reverse direction)
      if (routeOrigin === normalizedDestination && routeDestination === normalizedOrigin) {
        return route.distanceKM;
      }
    }

    // Route not found
    return null;
  }
};
