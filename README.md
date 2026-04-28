# Vue SPA

## Descripción general

Aplicación web de una sola página (SPA) construida con Vue 3 y TypeScript, diseñada como proyecto de aprendizaje para explorar Vue Router y el sistema de componentes de Vue. La app simula una plataforma con secciones de landing (Home, Features, Pricing, Contact), un módulo de autenticación (Login / Register) y una sección protegida que consume la PokéAPI para mostrar pokémons por ID.

---

## Tecnologías

| Tecnología | Versión |
|---|---|
| HTML5 | — |
| CSS | — |
| TypeScript | ~5.9 |
| Vue 3 | ^3.5 |
| Vue Router | ^4.6 |
| Tailwind CSS | ^4.2 |
| Vite | ^8.0 |

---

## Requisitos previos

- [Node.js](https://nodejs.org/) v18 o superior
- npm v9 o superior

---

## Guía de inicio rápido

```bash
# 1. Clonar el repositorio
git clone <url-del-repositorio>
cd vue-spa

# 2. Instalar dependencias
npm install

# 3. Iniciar el servidor de desarrollo
npm run dev
```

La aplicación estará disponible en `http://localhost:5173`.

---

## Conceptos aprendidos

### Vue Router

Vue Router es la librería oficial de enrutamiento para Vue 3. Permite construir SPAs donde la navegación entre páginas ocurre sin recargar el navegador.

En este proyecto se practicaron los siguientes conceptos:

#### Configuración del router

El router se creó con `createRouter` y `createWebHistory`, lo que habilita URLs limpias sin `#`. Se registró en la aplicación desde `main.ts` usando `app.use(router)`.

```ts
// src/router/index.ts
const router = createRouter({
    history: createWebHistory(import.meta.env.BASE_URL),
    routes: [...]
});
```

#### Rutas anidadas (children)

Se usaron rutas hijas para estructurar la app en módulos. El módulo `landing` agrupa las páginas Home, Features, Pricing y Contact bajo un layout compartido (`LandingLayout.vue`). Lo mismo ocurre con el módulo `auth`, que agrupa Login y Register.

```
/              → LandingLayout (layout padre)
├── /          → HomePage
├── /features  → FeaturesPage
├── /pricing   → PricingPage
├── /contact   → ContactPage
└── /pokemon/:id → PokemonPage (ruta protegida)

/auth          → AuthLayout (layout padre)
├── login      → LoginPage
└── register   → RegisterPage
```

#### Rutas dinámicas y props

La ruta `/pokemon/:id` recibe un parámetro dinámico en la URL. Se usó la opción `props` del router para convertir y validar ese parámetro antes de pasarlo al componente:

```ts
props: (route) => {
    const id = +route.params.id;
    return isNaN(id) ? { id: 1 } : { id };
}
```

#### Navigation Guards (guardias de navegación)

Se implementó el guard `isAuthenticatedGuard` para proteger la ruta `/pokemon/:id`. Antes de entrar a esa ruta, el guard verifica si existe un `userId` en `localStorage`. Si no existe, redirige al usuario a la página de Login y guarda la ruta intentada en `lastPath` para redirigirlo de vuelta al autenticarse.

```ts
// src/module/auth/guards/is-authenticated.guard.ts
const isAuthenticatedGuard = (to, from, next) => {
    const userId = localStorage.getItem('userId');
    localStorage.setItem('lastPath', to.path);

    if (!userId) return next({ name: 'login' });
    return next();
};
```

#### RouterLink y RouterView

- `<RouterLink>` se usó en `LandingLayout.vue` para la navegación entre páginas sin recarga.
- `<RouterView>` se usó en `App.vue` como punto de entrada global y dentro de los layouts para renderizar las vistas hijas.
- Se usó `<keep-alive>` junto con `<RouterView>` para mantener el estado de los componentes al navegar.

#### Redirección

La ruta `/auth` redirige automáticamente a `/auth/login` usando la propiedad `redirect`:

```ts
{ path: '/auth', redirect: { name: 'login' } }
```

#### Ruta 404

Se configuró una ruta comodín para capturar cualquier URL no definida y mostrar la página `NotFound404`:

```ts
{ path: '/:pathMatch(.*)*', name: 'NotFound', component: NotFoun404 }
```

---

### Componentes en Vue

Los componentes son la unidad fundamental de construcción en Vue. Encapsulan su propio template, lógica y estilos, y se pueden reutilizar en toda la aplicación.

En este proyecto se practicaron los siguientes conceptos:

#### Composition API con `<script setup>`

La mayoría de los componentes usan la sintaxis `<script setup lang="ts">`, que es la forma moderna y concisa de escribir componentes en Vue 3. Permite declarar props, refs y lógica directamente sin necesidad de retornar explícitamente los valores.

#### Props tipadas con TypeScript

En `PokemonPage.vue` se definieron las props usando una interfaz de TypeScript directamente en `defineProps`, lo que garantiza tipado estático:

```ts
interface Props {
    id: number
}
const props = defineProps<Props>();
```

#### Options API y `defineComponent`

En `HomePage.ts` se usó `defineComponent` con la Options API para explorar el ciclo de vida completo del componente. Se registraron todos los hooks disponibles:

| Hook | Momento |
|---|---|
| `onBeforeMount` | Antes de montar el componente |
| `onMounted` | Componente montado en el DOM |
| `onBeforeUpdate` | Antes de actualizar el DOM |
| `onUpdated` | DOM actualizado |
| `onBeforeUnmount` | Antes de destruir el componente |
| `onUnmounted` | Componente destruido |
| `onActivated` | Componente activado por `<keep-alive>` |
| `onDeactivated` | Componente desactivado por `<keep-alive>` |
| `onErrorCaptured` | Error capturado en un componente hijo |
| `onRenderTracked` | Dependencia reactiva rastreada |
| `onRenderTriggered` | Re-render disparado por cambio reactivo |

#### `<keep-alive>` y ciclo de vida de caché

En `LandingLayout.vue` se envolvió el `<RouterView>` con `<keep-alive>`, lo que hace que los componentes no se destruyan al navegar, sino que se desactiven y reactiven. Esto activa los hooks `onActivated` y `onDeactivated`, visibles en `HomePage.ts`.

#### Layouts como componentes contenedores

Se usaron componentes de layout (`LandingLayout.vue`, `AuthLayout.vue`) como "envoltorios" que definen la estructura visual compartida (header, main, footer) y delegan el contenido dinámico al `<RouterView>` hijo.

#### Reactividad con `ref`

En `HomePage.ts` se usó `ref` para crear una variable reactiva `counter`, demostrando cómo Vue rastrea y actualiza el DOM automáticamente cuando el estado cambia.

#### `useRouter` y `useRoute`

En `LoginPage.vue` se usó el composable `useRouter` para navegar programáticamente después del login:

```ts
const router = useRouter();
router.replace(lastPath); // Redirige a la última ruta visitada
```
