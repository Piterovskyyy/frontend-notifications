# Notifications Dropdown

A working notifications dropdown built with **React + TypeScript + Vite**, **Redux Toolkit** for state, **react-i18next** for translations, and **CSS Modules** for styling. Icons come from **lucide-react**.

The bell in the top bar opens an animated dropdown that loads notifications from a mock paginated API, filters them by tab, marks them read (individually or all at once), and keeps a server-authoritative unread count in sync.

## Screenshots

Top bar — bell with unread badge, theme & sound toggles, language switcher:

![Top bar](docs/screenshots/topbar.png)

All notifications (light) with a live arrival toast:

![All notifications, light theme](docs/screenshots/light-all-toast.png)

Unread tab (light) — the extra types show through: task (violet), approved (green), mention (@):

![Unread tab, light theme](docs/screenshots/light-unread.png)

Dark theme — Unread tab:

![Unread tab, dark theme](docs/screenshots/dark-unread.png)

Language switcher (English / Deutsch / Polski):

![Language switcher, dark theme](docs/screenshots/dark-language.png)

"Undo" snackbar after Mark all as read (dark):

![Mark all as read with Undo, dark theme](docs/screenshots/dark-mark-all-undo.png)

## Run it

Requires Node 20+ (developed on Node 24).

```bash
npm install
npm run dev        # http://localhost:5173
```

Other scripts:

```bash
npm run build      # type-check + production build
npm run preview    # serve the production build
npm run typecheck  # tsc --noEmit
```

## What it does

- **Open / close** — click the bell to toggle. Closes on outside-click, on `Escape`, and on a second bell click. Animated mount/unmount (respects `prefers-reduced-motion`).
- **Tabs** — *All* / *Unread*. Each tab loads and paginates independently from the mock API.
- **Read state** — click a row to mark it read; "Mark all as read" marks everything. The unread badge (on the bell and beside the title) reflects a **server-authoritative total** fetched from a dedicated count endpoint (so it counts everything, not just the fetched pages) and is kept in sync with optimistic updates on every read mutation.
- **Infinite scroll** — an `IntersectionObserver` sentinel fetches the next page when it scrolls into view, and keeps fetching while it stays visible (gated on "more to load AND idle", so it never double-fires).
- **States** — loading skeletons (initial + load-more), per-tab empty states, and an error+retry state.
- **i18n** — English, German and Polish, switched via a select in the top bar (persisted). Rich messages use `<Trans>` with `<b>` → `<strong>`, so bold spans stay correct across word order. Relative times ("54 minutes ago", "yesterday") use `Intl.RelativeTimeFormat`.
- **Theme** — light (matches the mockup) / dark toggle next to the bell, applied via `data-theme` CSS-variable overrides and persisted to `localStorage`.
- **Tooltips** — the icon-only controls (bell, theme/sound toggles, settings) show tooltips on hover and keyboard focus.
- **Live notifications (simulated)** — a feed pushes a new notification every ~12s (mimicking a WebSocket): a toast pops, the bell badge pulses, and—if the panel is open—the item slides in at the top.
- **OS notifications + sound** — on arrival the app plays a short synthesized "ping" (no audio asset) and, when the tab isn't focused and permission is granted, shows a native browser notification. Permission is requested from the settings gear; sound has a mute toggle in the top bar (persisted).
- **Undo** — "Mark all as read" shows an Undo snackbar (it already snapshots state for rollback, so undo is free).
- **Micro-animations** — staggered row entrance, badge pop, toast slide-in, panel open/close — all gated behind `prefers-reduced-motion`.
- **Accessibility** — the trigger exposes `aria-haspopup` / `aria-expanded`; the panel is a labelled `dialog` that takes focus on open and returns it on close; tabs use `role="tab"`; icon-only buttons have accessible names.

## Architecture

The whole feature lives in `src/features/notifications`, split into layers with dependencies pointing inward (presentation → store → domain; the domain knows nothing about React/Redux).

```
src/
├─ app/                         Redux store, typed hooks, App shell, TopBar, Theme/Sound/Language switchers
├─ i18n/                        i18next init, relative-time formatter, locales (en, de, pl)
├─ shared/
│  ├─ hooks/                    useOutsideClick, useEscapeKey, useInfiniteScroll, useAnimatedDisclosure
│  ├─ time/                     RelativeTimeProvider (single 60s tick, shared via context)
│  └─ ui/                       Reusable Button, IconButton, Badge, Tooltip, Toast
└─ features/notifications/
   ├─ domain/                   Framework-free core
   │  ├─ models/{enums,interfaces,types}/   one type per file
   │  ├─ strategies/            per-type vertical slices + factory + registry
   │  │  ├─ JoinedTeam/  RequestedReview/  CancelledReview/
   │  │  ├─ MentionedInComment/  ReviewApproved/  TaskAssigned/   (each: I…Interfaces + …Strategy)
   │  │  ├─ NotificationInterfacesMap.ts   { [NotificationType]: I…Interfaces }
   │  │  ├─ IRawNotification.ts            envelope + payload via the map
   │  │  ├─ RawNotification.ts             discriminated union derived from the map
   │  │  └─ NotificationTypeStrategyFactory.ts
   │  ├─ filters/               per-tab filter strategies + NotificationFilterTypeStrategyFactory
   │  └─ mapNotificationToItem.ts          raw → item view model
   ├─ api/                      INotificationApi port, MockNotificationApi, seed, live-feed generator
   ├─ store/                    slice (per-filter state + server unread count), thunks, selectors
   ├─ hooks/                    useNotifications (orchestrates the panel ↔ store)
   ├─ system/                   OS-notification + sound delivery (NotificationDeliveryProvider, playNotificationSound)
   └─ components/               Bell, Panel, Header, Tabs, List, Item, Skeleton, EmptyState, TypeIcon, Toast content, LiveFeed
```

### Design patterns

- **Strategy (per type).** Everything that varies by notification type — icon, accent color, message key, interpolation values, and the click action — lives in a `INotificationStrategy<T>`. Strategies return *pure data* (`i18nKey` + values); the row does the bolding with `<Trans>`, so the domain has no JSX.
- **Factory + type-level map.** `NotificationInterfacesMap` maps each `NotificationType` enum member to its interface; `IRawNotification<T>` pulls the matching `payload` from it (`payload: NotificationInterfacesMap[T]['payload']`), and `RawNotification` is the discriminated union derived from the map. `NotificationTypeStrategyFactory.getStrategy(type)` resolves a strategy via a typed registry where every enum key **must** point to a strategy of the same `T` — a mismatch or a missing type fails to compile.
- **Strategy (per filter).** Tabs are also strategies: `NotificationFilterTypeStrategyFactory.getAll()` drives which tabs render, and each strategy owns its label, empty-state message, and `matches()` predicate.

### State (Redux Toolkit)

State is normalized: a single `entities` dictionary is the source of truth for per-row read state, and each tab keeps its own `{ ids, cursor, hasMore, status, loaded }`. The unread badge shows a **server-authoritative `unreadCount`** — fetched from a dedicated endpoint so it counts everything (not just loaded pages) — kept in sync with optimistic updates on every read mutation, so it never undercounts or drifts. Marking read (single or all) is optimistic with rollback on API failure; "Mark all as read" returns a snapshot the UI uses for Undo. The API is injected as the thunk `extraArgument`, so the store depends on the `INotificationApi` port, not the mock.

### Adding a new notification type

1. Add the member to `NotificationType`.
2. Create `strategies/<Type>/I<Type>NotificationInterfaces.ts` (its `payload`) and `<Type>Strategy.ts`.
3. Add one line to `NotificationInterfacesMap` and one to the factory's registry.
4. Add the `item.<type>` message key to the locale files, and map its `iconName` in `TypeIcon` (otherwise it falls back to a bell).

The compiler enforces steps 1–3 — a missing or mismatched strategy/interface won't build.

## Notes / trade-offs

- The mock API (`MockNotificationApi`) simulates latency and server-side filtering/pagination, and reflects read mutations so a re-fetch returns updated state. Swap it for a real client by passing a different `INotificationApi` to `createStore`.
- Items read while on the **Unread** tab stay visible (buffered) until you switch tabs, then drop out — so the list doesn't jump under the cursor.
- The relative-time "now" ticks once every 60s while the panel is open (one timer, shared via context), not one timer per row.
