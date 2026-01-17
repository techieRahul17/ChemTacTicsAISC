import { useState } from 'react';
import { Pitch } from './components/Pitch';
import { Bench } from './components/Bench';
import { ScoreBoard } from './components/ScoreBoard';
import { PLAYERS } from './data/players';
import type { Player } from './types';
import { calculateChemistry } from './utils/gameLogic';

function App() {
    const [squad, setSquad] = useState<(Player | null)[]>(Array(11).fill(null));
    const chemistry = calculateChemistry(squad);

    return (
        <div className="flex flex-col h-screen overflow-hidden bg-black text-white">
            <ScoreBoard chemistry={chemistry} />
            <div className="flex flex-1 overflow-hidden">
                <Pitch squad={squad} setSquad={setSquad} />
                <Bench players={PLAYERS} />
            </div>
        </div>
    );
}

export default App;