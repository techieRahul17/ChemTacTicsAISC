import type { Player } from '../types';

export const PLAYERS: Player[] = [
    {
        id: '1', name: 'L. Messi', position: 'RW', rating: 94, club: 'Inter Miami', nation: 'Argentina',
        stats: { pac: 80, sho: 87, pas: 90, dri: 94, def: 33, phy: 64 }
    },
    {
        id: '2', name: 'C. Ronaldo', position: 'ST', rating: 92, club: 'Al Nassr', nation: 'Portugal',
        stats: { pac: 83, sho: 92, pas: 78, dri: 85, def: 34, phy: 75 }
    },
    {
        id: '3', name: 'E. Haaland', position: 'ST', rating: 91, club: 'Man City', nation: 'Norway',
        stats: { pac: 89, sho: 93, pas: 66, dri: 80, def: 45, phy: 88 }
    },
    {
        id: '4', name: 'K. De Bruyne', position: 'CM', rating: 91, club: 'Man City', nation: 'Belgium',
        stats: { pac: 72, sho: 85, pas: 94, dri: 86, def: 65, phy: 78 }
    },
    {
        id: '5', name: 'K. Mbappe', position: 'LW', rating: 92, club: 'Real Madrid', nation: 'France',
        stats: { pac: 97, sho: 90, pas: 80, dri: 92, def: 36, phy: 78 }
    },
    {
        id: '6', name: 'Neymar Jr', position: 'LW', rating: 89, club: 'Al Hilal', nation: 'Brazil',
        stats: { pac: 86, sho: 83, pas: 85, dri: 93, def: 37, phy: 61 }
    },
    {
        id: '7', name: 'V. Van Dijk', position: 'CB', rating: 89, club: 'Liverpool', nation: 'Netherlands',
        stats: { pac: 78, sho: 60, pas: 71, dri: 72, def: 89, phy: 86 }
    },
    {
        id: '8', name: 'M. Salah', position: 'RW', rating: 90, club: 'Liverpool', nation: 'Egypt',
        stats: { pac: 89, sho: 87, pas: 81, dri: 88, def: 45, phy: 76 }
    },
    {
        id: '9', name: 'J. Bellingham', position: 'CM', rating: 88, club: 'Real Madrid', nation: 'England',
        stats: { pac: 82, sho: 84, pas: 85, dri: 88, def: 78, phy: 82 }
    },
    {
        id: '10', name: 'Rodri', position: 'CDM', rating: 90, club: 'Man City', nation: 'Spain',
        stats: { pac: 60, sho: 75, pas: 88, dri: 80, def: 87, phy: 85 }
    },
    {
        id: '11', name: 'Alisson', position: 'GK', rating: 89, club: 'Liverpool', nation: 'Brazil',
        stats: { pac: 86, sho: 85, pas: 85, dri: 89, def: 52, phy: 90 }
    },
    {
        id: '12', name: 'S. Ramos', position: 'CB', rating: 86, club: 'Sevilla', nation: 'Spain',
        stats: { pac: 70, sho: 65, pas: 72, dri: 70, def: 86, phy: 82 }
    },
    {
        id: '13', name: 'L. Modric', position: 'CM', rating: 87, club: 'Real Madrid', nation: 'Croatia',
        stats: { pac: 72, sho: 76, pas: 89, dri: 87, def: 72, phy: 65 }
    },
];