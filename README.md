<div align="center">

# 🏎️ Catálogo de Superdeportivos

![React](https://img.shields.io/badge/React_19-20232A?style=for-the-badge&logo=react&logoColor=61DAFB)
![Vite](https://img.shields.io/badge/Vite-646CFF?style=for-the-badge&logo=vite&logoColor=white)
![JavaScript](https://img.shields.io/badge/JavaScript-F7DF1E?style=for-the-badge&logo=javascript&logoColor=black)
![CSS3](https://img.shields.io/badge/CSS3-1572B6?style=for-the-badge&logo=css3&logoColor=white)
[![StackBlitz](https://img.shields.io/badge/StackBlitz-En_Vivo-1389FD?style=for-the-badge&logo=stackblitz&logoColor=white)](https://stackblitz.com/github/wareon711/React-lista)

<p align="center">
  <strong>Proyecto escolar desarrollado con React y Vite: renderizado de lista de componentes y filtrado en tiempo real con estado (<code>useState</code>).</strong>
</p>

[🌐 Probar Demo en Vivo](https://stackblitz.com/github/wareon711/React-lista) • [📦 Ver Código en GitHub](https://github.com/wareon711/React-lista)

---

</div>

> [!TIP]
> **Prueba rápida sin instalar nada:** Puedes abrir el entorno virtual interactivo directamente en **[StackBlitz](https://stackblitz.com/github/wareon711/React-lista)** para ver la aplicación funcionando al instante.

---

## 🎨 Paleta de Colores

El diseño visual está inspirado en los superdeportivos modernos con alto contraste:

| Elemento | Muestra | Código Hex |
|---|:---:|---|
| **Fondo Principal** | ![#000000](https://img.shields.io/badge/-%23000000-000000?style=flat-square) | `#000000` (Negro Profundo) |
| **Tarjetas** | ![#2B2B2B](https://img.shields.io/badge/-%232B2B2B-2b2b2b?style=flat-square) | `#2B2B2B` (Gris Oscuro) |
| **Acentos y Etiquetas** | ![#E50914](https://img.shields.io/badge/-%23E50914-e50914?style=flat-square) | `#E50914` (Rojo Deportivo) |
| **Textos y Títulos** | ![#FFFFFF](https://img.shields.io/badge/-%23FFFFFF-ffffff?style=flat-square) | `#FFFFFF` (Blanco) |

---

## ✨ Características Principales

- 🔄 **Renderizado dinámico:** Se recorre el arreglo con `.map()` y se renderiza el componente hijo `<Carro />` pasando props.
- ⚡ **Filtrado reactivo:** Uso de `useState` conectado al `input` para filtrar la lista instantáneamente mientras el usuario escribe.
- 🖼️ **Imágenes de alta calidad:** Fotos de superdeportivos reales (Koenigsegg, Bugatti, Ferrari, Lamborghini, Porsche, etc.).
- 📱 **Cuadrícula Responsiva:**
  - 🖥️ **Escritorio:** 4 tarjetas por fila (`repeat(4, 1fr)`).
  - 💻 **Tablets:** 2 tarjetas por fila.
  - 📱 **Móviles:** 1 tarjeta por fila.

---

> [!NOTE]
> **Criterios de la tarea cumplidos:**
> 1. Renderiza una lista de componentes.
> 2. Cambia el estado reactivo con un input de búsqueda.
> 3. Código limpio, claro y fácil de entender.

---

## 💻 Instalación Local

```bash
# 1. Clonar el repositorio
git clone https://github.com/wareon711/React-lista.git

# 2. Entrar a la carpeta
cd React-lista

# 3. Instalar las dependencias
npm install

# 4. Iniciar el servidor local
npm run dev
```

Abre en tu navegador: `http://localhost:5173`

---

## 📂 Estructura de Archivos

```text
src/
├── App.css          # Estilos (paleta negro, rojo y gris)
├── App.jsx          # Estado, buscador y lista de carros
├── Carro.jsx        # Componente individual de cada tarjeta
├── index.css        # Reseteo global
└── main.jsx         # Punto de entrada de la aplicación
```

---

<div align="center">
  <sub>Desarrollado para la práctica escolar de React • 2026</sub>
</div>
