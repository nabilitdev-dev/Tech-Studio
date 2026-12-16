interface Positioned { centerY: number }
export interface Assignment<T> { task: T; start: number; end: number; lane: number }

function between(low: number, high: number) {
  return low + Math.random() * (high - low);
}

function shuffle<T>(values: T[]): T[] {
  const shuffled = values.slice();
  for (let i = shuffled.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [shuffled[i], shuffled[j]] = [shuffled[j], shuffled[i]];
  }
  return shuffled;
}

export function scheduleBuild<T extends Positioned>(tasks: T[], openingTasks: T[]): Assignment<T>[] {
  if (tasks.length < 3) return [];

  const rest = shuffle(tasks.filter(task => !openingTasks.includes(task)));
  // Start another cursor away from the title while the two text blocks are aligned.
  const lower = rest.slice().sort((a, b) => b.centerY - a.centerY);
  const partner = lower[Math.floor(between(0, Math.ceil(lower.length / 3)))];
  const queue = [...openingTasks, partner, ...rest.filter(task => task !== partner)];

  // Every gesture gets at least one full second. Fitting more independent jobs
  // side by side reduces the number of rounds without shortening any gesture.
  const work = 1000;
  const stagger = 150;
  const roundLength = work + stagger;
  const rounds = Math.ceil(queue.length / 7);
  const assignments: Assignment<T>[] = [];
  const handoffs = [0, 0, 0];
  let index = 0;
  for (let round = 0; round < rounds; round++) {
    const roundsLeft = rounds - round - 1;
    const remaining = queue.length - index;
    const minCount = Math.max(3, remaining - 7 * roundsLeft);
    const maxCount = Math.min(7, remaining - 3 * roundsLeft);
    const count = Math.floor(between(minCount, maxCount + 1));
    const begin = round * roundLength;
    const boundary = begin + roundLength;
    for (let lane = 0; lane < count; lane++) {
      let start: number;
      let end: number;
      if (lane < 3) {
        start = handoffs[lane];
        end = roundsLeft ? boundary + Math.round(between(-stagger / 2, stagger / 2)) : boundary;
        handoffs[lane] = end;
      } else {
        start = begin + Math.round(between(0, stagger));
        end = start + work;
      }
      assignments.push({ task: queue[index++], start, end, lane });
    }
  }
  return assignments;
}
