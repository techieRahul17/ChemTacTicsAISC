import React from 'react';
import type { Player } from '../types';

interface Props {
    player: Player;
    onDragStart: (e: React.DragEvent, player: Player) => void;
    compact?: boolean;
}

export const PlayerCard: React.FC<Props> = ({ player, onDragStart, compact }) => {

    // Neon borders based on rating
    const getGlowStyle = (rating: number) => {
        if (rating >= 90) return 'border-neon-cyan shadow-[0_0_15px_rgba(0,255,242,0.4)]';
        if (rating >= 86) return 'border-neon-green shadow-[0_0_10px_rgba(57,255,20,0.3)]';
        return 'border-gray-500 shadow-none';
    };

    const avatarUrl = `https://api.dicebear.com/7.x/avataaars/svg?seed=${player.name}&backgroundColor=transparent`;

    if (compact) {
        return (
            <div
                draggable
                onDragStart={(e) => onDragStart(e, player)}
                className="flex items-center gap-3 p-2 bg-black border border-gray-800 rounded hover:border-neon-cyan hover:shadow-cyan-glow transition-all cursor-pointer group"
            >
                <div className="w-10 h-10 rounded-full bg-gray-900 border border-gray-700 overflow-hidden group-hover:border-neon-cyan">
                    <img src={avatarUrl} alt={player.name} className="w-full h-full object-cover transform scale-125 pt-1" />
                </div>
                <div>
                    <div className="font-bold text-sm text-gray-200 group-hover:text-white">{player.name}</div>
                    <div className="text-[10px] text-neon-green font-mono tracking-wider">{player.rating} | {player.position}</div>
                </div>
            </div>
        );
    }

    // PITCH CARD (Dark Glassmorphism)
    return (
        <div
            draggable
            onDragStart={(e) => onDragStart(e, player)}
            className={`
        relative w-28 h-40 rounded-lg border-2 bg-black/90 backdrop-blur-md
        flex flex-col items-center select-none hover:scale-110 transition-transform z-20 cursor-move
        ${getGlowStyle(player.rating)}
      `}
        >
            {/* Top Section */}
            <div className="absolute top-1 left-2 flex flex-col leading-none z-10">
                <span className="text-lg font-bold text-white drop-shadow-md">{player.rating}</span>
                <span className="text-[10px] font-bold text-neon-cyan">{player.position}</span>
            </div>

            {/* Avatar */}
            <div className="w-20 h-20 mt-2 overflow-hidden z-0">
                <img src={avatarUrl} alt={player.name} className="w-full h-full object-cover transform scale-110" />
            </div>

            {/* Name */}
            <div className="w-full text-center -mt-1 z-10">
        <span className="text-xs font-bold text-white uppercase tracking-tight truncate px-1 block drop-shadow-md">
          {player.name}
        </span>
            </div>

            {/* Stats Divider */}
            <div className="w-20 h-px bg-gradient-to-r from-transparent via-gray-500 to-transparent my-1"></div>

            {/* Stats Grid */}
            <div className="grid grid-cols-6 gap-0.5 w-full px-1 text-[7px] font-mono text-gray-300">
                <div className="col-span-1 text-center text-gray-500">PAC</div>
                <div className="col-span-1 text-center text-gray-500">SHO</div>
                <div className="col-span-1 text-center text-gray-500">PAS</div>
                <div className="col-span-1 text-center text-gray-500">DRI</div>
                <div className="col-span-1 text-center text-gray-500">DEF</div>
                <div className="col-span-1 text-center text-gray-500">PHY</div>

                <div className="col-span-1 text-center font-bold text-neon-green">{player.stats.pac}</div>
                <div className="col-span-1 text-center font-bold text-neon-green">{player.stats.sho}</div>
                <div className="col-span-1 text-center font-bold text-neon-green">{player.stats.pas}</div>
                <div className="col-span-1 text-center font-bold text-neon-green">{player.stats.dri}</div>
                <div className="col-span-1 text-center font-bold text-neon-green">{player.stats.def}</div>
                <div className="col-span-1 text-center font-bold text-neon-green">{player.stats.phy}</div>
            </div>

            {/* Bottom Flags */}
            <div className="absolute bottom-1 right-2 flex gap-1 opacity-70">
                <span className="text-[8px] text-gray-400">{player.nation.slice(0,3).toUpperCase()}</span>
            </div>
        </div>
    );
};