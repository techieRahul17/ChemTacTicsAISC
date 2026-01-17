import React from 'react';
import type { Player } from '../types';
import { PlayerCard } from './PlayerCard';
import { FORMATION_LINKS, getLinkStatus } from '../utils/gameLogic';

interface Props {
    squad: (Player | null)[];
    setSquad: React.Dispatch<React.SetStateAction<(Player | null)[]>>;
}

export const Pitch: React.FC<Props> = ({ squad, setSquad }) => {

    const handleDrop = (e: React.DragEvent, index: number) => {
        e.preventDefault();
        const playerData = e.dataTransfer.getData('player');
        const source = e.dataTransfer.getData('source');

        if (!playerData) return;
        const player = JSON.parse(playerData) as Player;
        const newSquad = [...squad];

        if (source === 'pitch') {
            const oldIndex = newSquad.findIndex(p => p?.id === player.id);
            if (oldIndex !== -1) newSquad[oldIndex] = null;
        }
        const existingIndex = newSquad.findIndex(p => p?.id === player.id);
        if (existingIndex !== -1) newSquad[existingIndex] = null;

        newSquad[index] = player;
        setSquad(newSquad);
    };

    // FIXED POSITIONS: Pushed everything down by ~10-15% to prevent top cutoff
    const positions = [
        { top: '88%', left: '50%', label: 'GK' },
        { top: '68%', left: '15%', label: 'LB' },
        { top: '68%', left: '38%', label: 'CB' },
        { top: '68%', left: '62%', label: 'CB' },
        { top: '68%', left: '85%', label: 'RB' },
        { top: '45%', left: '30%', label: 'CM' },
        { top: '45%', left: '70%', label: 'CM' },
        { top: '45%', left: '50%', label: 'CAM' },
        { top: '20%', left: '15%', label: 'LW' },  // Lowered from 10%
        { top: '15%', left: '50%', label: 'ST' },  // Lowered from 5%
        { top: '20%', left: '85%', label: 'RW' },  // Lowered from 10%
    ];

    return (
        <div className="relative flex-1 bg-pitch-dark overflow-hidden flex items-center justify-center shadow-inner shadow-black">

            {/* 1. Digital Grass Texture */}
            <div className="absolute inset-0 opacity-20 bg-[radial-gradient(#1a471a_2px,transparent_2px)] [background-size:16px_16px]"></div>

            {/* 2. Mowed Lawn Stripes Effect */}
            <div className="absolute inset-0 flex flex-col opacity-10 pointer-events-none">
                {Array.from({ length: 10 }).map((_, i) => (
                    <div key={i} className={`flex-1 ${i % 2 === 0 ? 'bg-black' : 'bg-transparent'}`}></div>
                ))}
            </div>

            {/* 3. Pitch Lines (Glowing Neon) */}
            <div className="absolute inset-8 border-4 border-white/10 rounded-3xl shadow-[0_0_20px_rgba(255,255,255,0.1)]"></div>
            <div className="absolute top-1/2 left-0 w-full h-0.5 bg-white/10 shadow-[0_0_10px_rgba(255,255,255,0.1)]"></div>
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-48 h-48 border-4 border-white/10 rounded-full"></div>

            {/* Penalty Areas */}
            <div className="absolute top-0 left-1/2 -translate-x-1/2 w-80 h-40 border-b-4 border-x-4 border-white/10 rounded-b-xl bg-white/5"></div>
            <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-80 h-40 border-t-4 border-x-4 border-white/10 rounded-t-xl bg-white/5"></div>

            {/* 4. Chemistry Lines */}
            <svg className="absolute inset-0 w-full h-full pointer-events-none z-0">
                <defs>
                    <filter id="glow">
                        <feGaussianBlur stdDeviation="2.5" result="coloredBlur"/>
                        <feMerge>
                            <feMergeNode in="coloredBlur"/>
                            <feMergeNode in="SourceGraphic"/>
                        </feMerge>
                    </filter>
                </defs>
                {FORMATION_LINKS.map(([start, end], idx) => {
                    const p1 = squad[start];
                    const p2 = squad[end];
                    const status = getLinkStatus(p1, p2);

                    let color = '#1e293b'; // Default gray
                    let width = 2;
                    let opacity = 0.3;

                    if (status === 'perfect') { color = '#39ff14'; width = 4; opacity = 1; } // Neon Green
                    else if (status === 'strong') { color = '#00fff2'; width = 3; opacity = 0.8; } // Neon Cyan
                    else if (status === 'weak') { color = '#ff00ff'; width = 2; opacity = 0.6; } // Neon Pink (Weak link)

                    return (
                        <line
                            key={idx}
                            x1={positions[start].left}
                            y1={positions[start].top}
                            x2={positions[end].left}
                            y2={positions[end].top}
                            stroke={color}
                            strokeWidth={width}
                            strokeOpacity={opacity}
                            strokeLinecap="round"
                            filter={status !== 'none' ? "url(#glow)" : ""}
                        />
                    );
                })}
            </svg>

            {/* 5. Drop Zones / Players */}
            {positions.map((pos, idx) => (
                <div
                    key={idx}
                    onDragOver={(e) => e.preventDefault()}
                    onDrop={(e) => handleDrop(e, idx)}
                    className="absolute transform -translate-x-1/2 -translate-y-1/2 z-10"
                    style={{ top: pos.top, left: pos.left }}
                >
                    {squad[idx] ? (
                        <PlayerCard
                            player={squad[idx]!}
                            onDragStart={(e, p) => {
                                e.dataTransfer.setData('player', JSON.stringify(p));
                                e.dataTransfer.setData('source', 'pitch');
                            }}
                        />
                    ) : (
                        <div className="w-24 h-36 border-2 border-dashed border-white/20 rounded-xl flex flex-col items-center justify-center bg-black/40 hover:bg-neon-green/10 hover:border-neon-green/50 transition-all duration-300 group backdrop-blur-sm">
                            <span className="text-white/20 text-3xl font-light group-hover:text-neon-green transition-colors group-hover:shadow-neon-glow">+</span>
                            <span className="text-white/40 text-[10px] font-mono mt-2 group-hover:text-neon-green">{pos.label}</span>
                        </div>
                    )}
                </div>
            ))}
        </div>
    );
};