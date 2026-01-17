import React from 'react';

interface Props {
    chemistry: number;
}

export const ScoreBoard: React.FC<Props> = ({ chemistry }) => {
    return (
        <div className="w-full h-16 bg-slate-900 border-b border-slate-700 flex justify-between items-center px-6 shadow-lg z-20 relative">
            <div className="flex items-center gap-4">
                <div className="w-10 h-10 bg-neon-cyan/10 rounded flex items-center justify-center text-neon-cyan font-bold border border-neon-cyan">
                    XI
                </div>
                <h1 className="text-xl font-bold text-white tracking-widest uppercase hidden md:block">
                    Tactics <span className="text-neon-cyan">Builder</span>
                </h1>
            </div>

            <div className="flex items-center gap-6">
                <div className="text-right">
                    <div className="text-[10px] text-gray-400 uppercase tracking-wider">Formation</div>
                    <div className="text-white font-mono font-bold">4-3-3 Attack</div>
                </div>
                <div className="h-8 w-px bg-slate-700"></div>
                <div className="flex flex-col items-end">
                    <span className="text-[10px] text-gray-400 uppercase tracking-wider">Team Chemistry</span>
                    <div className="flex items-center gap-2">
                        <div className="h-2 w-24 bg-slate-800 rounded-full overflow-hidden">
                            <div
                                className="h-full bg-gradient-to-r from-red-500 via-yellow-500 to-green-500 transition-all duration-500"
                                style={{ width: `${Math.min((chemistry / 33) * 100, 100)}%` }} // Assuming ~33 is max score for visual bar
                            ></div>
                        </div>
                        <span className={`text-2xl font-mono font-bold ${chemistry > 20 ? 'text-neon-green' : 'text-yellow-500'}`}>
              {chemistry}
            </span>
                    </div>
                </div>
            </div>
        </div>
    );
};