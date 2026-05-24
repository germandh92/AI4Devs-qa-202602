# Ejercicio QA - Pruebas E2E de la vista `position`

## Objetivo

Configurar Cypress en el proyecto y crear pruebas End-to-End para validar la vista `position` del flujo de selección.

## Alcance

- Verificar la carga correcta de la página de detalle de posición.
- Verificar que se muestran las columnas de cada fase del proceso.
- Verificar que los candidatos aparecen en la columna correspondiente.
- Verificar el cambio de fase de un candidato.
- Verificar la llamada al backend para persistir el cambio de fase.

## Archivos creados o modificados

- `frontend/cypress.config.js`
- `frontend/cypress/integration/position.spec.js`
- `frontend/cypress/support/e2e.js`
- `frontend/src/components/PositionDetails.js`
- `frontend/src/components/StageColumn.js`
- `frontend/src/components/CandidateCard.js`
- `frontend/package.json`

## Preparacion del entorno

1. Instalar dependencias del frontend:

```bash
cd frontend
npm install
```

2. Arrancar la aplicacion frontend:

```bash
npm start
```

La aplicacion quedara disponible en `http://localhost:3000`.

## Ejecucion de pruebas E2E

Abrir Cypress en modo interactivo:

```bash
cd frontend
npx cypress open
```

Tambien se puede ejecutar en modo headless:

```bash
cd frontend
npx cypress run
```

## Cobertura implementada

### 1. Carga de la pagina de `position`

- Comprueba que se muestra el titulo de la posicion.
- Comprueba que aparecen las columnas `Initial Screening`, `Technical Interview` y `Manager Interview`.
- Comprueba que cada candidato renderiza en su fase actual.

### 2. Cambio de fase de un candidato

- Simula el movimiento de una tarjeta usando la interaccion de teclado soportada por `react-beautiful-dnd`.
- Verifica que el candidato desaparece de la columna origen.
- Verifica que el candidato aparece en la columna destino.
- Verifica que se lanza la peticion `PUT /candidates/:id` con `applicationId` y `currentInterviewStep` actualizados.

## Notas tecnicas

- Las pruebas usan `cy.intercept()` para aislar la vista y validar el contrato HTTP sin depender de datos reales del backend.
- Se han anadido `data-testid` para hacer los selectores de Cypress mas estables.
- Se ha corregido la carga de datos de `PositionDetails` para evitar condiciones de carrera entre fases y candidatos.
