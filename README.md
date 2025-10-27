# Calculadora de Propinas y Consumo

Una aplicación web para calcular propinas y el total del consumo en restaurantes, desarrollada con React y TypeScript.

**Autor:** Diego Vallejos  
**Curso:** React - Código con Juan (Juan de la Torre)

![Calculadora de Propinas](./public/propina.png)

## Características

- **Menú interactivo**: Selecciona platillos de un menú con precios predefinidos
- **Cálculo de propinas**: Selecciona el porcentaje de propina (10%, 20% o 50%)
- **Cálculo automático**: Muestra subtotal, propina y total en tiempo real


## Tecnologías

- React 19
- TypeScript
- Vite
- TailwindCSS
- Lucide React (iconos)

## Instalación y uso

1. Instala las dependencias:
```bash
npm install
```

2. Ejecuta el proyecto en modo desarrollo:
```bash
npm run dev
```

3. Abre [http://localhost:5173](http://localhost:5173) en tu navegador

## Scripts disponibles

- `npm run dev` - Ejecuta el servidor de desarrollo
- `npm run build` - Construye la aplicación para producción
- `npm run preview` - Previsualiza la aplicación construida
- `npm run lint` - Ejecuta el linter

## Estructura del proyecto

```
src/
├── components/          # Componentes React
├── data/               # Datos del menú
├── helpers/            # Funciones auxiliares
├── hooks/              # Custom hooks
└── types/              # Tipos de TypeScript
```
