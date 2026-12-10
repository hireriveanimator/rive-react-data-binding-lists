import {
  useRive,
  useViewModel,
  useViewModelInstance,
  useViewModelInstanceList,
} from '@rive-app/react-webgl2';

// The simplest case: add and remove rows with useViewModelInstanceList.
export default function GuestList() {
  const { rive, RiveComponent } = useRive({
    src: '/leaderboard.riv',
    artboard: 'Leaderboard',
    stateMachines: 'State Machine 1',
    autoplay: true,
  });

  const boardVM = useViewModel(rive, { name: 'Leaderboard' });
  const board = useViewModelInstance(boardVM, { useNew: true, rive });

  const { length, addInstance, removeInstanceAt } =
    useViewModelInstanceList('players', board);

  function addGuest() {
    const guest = rive?.viewModelByName?.('Player')?.instance();
    if (!guest) return;
    guest.string('name').value = `Guest ${length + 1}`;
    guest.number('score').value = 0;
    addInstance(guest);
  }

  return (
    <div>
      <RiveComponent style={{ width: 360, height: 480 }} />
      <button onClick={addGuest}>Add guest</button>
      <button onClick={() => removeInstanceAt(0)} disabled={length === 0}>
        Remove first
      </button>
      <p>{length} rows</p>
    </div>
  );
}
