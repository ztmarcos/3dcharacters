# 🧱 3D LEGO Character Collection

Una aplicación React 3D que presenta **10 personajes LEGO únicos** que puedes rotar, posicionar y escalar en tiempo real. Cada personaje tiene colores únicos, accesorios especiales y características distintivas.

## ✨ Características Principales

- 🎭 **10 Personajes Únicos**: Desde superhéroes hasta aliens, cada uno con su propio estilo
- 🎨 **Colores Personalizados**: Cada personaje tiene su propia paleta de colores
- 🎒 **Accesorios Especiales**: Capas, espadas, coronas, alas, y mucho más
- 🎮 **Controles Interactivos**: Ajusta posición, rotación y escala en tiempo real
- 🖱️ **Controles de Cámara**: Órbita, zoom y paneo con el mouse
- ✨ **Animaciones Suaves**: Cada personaje tiene su propia animación flotante
- 🎯 **Sistema de Selección**: Haz clic en cualquier personaje para seleccionarlo
- 📱 **Diseño Responsivo**: Funciona en escritorio y dispositivos móviles

## 🎭 Los 10 Personajes

1. **🧙‍♂️ Superhéroe Clásico** - El héroe original con colores vibrantes
2. **🥷 Ninja Oscuro** - Maestro de las sombras
3. **👑 Princesa Espacial** - Exploradora de las estrellas
4. **🤖 Robot Futurista** - Máquina del mañana
5. **🏴‍☠️ Pirata Aventurero** - Buscador de tesoros
6. **🔮 Mago Místico** - Guardián de la magia
7. **🏃‍♂️ Deportista Extremo** - Campeón de la adrenalina
8. **🧪 Científico Loco** - Genio inventor
9. **⚔️ Vikingo Feroz** - Guerrero del norte
10. **👽 Alien Amigable** - Visitante de otro mundo

## 🚀 Cómo Usar

### Selección de Personajes
- **Panel Izquierdo**: Lista de todos los personajes disponibles
- **Haz Clic**: Selecciona cualquier personaje para controlarlo
- **Información**: Ve descripción y accesorios de cada personaje

### Controles del Personaje
- **Posición**: Mueve el personaje por toda la pantalla (X, Y, Z)
- **Rotación**: Rota en todos los ejes con indicadores de grados
- **Escala**: Redimensiona de 0.1x a 3x
- **Restablecer**: Vuelve a la posición original del personaje

### Controles de Cámara
- **Rotar**: Clic izquierdo + arrastrar para rotar alrededor del personaje
- **Zoom**: Rueda del mouse para acercar/alejar
- **Mover**: Clic derecho + arrastrar para mover la vista

## 🛠️ Tecnologías Utilizadas

- **React 18** con hooks modernos
- **Three.js** para gráficos 3D
- **React Three Fiber** para integración con React
- **React Three Drei** para ayudantes útiles
- **Vite** para desarrollo rápido y construcción

## 📁 Estructura del Proyecto

```
src/
├── components/
│   ├── EnhancedLegoCharacter.jsx  # Personaje 3D mejorado
│   ├── ControlPanel.jsx           # Panel de controles
│   ├── CharacterSelector.jsx      # Selector de personajes
│   └── LegoCharacter.jsx          # Personaje original (legacy)
├── data/
│   └── characters.js              # Configuración de personajes
├── App.jsx                        # Componente principal
└── main.jsx                       # Punto de entrada de React
```

## 🎨 Personalización

### Modificar Personajes Existentes
Edita `src/data/characters.js` para:
- Cambiar colores de cada personaje
- Modificar accesorios
- Ajustar posiciones iniciales
- Agregar nuevas descripciones

### Crear Nuevos Personajes
1. Agrega un nuevo objeto al array `characters`
2. Define colores únicos para cada parte del cuerpo
3. Especifica accesorios especiales
4. Configura posición, rotación y escala inicial

### Modificar Accesorios
Edita `src/components/EnhancedLegoCharacter.jsx` para:
- Agregar nuevos tipos de accesorios
- Cambiar geometrías de accesorios
- Modificar materiales y efectos

## 🌟 Características Avanzadas

- **Sistema de Selección**: Cada personaje se puede seleccionar individualmente
- **Controles Sincronizados**: Los controles se actualizan automáticamente al cambiar de personaje
- **Animaciones Únicas**: Cada personaje tiene su propia animación flotante
- **Indicador Visual**: El personaje seleccionado se resalta con un anillo dorado
- **Interactividad**: Haz clic en cualquier personaje para seleccionarlo

## 🚀 Instalación y Uso

### Prerrequisitos
- Node.js (versión 16 o superior)
- npm o yarn

### Instalación
```bash
npm install
```

### Ejecutar la Aplicación
```bash
npm run dev
```

La aplicación se abrirá en tu navegador en `http://localhost:3000`

### Construir para Producción
```bash
npm run build
```

## 🌐 Compatibilidad del Navegador

Esta aplicación funciona mejor en navegadores modernos que soporten:
- WebGL
- Características JavaScript ES6+
- CSS Grid y Flexbox

## 📝 Licencia

Este proyecto es de código abierto y está disponible bajo la Licencia MIT.

## 🤝 Contribuir

¡Siéntete libre de enviar issues, solicitudes de características o pull requests para mejorar este proyecto!

## 🎯 Próximas Características

- [ ] Animaciones más complejas para cada personaje
- [ ] Sistema de partículas para efectos especiales
- [ ] Exportación de personajes en diferentes formatos
- [ ] Modo de edición de personajes en tiempo real
- [ ] Biblioteca de accesorios expandible
