# Mapa Interativo — Comandos Regionais (MT)

Aplicação web para visualizar os **15 Comandos Regionais da Polícia Militar de Mato Grosso**, com mapa coroplético interativo, ferramentas de análise, camadas configuráveis e layout responsivo.

Projeto **standalone** — sem Keycloak e sem bibliotecas internas da PMMT. Stack: **React**, **Leaflet**, **GeoJSON** dos municípios de MT e tiles **ArcGIS Online**.

---

## Prévia

### Visão geral (desktop)

Mapa amplo à esquerda; painel **Controles** e legenda na coluna direita.

![Visão geral do mapa — desktop](docs/screenshots/desktop-overview.png)

### Mapa com áreas por CR

![Mapa coroplético por Comando Regional](docs/screenshots/desktop-map.png)

### Ferramentas — medir entre pontos

![Painel Ferramentas com medição origem/destino](docs/screenshots/desktop-tools.png)

### Medição sede → sede (linha reta + estradas)

Tracejado cinza = linha reta · linha laranja = rota OSRM (OpenStreetMap).

![Rota entre sedes CR 1 e CR 3](docs/screenshots/desktop-measure-route.png)

### Contornos dos municípios

![Camada de contornos administrativos](docs/screenshots/desktop-outlines.png)

### Sedes dos Comandos Regionais

![Marcadores nas cidades-sede dos CRs](docs/screenshots/desktop-markers.png)

### Modo escuro

![Interface em modo escuro](docs/screenshots/desktop-dark-mode.png)

### Mobile

![Layout responsivo no celular](docs/screenshots/mobile-overview.png)

> **Desktop:** mapa amplo à esquerda; **Controles** e **legenda** na coluna direita (sem cobrir o mapa).  
> **Mobile:** botão flutuante **Controles** abre um drawer; legenda em grade abaixo do mapa.

---

## Funcionalidades

### Mapa e dados

| Recurso | Descrição |
|---------|-----------|
| **Coroplético por CR** | Municípios coloridos conforme o Comando Regional |
| **Contornos** | Limites administrativos sem preenchimento |
| **Sedes dos CRs** | Marcadores numerados nas cidades-sede |
| **Legenda interativa** | Clique para filtrar/destacar um CR (recolhível no mobile) |
| **Busca de municípios** | Barra no mapa com autocomplete e centralização automática |
| **Popup rico** | Nome, CR, sede regional e quantidade de municípios |

### Mapas base (ArcGIS / OSM)

| Basemap | Descrição |
|---------|-----------|
| ArcGIS Ruas | Ruas e endereços — zoom até nível de quadra |
| ArcGIS Satélite | Imagens de alta resolução |
| Satélite + rótulos | Imagery com nomes de cidades e vias |
| ArcGIS Topográfico | Relevo e referências geográficas |
| OpenStreetMap | Mapa colaborativo de referência |

Sem camadas de dados ativas, o zoom libera até **nível 19** (exploração urbana).

### Painel **Controles do mapa** (3 abas)

| Aba | Conteúdo |
|-----|----------|
| **Camadas** | Mapa base, dados MT, heatmap, cluster, modo explorar, ArcGIS FeatureServer |
| **Ferramentas** | GPS, medidor por cliques, **medir entre pontos**, exportar PNG, mini-mapa |
| **Análise** | Filtro por CR, timeline (2010–2024), comparar dois CRs lado a lado |

### Ferramentas do mapa

| Ferramenta | Descrição |
|------------|-----------|
| **Minha localização** | GPS com marcador azul, círculo de precisão e zoom automático |
| **Cliques no mapa** | Medidor livre por cliques; duplo clique para finalizar |
| **Medir entre pontos** | Origem e destino: minha localização, município ou sede de CR |
| **Distância linha reta** | Haversine entre os dois pontos (tracejado cinza no mapa) |
| **Distância por estradas** | Rota OSRM/OpenStreetMap + tempo estimado de carro (linha laranja) |
| **Tela cheia** | Botão nativo Leaflet (canto superior direito) |
| **Exportar PNG** | Captura do mapa via html2canvas |
| **Mini-mapa** | Visão geral com retângulo da área visível |
| **Modo explorar** | Desliga camadas de dados e libera zoom urbano |

### Outros

| Recurso | Descrição |
|---------|-----------|
| **Modo escuro/claro** | Alternância de tema com persistência |
| **API opcional** | Totais de efetivo nos popups das sedes (sem autenticação) |
| **Lazy load GeoJSON** | Camadas de município só a partir de zoom ≥ 5 |

---

## Tecnologias

- [React 18](https://react.dev/) + [TypeScript](https://www.typescriptlang.org/)
- [Vite 6](https://vite.dev/)
- [Leaflet](https://leafletjs.com/) + [react-leaflet](https://react-leaflet.js.org/)
- [Tailwind CSS 3](https://tailwindcss.com/)
- Tiles **ArcGIS Online** (URL direta) e [OpenStreetMap](https://www.openstreetmap.org/)
- [OSRM](https://project-osrm.org/) — rotas rodoviárias (servidor público ou self-hosted)
- [esri-leaflet](https://developers.arcgis.com/esri-leaflet/) — camadas FeatureServer
- [leaflet.fullscreen](https://github.com/brunob/leaflet.fullscreen), [leaflet.heat](https://github.com/Leaflet/Leaflet.heat), [leaflet.markercluster](https://github.com/Leaflet/Leaflet.markercluster)
- [html2canvas](https://html2canvas.hertzen.com/) — exportação de imagem

---

## Como rodar

### Pré-requisitos

- Node.js 18+
- npm

### Instalação

```bash
cd mapa-arqgis
npm install
```

### Desenvolvimento

```bash
npm run dev
```

Abra [http://localhost:5173](http://localhost:5173).

### Build de produção

```bash
npm run build
npm run preview
```

---

## Variáveis de ambiente

Copie `.env.example` para `.env` e ajuste conforme necessário:

```env
# API backend (opcional — totais nos popups das sedes)
VITE_BACKEND_URL=http://localhost:8000/api

# Camadas ArcGIS FeatureServer (URLs separadas por vírgula)
# VITE_ARCGIS_FEATURE_LAYER_URLS=https://services.arcgis.com/.../FeatureServer/0

# Chave ArcGIS (opcional, para camadas protegidas)
# VITE_ARCGIS_API_KEY=

# Servidor OSRM para rotas por estradas (opcional)
# VITE_OSRM_URL=https://router.project-osrm.org
```

Sem a API, o mapa funciona normalmente — os popups das sedes exibem **0** nos totais.

### Geolocalização

A **Minha localização** exige:

- Navegador com [Geolocation API](https://developer.mozilla.org/docs/Web/API/Geolocation_API)
- Contexto seguro: **HTTPS** ou **http://localhost**
- Permissão de localização no navegador (e, no Windows, localização do sistema ativada)

### Rotas por estradas (OSRM)

A medição **entre pontos** consulta um servidor OSRM (padrão: `router.project-osrm.org`). Requer conexão com a internet. Se o serviço falhar, a linha reta continua visível.

---

## Uso rápido

1. **Buscar município** — use a barra no canto superior esquerdo do mapa.
2. **Controles** — desktop: painel à direita; mobile: botão flutuante **Controles**.
3. **Filtrar por CR** — clique na legenda ou use **Análise → Filtrar por CR**.
4. **Medir distância** — **Ferramentas → Medir entre pontos**: escolha origem/destino (GPS, município ou sede) e clique **Calcular distância**.
5. **Explorar ruas** — ative **Modo explorar** (aba Camadas) e desligue as demais camadas de dados.

---

## Estrutura do projeto

```
mapa-arqgis/
├── docs/screenshots/              # Imagens do README
├── public/
├── src/
│   ├── components/
│   │   ├── layout/                # AppHeader, MapPageHero
│   │   ├── map/
│   │   │   ├── lib/               # InteractiveMap, GeoJsonLayer, painéis base
│   │   │   ├── mt/                # Camadas MT (CR, contornos, marcadores)
│   │   │   ├── tools/             # Busca, GPS, medidor, rotas, export, etc.
│   │   │   ├── layers/            # Heatmap, cluster, FeatureServer
│   │   │   ├── ui/                # Ícones, abas, seções do painel
│   │   │   MapControlCenter.tsx   # Painel unificado (3 abas)
│   │   │   MapMobileDrawer.tsx    # Drawer mobile
│   │   │   CrRegionalMap.tsx      # Componente principal
│   │   └── ui/                    # ThemeToggle
│   ├── config/
│   │   arcgisBasemaps.ts          # Opções de mapa base
│   │   arcgisTileBasemaps.ts      # URLs de tiles ArcGIS
│   │   arcgisFeatureLayers.ts     # FeatureServer (.env)
│   │   mapFeatures.ts             # Timeline, zoom lazy
│   ├── constants/                 # Cores CR, sedes
│   ├── contexts/
│   │   DarkModeContext.tsx
│   │   MapFeaturesContext.tsx     # Estado global do mapa
│   ├── data/
│   │   geo-MT.json
│   │   grupodeMunicipios.ts
│   ├── hooks/
│   ├── pages/MAPA/
│   ├── services/api.ts
│   └── utils/
│       map/                       # Geolocalização, medição, rotas OSRM
│       mtGeo/                     # Helpers e busca de municípios
├── scripts/
│   capture-screenshots.mjs
│   capture-mobile-screenshot.mjs
└── package.json
```

---

## Camadas de dados

1. **Áreas por CR** — preenchimento colorido por Comando Regional  
2. **Contornos dos municípios** — apenas bordas administrativas  
3. **Sedes dos CRs** — marcadores numerados com popup informativo  
4. **Heatmap** — intensidade nas sedes dos CRs  
5. **Cluster** — agrupamento de marcadores (demonstração)  
6. **ArcGIS FeatureServer** — camadas externas via `.env`  
7. **Camadas opcionais MT** — visualização alternativa do GeoJSON  

---

## Scripts úteis

| Comando | Descrição |
|---------|-----------|
| `npm run dev` | Servidor de desenvolvimento |
| `npm run build` | Build de produção |
| `npm run preview` | Preview do build |
| `npm run screenshots` | Captura screenshots desktop (+ rota, ferramentas) |
| `npm run screenshots:mobile` | Captura screenshot mobile |

Para regenerar todas as imagens do README, com o preview rodando:

```bash
npm run build
npm run preview
# em outro terminal:
npm run screenshots
npm run screenshots:mobile
```

*(Requer Playwright instalado como devDependency.)*

---

## Licença

Projeto pessoal — uso livre para estudo e adaptação.
