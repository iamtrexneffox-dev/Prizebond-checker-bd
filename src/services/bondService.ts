/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { Prize, DrawResult, UserBond, MatchResult } from '../types';

export const PRIZE_TIERS: Prize[] = [
  { tier: 1, label: '1st Prize', amount: 600000, count: 1 },
  { tier: 2, label: '2nd Prize', amount: 325000, count: 1 },
  { tier: 3, label: '3rd Prize', amount: 100000, count: 2 },
  { tier: 4, label: '4th Prize', amount: 50000, count: 2 },
  { tier: 5, label: '5th Prize', amount: 10000, count: 40 },
];

// Mock data for the last 5 years (20 draws)
const generateMockWinners = (seed: number) => ({
  1: [(2000000 + seed).toString().slice(1)],
  2: [(3000000 + seed).toString().slice(1)],
  3: [(4000000 + seed).toString().slice(1), (4100000 + seed).toString().slice(1)],
  4: [(5000000 + seed).toString().slice(1), (5100000 + seed).toString().slice(1)],
  5: Array.from({ length: 10 }, (_, i) => (6000000 + seed + i).toString().slice(1)), // Reduced count for performance
});

export const MOCK_DRAWS: DrawResult[] = [
  { drawNumber: 115, drawDate: '2024-04-30', winners: generateMockWinners(115) },
  { drawNumber: 114, drawDate: '2024-01-31', winners: generateMockWinners(114) },
  { drawNumber: 113, drawDate: '2023-10-31', winners: generateMockWinners(113) },
  { drawNumber: 112, drawDate: '2023-07-31', winners: generateMockWinners(112) },
  { drawNumber: 111, drawDate: '2023-04-30', winners: generateMockWinners(111) },
  { drawNumber: 110, drawDate: '2023-01-31', winners: generateMockWinners(110) },
  { drawNumber: 109, drawDate: '2022-10-31', winners: generateMockWinners(109) },
  { drawNumber: 108, drawDate: '2022-07-31', winners: generateMockWinners(108) },
  { drawNumber: 107, drawDate: '2022-04-30', winners: generateMockWinners(107) },
  { drawNumber: 106, drawDate: '2022-01-31', winners: generateMockWinners(106) },
  { drawNumber: 105, drawDate: '2021-10-31', winners: generateMockWinners(105) },
  { drawNumber: 104, drawDate: '2021-07-31', winners: generateMockWinners(104) },
  { drawNumber: 103, drawDate: '2021-04-30', winners: generateMockWinners(103) },
  { drawNumber: 102, drawDate: '2021-01-31', winners: generateMockWinners(102) },
  { drawNumber: 101, drawDate: '2020-10-31', winners: generateMockWinners(101) },
  { drawNumber: 100, drawDate: '2020-07-31', winners: generateMockWinners(100) },
  { drawNumber: 99, drawDate: '2020-04-30', winners: generateMockWinners(99) },
  { drawNumber: 98, drawDate: '2020-01-31', winners: generateMockWinners(98) },
  { drawNumber: 97, drawDate: '2019-10-31', winners: generateMockWinners(97) },
  { drawNumber: 96, drawDate: '2019-07-31', winners: generateMockWinners(96) },
];

export class BondService {
  static checkBond(bond: UserBond, draws: DrawResult[] = MOCK_DRAWS): MatchResult[] {
    const results: MatchResult[] = [];
    
    draws.forEach(draw => {
      Object.entries(draw.winners).forEach(([tierKey, winners]) => {
        const winnerList = winners as string[];
        if (winnerList.includes(bond.number)) {
          const prize = PRIZE_TIERS.find(p => p.tier === parseInt(tierKey));
          if (prize) {
            results.push({
              bond,
              draw,
              prize,
              matchDate: new Date().toISOString(),
            });
          }
        }
      });
    });

    return results;
  }

  static saveBonds(bonds: UserBond[]) {
    localStorage.setItem('user_bonds', JSON.stringify(bonds));
  }

  static getBonds(): UserBond[] {
    const saved = localStorage.getItem('user_bonds');
    return saved ? JSON.parse(saved) : [];
  }
}
