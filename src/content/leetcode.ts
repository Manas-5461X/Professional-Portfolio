export interface LeetCodeData {
  username: string;
  totalSolved: number;
  easySolved: number;
  mediumSolved: number;
  hardSolved: number;
  acceptanceRate?: string;
  ranking?: string;
  profileUrl: string;
}

export const LEETCODE_BASELINE: LeetCodeData = {
  username: 'Manas-5461X',
  totalSolved: 186,
  easySolved: 110,
  mediumSolved: 70,
  hardSolved: 6,
  ranking: '#962,697',
  profileUrl: 'https://leetcode.com/u/Manas-5461X/'
};
