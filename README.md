# 🎁 Quiz de Navidad

PWA (React + TypeScript + Vite) para desvelar un regalo de Navidad en forma de quiz.

## Desarrollo

```bash
npm install
npm run dev       # servidor local (accesible desde el móvil en la misma wifi)
npm run build     # genera dist/
npm run preview   # sirve dist/
```

Los textos (opciones, bromas de Papá Noel, info final) están en `src/data.ts`.

## Despliegue

Cada push a `main` publica la app en GitHub Pages mediante `.github/workflows/deploy.yml`.
En el repositorio: **Settings → Pages → Source: GitHub Actions**.

## Instalar en iPhone

Abrir la URL en **Safari** → botón Compartir → **Añadir a pantalla de inicio**.
