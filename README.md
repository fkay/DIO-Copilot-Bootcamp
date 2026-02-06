# 🌿 Calculadora de Emissão de CO2 ♻️

## Sobre o Projeto

Este projeto foi desenvolvido como parte do **Bootcamp de GitHub Copilot da DIO** com o objetivo de testar e demonstrar as capacidades do **GitHub Copilot** durante o desenvolvimento com *vibe coding* no **Visual Studio Code**.

O projeto implementa uma **Calculadora de Emissão de CO2** interativa que permite calcular as emissões de carbono de diferentes modalidades de transporte entre cidades brasileiras, comparar alternativas mais sustentáveis e visualizar dados sobre créditos de carbono.

Os prompts usados nas etapas de criação estão no arquivo chat.json.

## 🎯 Funcionalidades

- **Cálculo Automático de Distância**: Utiliza uma lista fixas de rotas brasileiras para preencher automaticamente a distância entre cidades
- **Múltiplas Modalidades de Transporte**: Suporte para Bicicleta, Carro, Ônibus e Caminhão
- **Comparação de Emissões**: Compara as emissões de cada modalidade contra a emissão baseline do carro
- **Cálculo de Economia**: Mostra quanto de emissão é economizado ao usar uma modalidade menos poluente
- **Créditos de Carbono**: Calcula quantos créditos de carbono são gerados e estima seu valor de mercado
- **Interface Responsiva**: Design moderno e adaptável para dispositivos mobile
- **Animações Suaves**: Transições agradáveis e feedback visual para melhor UX

## 📁 Estrutura do Projeto

```text
📦DIO-copilot
 ┣ 📂css
 ┃ ┗ 📜style.css
 ┣ 📂js
 ┃ ┣ 📜app.js
 ┃ ┣ 📜calculator.js
 ┃ ┣ 📜config.js
 ┃ ┣ 📜routes-data.js
 ┃ ┗ 📜ui.js
 ┣ 📜chat.json
 ┣ 📜index.html
 ┗ 📜README.md
```

### Descrição dos Arquivos

#### `index.html`

- Estrutura HTML5 semântica com `<header>`, `<main>`, `<footer>`
- Formulário interativo (id: `calculator-form`) com:
  - Inputs de autocomplete para origem e destino
  - Input readonly para distância com preenchimento automático
  - Checkbox para permitir entrada manual de distância
  - Seletor visual de modalidade com radio buttons em grid
  - Botão de submit com spinner de carregamento
- Três seções de resultados (inicialmente ocultas):
  - `#results` - Resultados principais
  - `#comparison` - Comparação entre modalidades
  - `#carbon-credits` - Informações sobre créditos de carbono
- Meta tags para responsividade e SEO
- Carregamento de 5 arquivos JavaScript em ordem específica

#### `css/style.css`

- **Reset**: Estilos padrão zerando margens e padding
- **Tema**: Gradiente verde claro de fundo, paleta de cores eco-friendly
- **Layout**: Grid responsivo, flexbox para alinhamentos
- **Componentes**: Estilos para header, form, cards, buttons, badges
- **BEM**: Nomenclatura consistente (bloco__elemento--modificador)
- **Animações**: Fade-in para seções, spinner de carregamento, transições suaves
- **Responsividade**: Media query para devices ≤ 768px com ajustes de tamanho e layout

#### `js/routes-data.js`

- **RoutesDB**: Objeto global com banco de rotas brasileiras
- **37 rotas**: Cobrindo principais capitais e cidades do Brasil
- **Métodos**:
  - `getAllCities()` - Retorna array de cidades únicas (com estado)
  - `findDistance(origin, destination)` - Busca distância em ambas direções

#### `js/config.js`

- **EMISSION_FACTORS**: Fatores de emissão CO2 (kg/km) por modalidade
- **TRANSPORT_MODALS**: Metadados de transporte (label, emoji, cor)
- **CARBON_CREDIT**: Configurações de créditos (valor = 1000kg, preço BRL)
- **Métodos**:
  - `populateDataList()` - Popula datalist com cidades
  - `setupDistanceAutoFill()` - Implementa detecção automática de rotas

#### `js/calculator.js`

- **Calculator**: Objeto com lógica matemática de cálculos
- **Métodos**:
  - `calculateEmission(distance, modal)` - Emissão total em kg
  - `calculateAllModals(distance)` - Emissões de todas modalidades com % vs carro
  - `calculateSavings(emission, baseline)` - kg e % economizados
  - `calculateCarbonCredits(emissionKg)` - Conversão para créditos
  - `estimateCreditPrice(credits)` - Preço min/max/average em BRL

#### `js/ui.js`

- **UI**: Objeto com funções de renderização e formatação
- **Formatadores**:
  - `formatNumber(number, decimals)` - Formato brasileiro (1.234,56)
  - `formatCurrency(value)` - Formato monetário (R$ 1.234,56)
- **DOM Helpers**:
  - `showElement/hideElement` - Mostra/oculta seções
  - `scrollToElement` - Scroll suave para elemento
  - `showLoading/hideLoading` - Estados de carregamento
- **Renderizadores**:
  - `renderResults()` - Cards de resultado em grid 2x2
  - `renderComparison()` - Tabela comparativa com barras progressivas
  - `renderCarbonCredits()` - Info de créditos e preços

#### `js/app.js`

- **Inicialização**: DOMContentLoaded listener
  - Popula datalist de cidades
  - Ativa auto-fill de distância
  - Conecta handler do formulário
- **Orquestração**: Gerencia fluxo de submissão
  - Validação de inputs
  - Simulação de processamento (1500ms)
  - Executa todos os cálculos
  - Renderiza resultados
  - Gerencia states de carregamento

## 🚀 Como Usar

1. **Preencher Origem**: Selecione uma cidade da lista de autocomplete
2. **Preencher Destino**: Selecione outra cidade
3. **Distância**: Preenchida automaticamente se a rota existe, senão insira manualmente
4. **Modalidade**: Selecione o tipo de transporte desejado
5. **Calcular**: Clique em "Calcular Emissão"
6. **Resultados**: Visualize:
   - Rota e distância percorrida
   - Emissão de CO2 do transporte escolhido
   - Comparação com outras modalidades
   - Economia vs modalidade carro
   - Créditos de carbono gerados

## 🛠️ Tecnologias Utilizadas

- **HTML5**: Estrutura semântica
- **CSS3**: Grid, Flexbox, Gradientes, Animações
- **JavaScript Vanilla**: Sem frameworks, código modular
- **GitHub Copilot**: Assistência no desenvolvimento com vibe coding

## 📊 Dados de Emissão

Fatores de emissão utilizados (kg CO2/km):

- **Bicicleta**: 0 (zero emissão)
- **Carro**: 0.12 (120g/km)
- **Ônibus**: 0.089 (89g/km - distribuído entre passageiros)
- **Caminhão**: 0.96 (960g/km)

## 💡 Crédito

Desenvolvido por **FaK** para o **Bootcamp GitHub Copilot da DIO**

---

**🌍 Contribua para um planeta mais verde!** Escolha modalidades de transporte sustentáveis e acompanhe seu impacto no carbono.
