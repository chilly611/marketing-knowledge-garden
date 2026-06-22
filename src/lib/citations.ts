import raw from '../data/citations.json';

/**
 * Citation Tracker data model. The RED surface reads this and renders an
 * HONEST view: if there are no logged checks yet, it shows an empty-state —
 * never invented citation counts.
 */
export interface CitationCheck {
  engine: string;       // engine id (see `engines`)
  prompt: string;       // the prompt that was run
  cited: boolean;       // was the garden cited in the answer?
  date: string;         // YYYY-MM-DD when the check was run
  url?: string;         // the cited URL, if any
}
export interface Engine { id: string; name: string; vendor: string; }
export interface Garden {
  id: string; name: string; domain: string; checks: CitationCheck[];
}
export interface CitationData {
  updated: string | null;
  window: string | null;
  engines: Engine[];
  gardens: Garden[];
}

const data = raw as unknown as CitationData;

export interface EngineRollup {
  engine: Engine;
  total: number;
  cited: number;
  lastChecked: string | null;
}
export interface GardenRollup {
  garden: Garden;
  total: number;
  cited: number;
  engines: EngineRollup[];
}

/** Roll the raw checks up per garden / per engine. Pure derivation — no fabrication. */
export function rollup(): {
  isEmpty: boolean;
  totalChecks: number;
  totalCited: number;
  updated: string | null;
  window: string | null;
  engines: Engine[];
  gardens: GardenRollup[];
} {
  const gardens: GardenRollup[] = data.gardens.map((g) => {
    const engines: EngineRollup[] = data.engines.map((e) => {
      const checks = g.checks.filter((c) => c.engine === e.id);
      const dates = checks.map((c) => c.date).sort();
      return {
        engine: e,
        total: checks.length,
        cited: checks.filter((c) => c.cited).length,
        lastChecked: dates.length ? dates[dates.length - 1] : null,
      };
    });
    return {
      garden: g,
      total: g.checks.length,
      cited: g.checks.filter((c) => c.cited).length,
      engines,
    };
  });

  const totalChecks = gardens.reduce((n, g) => n + g.total, 0);
  const totalCited = gardens.reduce((n, g) => n + g.cited, 0);

  return {
    isEmpty: totalChecks === 0,
    totalChecks,
    totalCited,
    updated: data.updated,
    window: data.window,
    engines: data.engines,
    gardens,
  };
}
