# Pokedex Mobile (React Native + Expo)

Aplicación mobile construida con Expo y React Native que incluye:

- Listado de Pokemon con búsqueda y filtros por tipo.
- Detalle de Pokemon con estadísticas.
- Flujo de registro de entrenador en 3 pasos.
- Persistencia local de perfil de entrenador.

## Stack Tecnológico

### Base

- Expo SDK 54
- React Native 0.81
- TypeScript

### Navegación

- `@react-navigation/native`
- `@react-navigation/native-stack`
- `@react-navigation/bottom-tabs`

### Estado y datos

- `@tanstack/react-query` para cache de datos remotos (PokeAPI)
- `axios` para capa HTTP
- `zustand` + `persist` + `AsyncStorage` para estado local persistente

### Formularios y validación

- `react-hook-form`
- `yup`
- `@react-native-community/datetimepicker`

### UI / diseño

- Arquitectura Atomic Design (`atoms`, `molecules`, `organisms`, `plantillas`)
- `@expo/vector-icons`

### Testing

- `jest`
- `jest-expo`
- `ts-jest`

## Arquitectura

El proyecto sigue una arquitectura por capas de responsabilidad:

- `page/`: controladores de pantalla (estado y orquestación).
- `components/`: UI reusable por niveles de Atomic Design.
- `api/`: servicios y transformación de datos remotos.
- `store/`: estado local global persistente.
- `schemas/`: reglas de validación.
- `types/`: tipados centralizados.
- `utils/`: utilidades puras.

### Atomic Design aplicado

- `atoms`: piezas básicas (`AppButton`, `AppInput`, `AppChip`, `AppCard`).
- `molecules`: composiciones simples reutilizables (`AppModal`, `Loader`, `StepBulletIndicator`, etc.).
- `organisms`: bloques funcionales completos (`PokemonSearch`, `PokemonLista`).
- `plantillas`: composición por dominio (`pokedex`, `trainer`).

## Estructura de carpetas

```text
src/
   Constans/
   api/
      servicePokemon.ts
   components/
      atoms/
      molecules/
      organisms/
         pokedex/
      plantillas/
         pokedex/
         trainer/
   navigation/
      RootNavigator.tsx
   page/
      pokedex/
      trainer/
   schemas/
      trainer/
   store/
   theme/
   types/
   utils/
```

## Cómo levantar el proyecto

### 1. Requisitos

- Node.js LTS (recomendado: 20 o 22)
- npm
- Expo Go en dispositivo o emulador Android/iOS

### 2. Instalar dependencias

```bash
npm install
```

### 3. Ejecutar en desarrollo

```bash
npm run start
```

Comandos útiles:

```bash
npm run android
npm run ios
npm run web
```

## Calidad y pruebas

### Type check

```bash
npx tsc --noEmit
```

### Lint

```bash
npm run lint
```

### Unit tests

```bash
npm run test
```

Modo watch:

```bash
npm run test:watch
```

Cobertura inicial incluida:

- Utilidad `calculateAge`
- `trainerSchema`
- `trainer-store`

## Notas de dominio

- La cache de datos remotos se maneja con React Query.
- El estado del perfil de entrenador se persiste con Zustand + AsyncStorage.
- Se realiza `prefetch` de la primera página de Pokemon al bootstrap de navegación.
