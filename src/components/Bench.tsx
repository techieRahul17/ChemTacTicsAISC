import React from 'react';
import type { Player } from '../types';
import { PlayerCard } from './PlayerCard';

interface Props {
    players: Player[];
}

export const Bench: React.FC<Props> = ({ players }) => {
    const handleDragStart = (e: React.DragEvent, player: Player) => {
        e.dataTransfer.setData('player', JSON.stringify(player));
        e.dataTransfer.setData('source', 'bench');
    };

    return (
        <div className="w-80 h-full bg-black border-l border-gray-800 p-4 overflow-y-auto shadow-xl z-20">
            <h2 className="text-xl font-bold mb-6 text-white uppercase tracking-widest border-b border-neon-cyan pb-2">
                <span className="text-neon-cyan">Squad</span> List
            </h2>
            <div className="flex flex-col gap-3">
                {players.map((p) => (
                    <PlayerCard key={p.id} player={p} onDragStart={handleDragStart} compact />
                ))}
            </div>
        </div>
    );
};