# Weather App (React + Tailwind)

Projeto de clima feito para treinar fluxo real de dados, estados de UI e integraÃ§Ã£o com API sem chave. MantÃ©m o padrÃ£o de layout com cards, gradientes e tipografia de Google Fonts.

## O que dÃ¡ para aprender aqui

- Estrutura de projeto com Vite
  - OrganizaÃ§Ã£o de pastas e entrypoint (`main.jsx`)
  - Desenvolvimento rÃ¡pido com HMR

- Fundamentos de React
  - Estado com `useState`
  - Estado derivado com `useMemo`
  - Efeitos com `useEffect`
  - ComponentizaÃ§Ã£o simples (SearchBar, CurrentWeatherCard, ForecastGrid)

- IntegraÃ§Ã£o com API externa (Open-Meteo)
  - Geocoding por cidade
  - Busca de clima atual e previsÃ£o
  - Tratamento de erros e estados de loading

- Boas prÃ¡ticas de organizaÃ§Ã£o
  - Camada de serviÃ§o (`services/weatherApi.js`)
  - Helpers de formataÃ§Ã£o (`utils/formatters.js`)
  - PersistÃªncia com `localStorage`

- Tailwind CSS na prÃ¡tica
  - Layout responsivo (mobile + desktop)
  - Cards com blur e bordas translÃºcidas
  - Gradientes e hierarquia visual
  - Estados de hover e transiÃ§Ãµes

- UX e estados de UI
  - Mensagem de loading
  - Mensagem de erro
  - Toggle de unidade (Â°C / Â°F)
  - Quick Cities para testes rÃ¡pidos

## Como rodar

```bash
npm install
npm run dev
```

## Onde olhar no cÃ³digo

- `src/App.jsx`: orquestra estados, buscas e layout principal
- `src/services/weatherApi.js`: geocoding + clima (Open-Meteo)
- `src/utils/formatters.js`: conversÃµes e formataÃ§Ãµes de UI
- `src/components/*`: componentes visuais e reutilizÃ¡veis
- `src/index.css`: tema global, fontes e background
- `vite.config.js`: plugin do Tailwind v4
- `tailwind.config.js`: caminhos de conteÃºdo do Tailwind

## PrÃ³ximos upgrades (se quiser evoluir)

- Adicionar favoritos de cidades
- Buscar clima por geolocalizaÃ§Ã£o do navegador
- Mostrar previsÃ£o horÃ¡ria (24h)
- Adicionar mapas ou grÃ¡ficos de temperatura
