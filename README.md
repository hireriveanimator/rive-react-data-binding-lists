# Rive Data Binding Lists in React

Render dynamic items in a Rive file from your React state: leaderboard rows, notifications, cart items or avatars. This repo shows the simple `useViewModelInstanceList` hook, plus a small `useRiveListSync` hook that keeps a Rive list in sync with an array (add, remove, update and reorder) without rebuilding every row.

This repo goes with my article: [Rive Data Binding Lists in React: Render Dynamic Items from Your App's Data](https://hireriveanimator.com/rive-data-binding-lists-react/)

## Files

- [`src/useRiveListSync.js`](src/useRiveListSync.js): keeps a Rive list property in sync with an array of `{ id, ...fields }`, one View Model instance per ID
- [`src/Leaderboard.jsx`](src/Leaderboard.jsx): a leaderboard that sorts players by score and passes them to the sync hook
- [`src/GuestList.jsx`](src/GuestList.jsx): the simplest case, add and remove rows with `useViewModelInstanceList`
- [`src/App.jsx`](src/App.jsx): demo data whose scores change every 2 seconds
- [`public/`](public/): put your `leaderboard.riv` here (not included)

## Build the .riv in the Rive Editor

1. Create an item View Model `Player` with `name` (String), `score` (Number) and `isYou` (Boolean), and bind it to an artboard that draws one row.
2. Create a main View Model `Leaderboard` with a List property `players`, bound to the `Leaderboard` artboard.
3. Add an Artboard List inside a layout on the `Leaderboard` artboard and pick `players` in its inspector.
4. Add a state machine called `State Machine 1` and export the file as `public/leaderboard.riv`.

## Quick start

```bash
npm install
npm run dev
```

Uses `@rive-app/react-webgl2` 4.43.0, React 18 and Vite.

## Gotchas

- Create a **new instance for every item**. Items bound to the same instance share the same index value.
- Key items by a stable ID, not array position, so a reorder moves rows instead of recreating them.
- Data changes reach the graphic when the state machine advances. A paused file won't update.
- Item layout (direction, gap, padding) is set on the Artboard List's **parent** layout.
- `useNew: true` starts from a blank instance, so sample rows added in the editor don't appear in your app.
- For N identical items (stars, dots), a Number property with the Number to List converter is simpler than a List property.

## Need a Rive animator?

I'm Maxim, a Rive animator and motion designer with 10+ years of experience and 100+ projects. I create interactive mascots, animated logos and icons, and UI animations, with a clean developer handoff: clear View Models, named lists and properties, and files ready for your runtime.

**See my work and get in touch at [hireriveanimator.com](https://hireriveanimator.com/).**

## License

MIT
