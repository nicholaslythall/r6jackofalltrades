import { useEffect, useState, type ChangeEvent } from 'react';
import { createRoot } from 'react-dom/client';
import { teams, type Operator, type Team } from './roster';
import { compareWins, readWins, saveWin, storagePrefix, type Wins } from './wins';
import './app.css';

const pathfinders = teams.flatMap(team => team.ops);

const shortDate = new Intl.DateTimeFormat('en-AU', {
  day: 'numeric', month: 'short', year: 'numeric',
});
const fullDate = new Intl.DateTimeFormat('en-AU', {
  dateStyle: 'long', timeStyle: 'short',
});

type Toggle = (id: string, checked: boolean) => void;

function OperatorRow({ operator, win, toggle }: {
  operator: Operator; win: number | undefined; toggle: Toggle;
}) {
  const labelId = 'name-' + operator.id;
  const dateId = 'date-' + operator.id;
  return (
    <li className={'operator' + (win ? ' won' : '')}>
      <label className="operator-label">
        <img className="operator-icon" width="40" height="40" src={operator.icon} alt="" />
        <span className="operator-meta">
          <strong id={labelId}>{operator.name}</strong>
          <span>{operator.unit}</span>
        </span>
        {win && (
          <time id={dateId} dateTime={new Date(win).toISOString()} title={fullDate.format(win)}>
            {shortDate.format(win)}
          </time>
        )}
        <input type="checkbox" checked={Boolean(win)}
          aria-labelledby={labelId} aria-describedby={win ? dateId : undefined}
          onChange={(event: ChangeEvent<HTMLInputElement>) => toggle(operator.id, event.currentTarget.checked)} />
      </label>
    </li>
  );
}

function TeamPanel({ team, wins, toggle }: { team: Team; wins: Wins; toggle: Toggle }) {
  const count = team.ops.filter(operator => wins[operator.id]).length;
  const ordered = [...team.ops].sort((left, right) => compareWins(left, right, wins));
  return (
    <section className={'team ' + team.id} aria-labelledby={team.id}>
      <header className="team-header">
        <h2 id={team.id}>{team.title}</h2>
        <span className="team-count" aria-label={count + ' of ' + team.ops.length + ' won'}>
          <strong>{count}</strong> / {team.ops.length}
        </span>
      </header>
      <ul className="operators" aria-label={team.title + ' Pathfinders'}>
        {ordered.map(operator => <OperatorRow key={operator.id} operator={operator} win={wins[operator.id]} toggle={toggle} />)}
      </ul>
      <div className="optional">
        <h3>Optional recruit</h3>
        <ul className="operators" aria-label={team.title + ' optional recruit'}>
          <OperatorRow operator={team.recruit} win={wins[team.recruit.id]} toggle={toggle} />
        </ul>
      </div>
    </section>
  );
}

function App() {
  const [storage, setStorage] = useState(readWins);
  const { wins, available } = storage;
  const count = pathfinders.filter(operator => wins[operator.id]).length;
  const complete = count === pathfinders.length;

  useEffect(() => {
    function sync(event: StorageEvent) {
      if (event.key === null || event.key.startsWith(storagePrefix)) setStorage(readWins());
    }
    window.addEventListener('storage', sync);
    return () => window.removeEventListener('storage', sync);
  }, []);

  function toggle(id: string, checked: boolean) {
    const timestamp = Date.now();
    let saved = true;
    try {
      saveWin(id, checked ? timestamp : undefined);
    } catch {
      saved = false;
    }
    setStorage(previous => {
      const next = { ...previous.wins };
      if (checked) next[id] = timestamp;
      else delete next[id];
      return { wins: next, available: saved };
    });
  }

  return (
    <main className="layout">
      <header className="hero">
        <div className="hero-copy">
          <p className="game">Rainbow Six Siege</p>
          <h1>Jack of All Trades</h1>
          <p className="goal">Win one round with each Pathfinder in Quick Match or Ranked.</p>
        </div>
        <div className="progress" aria-live="polite">
          <div className="progress-top">
            <span>{complete ? 'Pathfinder roster complete' : 'Pathfinder progress'}</span>
            <span className="score"><strong>{count}</strong> / {pathfinders.length}</span>
          </div>
          <div className="segments" role="progressbar" aria-label="Pathfinder wins"
            aria-valuemin={0} aria-valuemax={pathfinders.length} aria-valuenow={count}>
            {pathfinders.map((op, index) => <span key={op.id} className={index < count ? 'filled' : undefined} />)}
          </div>
        </div>
      </header>
      {!available && <p className="warning" role="alert">Browser storage is unavailable. Changes may be lost when you close this file.</p>}
      <div className="roster">
        {teams.map(team => <TeamPanel key={team.id} team={team} wins={wins} toggle={toggle} />)}
      </div>
      <footer>
        <span>{available ? 'Progress saved in this browser' : 'Progress is currently held in this tab'}</span>
        <a href="https://github.com/zerobertoo/r6operators" target="_blank" rel="noreferrer">Operator icon credits</a>
      </footer>
    </main>
  );
}

createRoot(document.getElementById('root')!).render(<App />);
