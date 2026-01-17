export interface PlayerStats {
    pac: number;
    sho: number;
    pas: number;
    dri: number;
    def: number;
    phy: number;
}

export interface Player {
    id: string;
    name: string;
    position: string;
    rating: number;
    club: string;
    nation: string;
    stats: PlayerStats;
}