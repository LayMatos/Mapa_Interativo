# Mapa Interativo — Comandos Regionais (MT)

Aplicação web para visualizar os **15 Comandos Regionais da Polícia Militar de Mato Grosso**, com mapa coroplético interativo, camadas configuráveis, legenda clicável e layout responsivo para desktop e mobile.

Projeto **standalone** — sem dependências internas da PMMT. Utiliza **React**, **Leaflet** e **GeoJSON** dos municípios de MT.

---

## Prévia

### Visão geral (desktop)

![Visão geral do mapa — desktop](docs/screenshots/desktop-overview.png)

### Mapa com áreas por CR

![Mapa coroplético por Comando Regional](docs/screenshots/desktop-map.png)

### Contornos dos municípios

![Camada de contornos administrativos](docs/screenshots/desktop-outlines.png)

### Sedes dos Comandos Regionais

![Marcadores nas cidades-sede dos CRs](docs/screenshots/desktop-markers.png)

### Modo escuro

![Interface em modo escuro](docs/screenshots/desktop-dark-mode.png)

### Mobile

![Layout responsivo no celular](docs/screenshots/mobile-overview.png)

> No mobile, **camadas** ficam acima do mapa e a **legenda** abaixo — sem sobrepor a área do mapa.

---

## Funcionalidades

| Recurso | Descrição |
|---------|-----------|
| **Coroplético por CR** | Municípios coloridos conforme o Comando Regional |
| **Contornos** | Limites administrativos sem preenchimento |
| **Sedes dos CRs** | Marcadores numerados nas cidades-sede |
| **Legenda interativa** | Clique para filtrar/destacar um CR |
| **Painel de camadas** | Ative ou desative visualizações |
| **Modo escuro/claro** | Alternância de tema com persistência |
| **Responsivo** | Layout adaptado para celular e desktop |
| **API opcional** | Totais de efetivo nos popups (sem autenticação) |

---

## Tecnologias

- [React 18](https://react.dev/) + [TypeScript](https://www.typescriptlang.org/)
- [Vite 6](https://vite.dev/)
- [Leaflet](https://leafletjs.com/) + [react-leaflet](https://react-leaflet.js.org/)
- [Tailwind CSS 3](https://tailwindcss.com/)
- [OpenStreetMap](https://www.openstreetmap.org/) (tiles base)
- [esri-leaflet](https://developers.arcgis.com/esri-leaflet/) *(preparado para camadas ArcGIS)*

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

### API backend (opcional)

Para exibir totais de policiais nos popups das sedes, crie um arquivo `.env`:

```env
VITE_BACKEND_URL=http://localhost:8000/api
```

Sem a API, o mapa funciona normalmente — os popups exibem **0** nos totais.

---

## Estrutura do projeto

```
mapa-arqgis/
├── docs/screenshots/          # Imagens do README
├── public/                    # Assets estáticos
├── src/
│   ├── components/
│   │   ├── layout/            # Cabeçalho e hero da página
│   │   ├── map/               # Módulo de mapa
│   │   │   ├── lib/           # InteractiveMap, GeoJsonLayer, etc.
│   │   │   └── mt/            # Camadas específicas de MT
│   │   └── ui/                # ThemeToggle e utilitários visuais
│   ├── constants/             # Cores CR, sedes, layout
│   ├── contexts/              # Dark mode
│   ├── data/
│   │   ├── geo-MT.json        # GeoJSON dos municípios
│   │   └── grupodeMunicipios.ts
│   ├── hooks/
│   ├── pages/MAPA/
│   ├── services/api.ts
│   └── utils/mtGeo/
├── scripts/capture-screenshots.mjs
└── package.json
```

---

## Camadas do mapa

1. **Áreas por CR** — preenchimento colorido por Comando Regional  
2. **Contornos dos municípios** — apenas bordas administrativas  
3. **Sedes dos CRs** — marcadores numerados com popup informativo  

---

## Regenerar screenshots do README

Com o preview rodando em outro terminal:

```bash
npx vite preview --port 4173
npm run screenshots
```

*(Requer Playwright instalado como devDependency.)*

---

## Licença

Projeto pessoal — uso livre para estudo e adaptação.
