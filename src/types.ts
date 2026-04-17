/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

export interface Prize {
  tier: number;
  label: string;
  amount: number;
  count: number;
}

export interface DrawResult {
  drawNumber: number;
  drawDate: string; // ISO format
  winners: {
    [tier: number]: string[]; // Array of 7-digit numbers
  };
}

export interface UserBond {
  id: string;
  number: string;
  series: string;
  label?: string;
}

export interface MatchResult {
  bond: UserBond;
  draw: DrawResult;
  prize: Prize;
  matchDate: string;
}
