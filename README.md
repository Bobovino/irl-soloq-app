# IRL SoloQ
### Documento de Diseño y Arquitectura · v0.2

> *El matchmaking para la vida real*

---

## 1. Visión del producto

IRL SoloQ es una app de matchmaking para actividades en la vida real inspirada en los sistemas de cola de los videojuegos multijugador.

El objetivo **no** es hacer amigos directamente.

El objetivo es:

> Ayudar a la gente a encontrar a alguien cercano con quien hacer una actividad, con la menor fricción social posible.

**Filosofía core:**
- La actividad primero
- Sin presión social
- Sin compromiso a largo plazo
- Sin mecánicas de red social
- Sin mecánicas de app de citas
- Acción antes que juicio

El peor resultado posible es que un usuario viaje y la otra persona no aparezca. El sistema está optimizado para evitar esto por encima de todo.

---

## 2. Niveles de intensidad

Tres niveles que reflejan el estado de ánimo del usuario, no su habilidad:

| Nivel | Significado |
|---|---|
| 🛋️ Chill | No quiere hacer ejercicio físico. Juegos de mesa, charlar haciendo algo, actividades tranquilas |
| 🏃 Casual Sport | Deporte para pasárselo bien, sin darlo todo. El resultado importa menos que la experiencia |
| 🔥 Competitive | Quiere dar el máximo. El reto y el nivel importan |

El nivel de intensidad es lo único que el usuario elige antes de entrar en cola en Discovery.

---

## 3. Modos de la app

El MVP tiene dos modos:

### 3.1 Discovery

El usuario no elige actividad específica. Solo elige su nivel de intensidad y entra en cola. El sistema le asigna una actividad y un grupo.

- El usuario es la principal fuente de liquidez del sistema
- Discovery rellena partidas existentes siempre que sea posible
- Si no hay partidas disponibles, el sistema crea una nueva

### 3.2 Crear partida

El usuario crea una actividad con todos los parámetros. El sistema prioriza rellenarla con usuarios de Discovery.

Campos:
- Actividad
- Hora
- Lugar / punto de encuentro
- Duración estimada
- Nivel de intensidad (Chill / Casual / Competitive)

---

## 4. Filosofía de matchmaking

**No fragmentar las colas.**

El sistema siempre intenta, en este orden:

1. Rellenar partidas existentes
2. Fusionar partidas similares cercanas
3. Crear una partida nueva

**Ejemplo:** Si alguien crea una partida de tenis y ya existe una similar cercana, el sistema sugiere unirse a la existente en lugar de crear otra. El objetivo es concentrar densidad de actividad.

### 4.1 Fallback de intensidad

Si no hay suficientes usuarios del mismo nivel:

```
Competitive  →  puede caer a Casual Sport
Casual Sport →  puede caer a Chill
```

El radio de búsqueda también se expande gradualmente si la cola tarda.

**Aviso obligatorio al usuario:** Cuando el sistema hace un fallback de intensidad, notifica al usuario antes de mostrarle la propuesta de partida:

> "No hemos encontrado partidas Competitive cerca. Esta partida es Casual Sport. ¿Quieres unirte?"

El usuario puede aceptar o rechazar sin penalización.

### 4.2 Lobby con amigos

Un grupo de amigos puede entrar en cola juntos y usar cualquiera de los dos modos:

- **Discovery grupal:** el grupo entra en cola, el sistema les asigna actividad y busca más jugadores para completar
- **Crear partida grupal:** el grupo crea la partida y el sistema rellena los huecos con Discovery

Reglas del lobby:
- El creador es el líder — solo él inicia la búsqueda
- ELO del grupo = ELO más alto del grupo
- Código corto para unirse (ej: XK-4829)
- El lobby expira tras 30 minutos de inactividad
- Si alguien abandona antes de aceptar la propuesta: penalización para él, no para el grupo

---

## 5. Flujo de una partida

### Paso 1 — Cola

El usuario entra en cola con su nivel de intensidad seleccionado.

### Paso 2 — Propuesta de partida

El sistema muestra:
- Actividad
- Punto de encuentro
- Duración estimada
- Indicador de fiabilidad de los otros participantes
- Nombre de pila

**Sin foto en este momento.** Sin apellidos, sin perfil social, sin valoraciones numéricas.

Si hay mismatch de intensidad por fallback: aviso explícito antes de mostrar la propuesta.

El usuario acepta o rechaza. Sin penalización por rechazar la propuesta.

### Paso 3 — Chat de coordinación

Chat temporal. Solo para logística:
- "Llego en 5 minutos"
- "¿Traes raqueta?"
- "Estoy en la entrada"

El chat desaparece al terminar la sesión. No hay historial. No hay conversaciones largas. No hay construcción de expectativas.

### Paso 4 — Fase de viaje

Ambos usuarios se desplazan hacia el punto de encuentro. Esta es la fase de compromiso.

La app muestra:
- Punto de encuentro
- Distancia restante
- **Foto de perfil** — se revela aquí por primera vez, para facilitar el reconocimiento y aumentar la seguridad

### Paso 5 — Llegada y reconocimiento

Para reducir la ansiedad del encuentro con un desconocido, el sistema asigna un ritual de reconocimiento:

- **Color de equipo**
- **Nombre de equipo**
- **Contraseña de dos palabras**

Ejemplo:

```
Equipo: Panda Azul

Usuario A: "¿Piña?"
Usuario B: "Pizza."
```

El objetivo no es el humor — es convertir el encuentro con un extraño en un ritual estructurado que elimina la incertidumbre de la aproximación.

### Paso 6 — Sesión iniciada

Tras el intercambio de contraseña, el contrato social se ha cumplido. Los usuarios son libres de continuar o marcharse sin penalización.

La app se queda en segundo plano.

---

## 6. Sistema de fiabilidad

La fiabilidad es **visible** pero **ganada con el tiempo**. No es un número — es un indicador cualitativo que aparece en el perfil cuando el usuario lo ha merecido.

**Cómo se gana:**
- Asistiendo a varias partidas consecutivas sin incidencias

**Cómo se pierde:**
- No-shows
- Cancelaciones tardías repetidas
- Ghosting antes del encuentro
- Reportes reiterados

**Indicadores visibles (ejemplos):**
- ✅ Fiable
- 🕐 Suele llegar a tiempo
- 🏅 Participante consistente

**Lo que nunca se mide:**
- Popularidad
- Carisma
- Número de amigos o partidas totales

Sin puntuaciones numéricas. Sin rankings. Sin comparaciones entre usuarios.

---

## 7. Sistema de penalizaciones

### 7.1 Penalizado

| Situación | Penalización |
|---|---|
| No-show | Máxima — duración prevista de la partida en restricción de cola |
| Ghosting antes del encuentro | Alta |
| Cancelación con menos de 30 min | Media |
| Cancelación con menos de 1h | Leve |
| Cancelación con más de 2h | Sin penalización |
| Clima adverso | Sin penalización siempre |
| Botón de imprevisto (máx. 2/mes) | Sin penalización |

Las penalizaciones escalan progresivamente:

```
1ª vez    → aviso
2ª vez    → 30 min sin poder buscar partida
3ª vez    → 3 horas
4ª vez    → 24 horas
Reset     → partidas completadas sin incidencias
```

### 7.2 Nunca penalizado

- Mala química con el otro usuario
- Sesión corta
- Marcharse educadamente tras el inicio
- Incompatibilidad de nivel
- Incomodidad o torpeza social

> El usuario nunca debe sentirse atrapado.

### 7.3 Verificación híbrida

- GPS automático al entrar en radio de 150m del lugar
- Confirmación mutua post-partida
- En caso de disputa: el historial del acusado pondera el resultado

---

## 8. Feedback post-sesión

Aparece cuando expira la duración estimada de la sesión. Ligero y rápido:

**¿Se realizó el encuentro?**
- Sí / No

**¿Volverías a hacer cola con esta persona?**
- Sí / Neutral / No

**Intensidad de la actividad**
- Demasiado tranquilo / Equilibrado / Demasiado intenso

**Equilibrio de nivel**
- Demasiado fácil / Equilibrado / Demasiado difícil

**Reportar problema (opcional)**
- No-show
- Acoso
- Comportamiento inapropiado
- Otro

Todo silencioso — el otro usuario nunca ve la valoración directamente. El sistema la usa para ajustar futuros emparejamientos.

---

## 9. Filosofía de diseño social

La app debe normalizar:
- Interacciones cortas
- Conexiones temporales
- Bajo nivel de riesgo social
- La incomodidad social como algo aceptable y normal

No todos los encuentros necesitan convertirse en amistad.

**Éxito significa:** dos personas se presentaron e hicieron algo juntas.

---

## 10. Perfil de usuario

**Visible antes de aceptar la propuesta:**
- Nombre de pila
- Actividad
- Indicador de fiabilidad (si lo ha ganado)
- Distancia aproximada
- Duración estimada

**Visible en fase de viaje:**
- Foto de perfil

**Nunca visible públicamente:**
- Valoraciones numéricas
- Número de partidas
- Seguidores o conexiones
- MMR o nivel de habilidad

---

## 11. Catálogo de actividades

### Grupo A — Overpass API lo resuelve (MVP)

| Actividad | Tag OSM | Cobertura España |
|---|---|---|
| Basket 3vs3 | sport=basketball | ⭐⭐⭐⭐⭐ |
| Fútbol | sport=soccer | ⭐⭐⭐⭐⭐ |
| Tenis | sport=tennis | ⭐⭐⭐⭐⭐ |
| Calistenia / barras | leisure=fitness_station | ⭐⭐⭐⭐⭐ |
| Pádel | sport=padel | ⭐⭐⭐⭐ |
| Voleibol | sport=volleyball | ⭐⭐⭐⭐ |
| Ping pong outdoor | sport=table_tennis | ⭐⭐⭐ |
| Frontón / pelota vasca | sport=pelota | ⭐⭐⭐⭐ |
| Skate | leisure=skatepark | ⭐⭐⭐⭐ |
| Atletismo / pista | sport=athletics | ⭐⭐⭐ |
| Balonmano | sport=handball | ⭐⭐⭐ |
| Rugby | sport=rugby | ⭐⭐⭐ |
| Petanca | sport=boules | ⭐⭐⭐ |
| Disc golf | leisure=disc_golf_course | ⭐⭐ |

### Grupo B — Solo necesita parque o playa cercana

Running, trail, calistenia libre, parkour, freerunning, tricking, breakdance, capoeira, yoga outdoor, acro yoga, tai chi, ultimate frisbee, dodgeball, flag football, slacklining, footvolley, beach tennis, voley playa, fútbol playa, spikeball, kubb, molkky, cornhole.

### Grupo C — Requiere equipamiento específico del usuario

Surf, bodyboard, paddel surf, kayak, BMX, patinaje en línea, boxeo, esgrima informal, tiro con arco informal.

### Actividades Chill (sin deporte físico)

Ajedrez, mus, dominó, parchís, cartas, juegos de rol de mesa, Magic, backgammon, intercambio de idiomas, improvisación teatral, debates, geocaching.

### Filtrado climático

| Condición | Efecto |
|---|---|
| Temperatura < 10°C | Descarta playa y agua |
| Lluvia > 50% | Descarta todo outdoor sin cubierta |
| Viento > 40 km/h | Descarta frisbee, disc golf, badminton |
| Calor > 35°C | Aviso, no bloquea |
| Clima extremo | Solo partidas personalizadas indoor |

---

## 12. Sistema de lugares

### Fuente de datos

Overpass API (OpenStreetMap). Gratuita, sin límites agresivos, excelente cobertura en ciudades españolas.

### Algoritmo de selección (MVP)

- Se calcula el centroide geográfico del grupo
- Query Overpass en radio de 1.5km desde ese punto
- Se devuelven 2-3 opciones para que el grupo vote en 10 segundos

### Base de datos propia

Se construye orgánicamente:
- Valoraciones de lugar en el feedback post-sesión
- Usuarios pueden añadir lugares custom en partidas personalizadas
- Lugares con valoraciones negativas consistentes bajan en el ranking

---

## 13. Stack técnico

| Capa | Tecnología | Motivo |
|---|---|---|
| Backend | Spring Boot (Java) | Portfolio para empleadores |
| Base de datos | PostgreSQL + PostGIS | Queries geoespaciales nativas |
| Cache / Cola | Redis | Matchmaking en memoria, velocidad |
| App móvil | React Native + Expo | Cercano a Next.js, una sola codebase |
| Web | Next.js | Landing + perfiles públicos |
| Infraestructura | Hetzner VPS ~6-8€/mes | Mejor relación calidad/precio |
| Lugares | Overpass API (OSM) | Gratuita, excelente cobertura España |
| Clima | OpenWeatherMap API | Gratuita hasta cierto volumen |
| Auth | Google OAuth2 | Mínima fricción de registro |
| Tiempo real | WebSockets | Propuestas y check-in en tiempo real |

### Arquitectura backend

```
irl-soloq-backend/
├── config/          — Redis, WebSocket, Security, PostGIS
├── domain/          — Entidades JPA (Usuario, Partida, Deporte, Lugar)
├── repository/      — Acceso a PostgreSQL via Spring Data
├── service/
│   ├── matchmaking/ — Worker, GrupoFormador, PropuestaService, FallbackService
│   ├── partida/     — PartidaService, CheckinService, PostPartidaService
│   ├── usuario/     — UsuarioService, PenalizacionService, FiabilidadService
│   ├── lugar/       — LugarService, OverpassService
│   └── clima/       — ClimaService
├── controller/      — Endpoints REST
├── websocket/       — Eventos en tiempo real
└── dto/             — Objetos request/response
```

### Endpoints principales

```
# Auth
POST /api/auth/registro
POST /api/auth/login
POST /api/auth/refresh-token

# Matchmaking
POST /api/matchmaking/cola/entrar
POST /api/matchmaking/cola/salir
POST /api/matchmaking/propuesta/{id}/aceptar
POST /api/matchmaking/propuesta/{id}/rechazar
GET  /api/matchmaking/estado

# Partidas
GET  /api/partidas
POST /api/partidas
POST /api/partidas/{id}/unirse
POST /api/partidas/{id}/checkin
POST /api/partidas/{id}/feedback

# Lugares
GET  /api/lugares?lat=&lon=&radio=&actividad=
POST /api/lugares
POST /api/lugares/{id}/valorar
```

### WebSocket — eventos

```
# Servidor → Cliente
PROPUESTA_PARTIDA        — match encontrado
PROPUESTA_FALLBACK       — match con intensidad diferente, requiere confirmación
PROPUESTA_CANCELADA      — alguien rechazó
PARTIDA_COMPLETA         — todos aceptaron
JUGADOR_EN_CAMINO        — foto revelada, fase de viaje iniciada
JUGADOR_LLEGO            — alguien hizo check-in
PARTIDA_INICIADA         — todos han llegado
RECORDATORIO_INICIO      — 10 min antes
PENALIZACION_APLICADA    — alguien no se presentó
```

### Sistema de matchmaking con Redis

```
# Estructura de colas
cola:discovery:chill:madrid
cola:discovery:casual:madrid
cola:discovery:competitive:madrid

# Cada usuario en cola
{
  "userId": "uuid",
  "lat": 40.4168,
  "lon": -3.7038,
  "intensidad": "casual",
  "equipamiento": ["balon_futbol"],
  "genero": "M",
  "colaGenero": false,
  "mmr": 1200,
  "timestamp": 1716900000
}
```

El worker corre cada 2 segundos. Prioriza rellenar partidas existentes antes de crear nuevas. Si no hay match en la misma intensidad, aplica fallback con aviso. El radio de búsqueda se expande gradualmente.

### Tablas principales

| Tabla | Propósito |
|---|---|
| usuarios | Datos, preferencias, fiabilidad, penalizaciones |
| equipamiento_usuario | Equipamiento disponible por usuario |
| actividades | Catálogo con tags OSM y condiciones climáticas |
| fiabilidad_usuario | Historial de asistencia y cálculo de indicador |
| lugares | Coordenadas PostGIS, OSM ID, valoraciones |
| partidas | Partidas automáticas y personalizadas |
| partida_jugadores | Check-in, resultado, penalizaciones |
| feedback_sesion | Feedback post-partida silencioso |
| reportes | Conductas graves |

---

## 14. Identidad visual

**Nombre:** IRL SoloQ

**Significado:** Versión en la vida real del solo queue de los videojuegos multijugador.

**Público objetivo:** Gamers, adultos jóvenes, personas que buscan actividades sin presión social.

**Dirección de logo:**
- Q minimalista como concepto central
- Líneas de cola formando una Q
- Dos caminos convergiendo en una Q
- Q pixel-art

**Evitar:**
- Balones deportivos
- Logos de apretón de manos
- Iconos de redes sociales genéricas
- Estética de app de citas

El logo debe comunicar: cola, encuentro, movimiento, conexión. No competición.

---

## 15. Roadmap

### Fase 0 — Fundación (1-2 meses)
- Setup VPS Hetzner + PostgreSQL + PostGIS + Redis
- Nginx + SSL con Let's Encrypt
- Spring Boot base + autenticación Google OAuth2
- CRUD usuario y perfil
- Overpass + OpenWeatherMap integrados
- Expo setup + navegación + login con Google en móvil

### Fase 1 — MVP (2-3 meses)
- Discovery con tres niveles de intensidad
- Partida personalizada completa
- Feed de partidas cercanas
- WebSockets
- Fallback de intensidad con aviso
- Sistema de reconocimiento (colores, nombres, contraseñas)
- Foto revelada en fase de viaje
- Check-in por GPS
- Feedback post-sesión
- Penalizaciones básicas
- Lobby con amigos (Discovery y partida personalizada)

> **Hito:** Dos personas que no se conocen se presentan y hacen algo juntas gracias a la app.

### Fase 2 — Alpha privada (1-2 meses)
- Cola por género
- Sistema de fiabilidad visible
- Sistema de reportes
- Valoración de lugares
- Notificaciones push básicas
- Bugfixes de uso real
- Ciudad: Albacete

### Fase 3 — Beta pública (2-3 meses)
- Notificaciones inteligentes opt-in
- Estadísticas personales básicas
- Segunda ciudad
- Ajuste de algoritmo con datos reales

### Fase 4 — Lanzamiento público
- Logros y gamificación
- Múltiples ciudades
- App Store + Google Play oficiales
- Landing web con Next.js

---

## 16. Estrategia de lanzamiento

### Lanzamiento hiperlocal

Ciudad elegida: **Albacete**. Si funciona en una ciudad mediana, funciona en cualquier sitio.

### Primeros 100 usuarios

**Semanas 1-2 (objetivo: 20 personas)**
- Entorno cercano y conocidos de conocidos
- Grupos de deporte locales en Facebook y Meetup
- Campus universitario

**Semanas 3-4 (objetivo: 50 personas)**
- Reddit r/spain y r/es
- Forocoches
- Build in public en Twitter/X o TikTok

**Mes 2 (objetivo: 100 personas activas)**
- Nota en medio pequeño de tecnología española
- Influencers de fitness micro (5-10k seguidores)

### Métricas clave

| Fase | Métrica | Por qué importa |
|---|---|---|
| Alpha | % encuentros completados vs iniciados | Valida que la gente se presenta |
| Alpha | Retención semana siguiente | Valida que la experiencia engancha |
| Alpha | Tiempo medio en cola hasta match | Valida el matchmaking |
| Beta | Retención D7 | Hábito de uso |
| Beta | Retención D30 | Producto con valor real |
| Beta | NPS | ¿Lo recomendarían? |
| Lanzamiento | Sesiones por usuario por mes | Engagement real |

### Monetización (post-MVP)

**Freemium (~3€/mes):**
- Gratis: Discovery + partidas personalizadas
- Premium: prioridad en cola, estadísticas avanzadas, filtros extra

**Partnerships a largo plazo:**
- Tiendas de deporte (Decathlon, Nike, Adidas)
- Suplementos y nutrición deportiva
- Seguros deportivos

---

## 17. Features fuera del MVP

- **Cola Especializada** — el usuario elige actividad específica con MMR por deporte
- **Partidas recurrentes** — mismos jugadores, mismo lugar, misma hora semanal
- **Logros y estadísticas** — rachas, récords, historial completo
- **Notificaciones inteligentes** — hay gente en cola cerca de ti ahora mismo
- **Proximidad por tiempo real** — Google Maps API para tiempo de llegada real
- **Chat fuera de la partida** — de momento la gente se pasa a WhatsApp
- **Descripción de reconocimiento** — "llevo sudadera azul, mochila roja"
- **Foto opcional en propuesta** — decisión pendiente para post-MVP

---

*IRL SoloQ — Documento vivo, versión 0.2*
