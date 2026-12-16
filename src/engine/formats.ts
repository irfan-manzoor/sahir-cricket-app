import { DismissalType, MatchFormat, PowerplayPhase, ShotZone } from './types';

export interface FormatTemplate {
  format: MatchFormat;
  label: string;
  description: string;
  totalOvers: number;
  maxOversPerBowler: number;
  powerplays: PowerplayPhase[];
}

export const FORMAT_TEMPLATES: Record<MatchFormat, FormatTemplate> = {
  T20: {
    format: 'T20',
    label: 'T20',
    description: '20 overs · Max 4 overs/bowler · P1: 1–6',
    totalOvers: 20,
    maxOversPerBowler: 4,
    powerplays: [
      { id: 't20_p1', label: 'P1 (1–6)', startOver: 1, endOver: 6, maxFieldersOutside: 2 },
    ],
  },
  ODI: {
    format: 'ODI',
    label: 'ODI',
    description: '50 overs · Max 10 overs/bowler · P1: 1–10 · P2: 11–40 · P3: 41–50',
    totalOvers: 50,
    maxOversPerBowler: 10,
    powerplays: [
      { id: 'odi_p1', label: 'P1 (1–10)', startOver: 1, endOver: 10, maxFieldersOutside: 2 },
      { id: 'odi_p2', label: 'P2 (11–40)', startOver: 11, endOver: 40, maxFieldersOutside: 4 },
      { id: 'odi_p3', label: 'P3 (41–50)', startOver: 41, endOver: 50, maxFieldersOutside: 5 },
    ],
  },
  CUSTOM: {
    format: 'CUSTOM',
    label: 'Custom Overs',
    description: 'Configurable overs, bowler quota & powerplay phases',
    totalOvers: 10,
    maxOversPerBowler: 2,
    powerplays: [
      { id: 'cust_p1', label: 'P1 (1–3)', startOver: 1, endOver: 3, maxFieldersOutside: 2 },
    ],
  },
};

export const DISMISSAL_META: Record<
  DismissalType,
  {
    label: string;
    shortCode: string;
    creditedToBowler: boolean;
    countsAsTeamWicket: boolean;
    consumesLegalBall: boolean;
    requiresFielder: boolean;
    allowedOnFreeHit: boolean;
    allowedOnWide: boolean;
    allowedOnNoBall: boolean;
    canDismissNonStriker: boolean;
    supportsCrossing: boolean;
  }
> = {
  none: {
    label: 'Not Out / None',
    shortCode: '',
    creditedToBowler: false,
    countsAsTeamWicket: false,
    consumesLegalBall: true,
    requiresFielder: false,
    allowedOnFreeHit: true,
    allowedOnWide: true,
    allowedOnNoBall: true,
    canDismissNonStriker: false,
    supportsCrossing: false,
  },
  bowled: {
    label: 'Bowled',
    shortCode: 'b',
    creditedToBowler: true,
    countsAsTeamWicket: true,
    consumesLegalBall: true,
    requiresFielder: false,
    allowedOnFreeHit: false,
    allowedOnWide: false,
    allowedOnNoBall: false,
    canDismissNonStriker: false,
    supportsCrossing: false,
  },
  caught: {
    label: 'Caught',
    shortCode: 'c',
    creditedToBowler: true,
    countsAsTeamWicket: true,
    consumesLegalBall: true,
    requiresFielder: true,
    allowedOnFreeHit: false,
    allowedOnWide: false,
    allowedOnNoBall: false,
    canDismissNonStriker: false,
    supportsCrossing: true,
  },
  lbw: {
    label: 'LBW',
    shortCode: 'lbw',
    creditedToBowler: true,
    countsAsTeamWicket: true,
    consumesLegalBall: true,
    requiresFielder: false,
    allowedOnFreeHit: false,
    allowedOnWide: false,
    allowedOnNoBall: false,
    canDismissNonStriker: false,
    supportsCrossing: false,
  },
  run_out: {
    label: 'Run Out',
    shortCode: 'run out',
    creditedToBowler: false,
    countsAsTeamWicket: true,
    consumesLegalBall: true,
    requiresFielder: false,
    allowedOnFreeHit: true,
    allowedOnWide: true,
    allowedOnNoBall: true,
    canDismissNonStriker: true,
    supportsCrossing: true,
  },
  stumped: {
    label: 'Stumped',
    shortCode: 'st',
    creditedToBowler: true,
    countsAsTeamWicket: true,
    consumesLegalBall: true,
    requiresFielder: true,
    allowedOnFreeHit: false,
    allowedOnWide: true,
    allowedOnNoBall: false,
    canDismissNonStriker: false,
    supportsCrossing: false,
  },
  hit_wicket: {
    label: 'Hit Wicket',
    shortCode: 'hit wkt',
    creditedToBowler: true,
    countsAsTeamWicket: true,
    consumesLegalBall: true,
    requiresFielder: false,
    allowedOnFreeHit: false,
    allowedOnWide: true,
    allowedOnNoBall: false,
    canDismissNonStriker: false,
    supportsCrossing: false,
  },
  retired_hurt: {
    label: 'Retired Hurt',
    shortCode: 'ret. hurt',
    creditedToBowler: false,
    countsAsTeamWicket: false,
    consumesLegalBall: false,
    requiresFielder: false,
    allowedOnFreeHit: true,
    allowedOnWide: true,
    allowedOnNoBall: true,
    canDismissNonStriker: true,
    supportsCrossing: false,
  },
  retired_out: {
    label: 'Retired Out',
    shortCode: 'ret. out',
    creditedToBowler: false,
    countsAsTeamWicket: true,
    consumesLegalBall: false,
    requiresFielder: false,
    allowedOnFreeHit: true,
    allowedOnWide: true,
    allowedOnNoBall: true,
    canDismissNonStriker: true,
    supportsCrossing: false,
  },
  obstructing_field: {
    label: 'Obstructing Field',
    shortCode: 'obs. field',
    creditedToBowler: false,
    countsAsTeamWicket: true,
    consumesLegalBall: true,
    requiresFielder: false,
    allowedOnFreeHit: true,
    allowedOnWide: true,
    allowedOnNoBall: true,
    canDismissNonStriker: true,
    supportsCrossing: true,
  },
  timed_out: {
    label: 'Timed Out',
    shortCode: 'timed out',
    creditedToBowler: false,
    countsAsTeamWicket: true,
    consumesLegalBall: false,
    requiresFielder: false,
    allowedOnFreeHit: true,
    allowedOnWide: true,
    allowedOnNoBall: true,
    canDismissNonStriker: true,
    supportsCrossing: false,
  },
};

export const ALL_DISMISSAL_TYPES: DismissalType[] = [
  'bowled',
  'caught',
  'lbw',
  'run_out',
  'stumped',
  'hit_wicket',
  'retired_hurt',
  'retired_out',
  'obstructing_field',
  'timed_out',
];

export const SHOT_ZONES: { id: ShotZone; label: string; short: string; angleDeg: number }[] = [
  { id: 'straight', label: 'Straight', short: 'STR', angleDeg: 180 },
  { id: 'mid_on', label: 'Mid-On', short: 'MON', angleDeg: 150 },
  { id: 'mid_wicket', label: 'Mid-Wicket', short: 'MW', angleDeg: 118 },
  { id: 'square_leg', label: 'Square Leg', short: 'SL', angleDeg: 88 },
  { id: 'fine_leg', label: 'Fine Leg', short: 'FL', angleDeg: 48 },
  { id: 'behind', label: 'Behind / Keeper', short: 'BHD', angleDeg: 0 },
  { id: 'third_man', label: 'Third Man', short: '3M', angleDeg: 312 },
  { id: 'point', label: 'Point', short: 'PT', angleDeg: 272 },
  { id: 'cover', label: 'Cover', short: 'COV', angleDeg: 244 },
  { id: 'extra_cover', label: 'Extra Cover', short: 'XCV', angleDeg: 222 },
  { id: 'mid_off', label: 'Mid-Off', short: 'MOF', angleDeg: 204 },
];

export function formatOvers(legalBalls: number): string {
  const safe = Math.max(0, Math.floor(legalBalls));
  const completed = Math.floor(safe / 6);
  const balls = safe % 6;
  return `${completed}.${balls}`;
}

export function getActivePowerplay(
  powerplays: PowerplayPhase[],
  currentOverZeroIndexed: number,
  isSuperOver: boolean
): PowerplayPhase | null {
  if (isSuperOver) return null;
  const overOneIndexed = currentOverZeroIndexed + 1;
  return (
    powerplays.find((pp) => overOneIndexed >= pp.startOver && overOneIndexed <= pp.endOver) ?? null
  );
}

export function buildDefaultCustomPowerplays(totalOvers: number): PowerplayPhase[] {
  const safe = Math.max(1, Math.floor(totalOvers));
  const p1End = Math.max(1, Math.min(safe, Math.round(safe * 0.3)));
  return [{ id: 'cust_p1', label: `P1 (1–${p1End})`, startOver: 1, endOver: p1End, maxFieldersOutside: 2 }];
}

export function suggestMaxOversPerBowler(totalOvers: number): number {
  return Math.max(1, Math.ceil(totalOvers / 5));
}
