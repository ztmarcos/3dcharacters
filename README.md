# 🎭 3D LEGO Characters Collection

Una aplicación React interactiva que presenta una colección de 10 personajes LEGO únicos en 3D, con sistema de generación aleatoria y controles interactivos.

## ✨ Características

- **10 Personajes Únicos**: Cada personaje tiene colores, accesorios y personalidades distintas
- **Renderizado 3D**: Utiliza Three.js con React Three Fiber para gráficos 3D fluidos
- **Sistema Aleatorio**: Genera personajes al azar y acumula múltiples en pantalla
- **Controles Interactivos**: Ajusta posición, rotación y escala de cada personaje
- **Modo Edición**: Activa/desactiva controles para manipular personajes
- **Interfaz Intuitiva**: Paneles de control organizados y fáciles de usar
- **Accesorios Dinámicos**: Cada personaje puede tener capas, máscaras, espadas, alas y más

## 🚀 Tecnologías Utilizadas

- **React 18** - Framework de interfaz de usuario
- **Three.js** - Biblioteca de gráficos 3D
- **React Three Fiber** - Integración de React con Three.js
- **React Three Drei** - Utilidades y helpers para React Three Fiber
- **Vite** - Herramienta de construcción rápida

## 📦 Instalación

1. **Clona el repositorio**
   ```bash
   git clone https://github.com/ztmarcos/3dcharacters.git
   cd 3dcharacters
   ```

2. **Instala las dependencias**
   ```bash
   npm install
   ```

3. **Ejecuta la aplicación**
   ```bash
   npm run dev
   ```

4. **Abre tu navegador**
   - La aplicación se abrirá automáticamente en `http://localhost:3000`

## 🎮 Cómo Usar

### Controles Básicos
- **Mouse**: Arrastra para rotar la cámara
- **Scroll**: Zoom in/out
- **Click**: Selecciona personajes

### Panel Izquierdo - Selector de Personajes
- **🎲 Generar Aleatorio**: Crea un personaje aleatorio
- **➕ Agregar Otro**: Añade otro personaje aleatorio (acumula en pantalla)
- **👥 Reset**: Muestra todos los personajes
- **👁️/🙈**: Botones individuales para ocultar/mostrar cada personaje

### Panel Derecho - Controles del Personaje
- **✏️ Editar**: Activa el modo de edición para manipular el personaje seleccionado
- **Posición**: Ajusta X, Y, Z del personaje
- **Rotación**: Controla la rotación en cada eje
- **Escala**: Cambia el tamaño del personaje
- **🔄 Restablecer**: Vuelve a la configuración por defecto

## 🎨 Personajes Disponibles

1. **Guerrero Clásico** - Espada y escudo
2. **Mago Misterioso** - Capa y varita
3. **Explorador Aventurero** - Mochila y brújula
4. **Científico Loco** - Bata de laboratorio y gafas
5. **Pirata Valiente** - Parche en el ojo y sombrero
6. **Caballero Noble** - Armadura y casco
7. **Ninja Silencioso** - Máscara y capucha
8. **Astronauta Espacial** - Casco espacial y alas
9. **Arquero Élfico** - Arco y flechas
10. **Robot Futurista** - Antenas y luces LED

## 🔧 Estructura del Proyecto

```
src/
├── components/
│   ├── CharacterSelector.jsx    # Selector de personajes y controles aleatorios
│   ├── ControlPanel.jsx         # Panel de controles de posición/rotación/escala
│   ├── EnhancedLegoCharacter.jsx # Personaje LEGO con accesorios dinámicos
│   └── LegoCharacter.jsx        # Personaje LEGO básico
├── data/
│   └── characters.js            # Configuración de todos los personajes
├── App.jsx                      # Componente principal de la aplicación
└── main.jsx                     # Punto de entrada de React
```

## 🎯 Funcionalidades Principales

### Sistema de Generación Aleatoria
- Selecciona personajes al azar de la colección
- Mantiene personajes anteriores visibles al generar nuevos
- Permite acumular múltiples personajes en pantalla

### Gestión de Visibilidad
- Control individual de visibilidad para cada personaje
- Funciona tanto en modo normal como en modo aleatorio
- Botones intuitivos para ocultar/mostrar

### Controles de Transformación
- Posicionamiento preciso en 3D
- Rotación controlada en todos los ejes
- Escalado proporcional
- Modo de edición para activar/desactivar controles

## 🐛 Solución de Problemas

### Imágenes Parpadeando
- Asegúrate de que el navegador soporte WebGL
- Verifica que no haya conflictos de memoria

### Controles No Responden
- Activa el modo de edición con el botón "✏️ Editar"
- Verifica que un personaje esté seleccionado

### Rendimiento Lento
- Reduce el número de personajes visibles simultáneamente
- Cierra otras pestañas del navegador

## 🤝 Contribuir

1. Fork el proyecto
2. Crea una rama para tu feature (`git checkout -b feature/AmazingFeature`)
3. Commit tus cambios (`git commit -m 'Add some AmazingFeature'`)
4. Push a la rama (`git push origin feature/AmazingFeature`)
5. Abre un Pull Request

## 📝 Licencia

Este proyecto está bajo la Licencia MIT. Ver `LICENSE` para más detalles.

## 👨‍💻 Autor

**ztmarcos** - [GitHub](https://github.com/ztmarcos)

---

¡Disfruta explorando y personalizando tu colección de personajes LEGO 3D! 🎭✨
