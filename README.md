# 🌟 Juego de los Kirbys y la Bolita 🌟

Un juego web divertido e interactivo inspirado en el clásico "juego de los vasos y la bolita", pero con personajes de Kirby que corren por la pantalla después de absorber la bolita.

## 🎮 Descripción del Juego

El objetivo es simple: observa cuál Kirby absorbe la bolita roja, luego adivina correctamente cuál de ellos la tiene después de que todos corran y se mezclen por la pantalla.

## ✨ Características

- **Configuración personalizable**: Elige entre 3-8 Kirbys y ajusta la velocidad (lento, medio, rápido)
- **Animaciones fluidas**: Los Kirbys corren con animaciones de rebote y absorben la bolita con efectos especiales
- **Números flotantes**: Identificación clara de cada Kirby al final del juego
- **Diseño responsivo**: Compatible con dispositivos móviles y de escritorio
- **Interfaz atractiva**: Diseño colorido y amigable con gradientes y efectos visuales

## 🚀 Cómo Jugar

1. **Configuración**: Selecciona el número de Kirbys (3-8) y la velocidad del juego
2. **Inicio**: Presiona "Iniciar Juego" para comenzar
3. **Observación**: Mira atentamente cuál Kirby absorbe la bolita roja
4. **Mezcla**: Los Kirbys correrán aleatoriamente por la pantalla durante varios segundos
5. **Selección**: Cuando se detengan, aparecerán números sobre cada Kirby. Haz clic en el que crees que tiene la bolita
6. **Resultado**: Descubre si acertaste y juega de nuevo

## 🛠️ Tecnologías Utilizadas

- **HTML5**: Estructura del juego
- **CSS3**: Estilos, animaciones y diseño responsivo
- **JavaScript**: Lógica del juego, movimiento de personajes y interactividad

## 📁 Estructura de Archivos

```
Juego-Hestia/
├── index.html              # Página principal del juego
├── styles.css              # Estilos y animaciones
├── script.js               # Lógica del juego
├── kirby.gif               # Sprite de Kirby normal
├── 2fc1b8f82e14172e3bcae39ca8c8ab33.gif  # Sprite de Kirby absorbiendo
├── cd44334923c5a5d94e7cf4ab8f5f2f7f_w200.gif  # Sprite adicional de Kirby
└── README.md               # Este archivo
```

## 🎯 Características Técnicas

### Configuraciones del Juego
- **Número de Kirbys**: 3-8 personajes
- **Velocidades disponibles**:
  - Lento: 8 segundos de duración, velocidad 2
  - Medio: 6 segundos de duración, velocidad 3
  - Rápido: 4 segundos de duración, velocidad 5

### Estados del Juego
1. **Setup**: Configuración inicial
2. **Absorbing**: Animación de absorción de la bolita
3. **Running**: Los Kirbys corren y se mezclan
4. **Selecting**: El jugador selecciona su respuesta
5. **Finished**: Mostrar resultado y opción de jugar de nuevo

### Animaciones
- **Absorción**: Efecto especial cuando un Kirby absorbe la bolita
- **Corriendo**: Animación de rebote mientras los Kirbys se mueven
- **Números flotantes**: Animación suave de flotación para la identificación
- **Efectos hover**: Escalado y brillo al pasar el mouse sobre los Kirbys

## 🌐 Cómo Ejecutar

1. **Método simple**: Abre `index.html` directamente en tu navegador web

2. **Servidor local** (recomendado):
   ```bash
   # Usando Python
   python -m http.server 8080
   
   # Luego visita http://localhost:8080
   ```

## 📱 Compatibilidad

- ✅ Chrome, Firefox, Safari, Edge (versiones modernas)
- ✅ Dispositivos móviles (iOS, Android)
- ✅ Tablets y pantallas táctiles
- ✅ Diseño responsivo para diferentes tamaños de pantalla

## 🎨 Personalización

El juego está diseñado para ser fácilmente personalizable:

- **Colores**: Modifica las variables CSS para cambiar la paleta de colores
- **Sprites**: Reemplaza los archivos GIF con tus propios personajes
- **Velocidades**: Ajusta los valores en `speedSettings` en `script.js`
- **Tamaños**: Modifica las dimensiones en CSS para diferentes tamaños de personajes

## 🐛 Posibles Mejoras Futuras

- [ ] Efectos de sonido para absorción, carrera y resultados
- [ ] Niveles de dificultad progresivos
- [ ] Sistema de puntuación acumulativa
- [ ] Más tipos de personajes y animaciones
- [ ] Modo multijugador
- [ ] Estadísticas de juego (aciertos, fallos, etc.)

## 📄 Licencia

Este proyecto es de código abierto y está disponible para uso personal y educativo.

---

¡Disfruta jugando con los Kirbys y la bolita! 🎉
