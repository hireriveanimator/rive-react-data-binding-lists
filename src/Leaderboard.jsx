import { useMemo } from 'react';
import {
  useRive,
  useViewModel,
  useViewModelInstance,
} from '@rive-app/react-webgl2';
import { useRiveListSync } from './useRiveListSync';

// Writes one player's data into a "Player" view model instance.
// Defined outside the component so it never changes between renders.
function applyPlayer(instance, player) {
  instance.string('name').value = player.name;
  instance.number('score').value = player.score;
  instance.boolean('isYou').value = Boolean(player.isYou);
}

export default function Leaderboard({ players }) {
  const { rive, RiveComponent } = useRive({
    src: '/leaderboard.riv',
    artboard: 'Leaderboard',
    stateMachines: 'State Machine 1',
    autoplay: true,
  });

  // The parent view model that owns the "players" list.
  // useNew gives a blank instance, so sample items from the editor don't show.
  const boardVM = useViewModel(rive, { name: 'Leaderboard' });
  const board = useViewModelInstance(boardVM, { useNew: true, rive });

  // The view model for one row.
  const playerVM = useViewModel(rive, { name: 'Player' });

  // Highest score first. The Rive list follows this order.
  const sorted = useMemo(
    () => [...players].sort((a, b) => b.score - a.score),
    [players]
  );

  useRiveListSync({
    items: sorted,
    itemViewModel: playerVM,
    viewModelInstance: board,
    listPath: 'players',
    applyFields: applyPlayer,
  });

  return <RiveComponent style={{ width: 360, height: 480 }} />;
}
