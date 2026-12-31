/** Bilingual text. Every learner-facing string in src/content uses this shape. */
export interface T { en: string; ru: string }

export type ExerciseCategory =
  | 'gentle' | 'mobility' | 'core' | 'control' | 'hip'
  | 'walking' | 'work' | 'breathing' | 'functional' | 'strength';
export type Equipment = 'none' | 'mat' | 'chair' | 'wall' | 'band' | 'dumbbell' | 'step' | 'cable' | 'stick' | 'strap' | 'bike' | 'pool';

export interface Dose {
  kind: 'reps' | 'hold' | 'time';
  sets: number;
  reps?: number;      // for reps and hold (number of holds)
  holdSec?: number;   // for hold
  seconds?: number;   // for time, per set
  restSec: number;
  perSide?: boolean;
}

export interface Exercise {
  id: string;                 // kebab-case
  name: T;
  category: ExerciseCategory;
  purpose: T;
  muscles: T;
  level: 1 | 2 | 3;
  equipment: Equipment[];
  minutes: number;            // honest total for the starting dose
  position: 'lying' | 'floor' | 'sitting' | 'standing' | 'walking' | 'water';
  setup: T;                   // starting position
  steps: T[];                 // 3-6 steps
  breathing: T;
  mistakes: T[];              // 2-4
  easier: T;
  harder: T;
  caution: T;                 // who should be careful and why
  stop: T;                    // when to stop
  needsAssessment: boolean;   // true = locked behind "my clinician approved this"
  dose: Dose;                 // conservative starting point
  doseNote: T;                // where the number comes from; says it is a general range
  evidenceNote: T;
  refs: string[];             // reference ids
  quiet: boolean;             // can be done at a desk in an office without attention
  pose: string;               // key in poses.ts
}

export type VideoReview = 'transcript' | 'page' | 'listing';
export interface Video {
  id: string;                 // YouTube id, verified to exist
  title: string;
  channel: string;
  credential: string;         // what could be verified about the presenter, or "Not verified"
  durationSec: number | null;
  published: string | null;   // YYYY-MM-DD, YYYY-MM or YYYY
  category: string;           // one of VIDEO_CATEGORIES ids
  review: VideoReview;        // how far it was actually reviewed
  embeddable: boolean | null;
  checkedOn: string;
  why: T;
  takeaways: T[];             // only from transcript, description or chapters actually read
  limits: T;
  caution: T;
  chapters: { t: number; label: string }[]; // only when shown on the page
  exercises: string[];
  needsAssessment: boolean;
}

export type RefStatus = 'verified' | 'updated' | 'superseded' | 'unconfirmed';
export interface Reference {
  id: string;
  kind: 'guideline' | 'systematic-review' | 'trial' | 'cohort' | 'review' | 'patient-info' | 'anecdote' | 'tool' | 'lab';
  title: string;
  source: string;             // journal or publisher
  year: string;
  url: string;
  doi?: string;
  pmid?: string;
  population: string;
  finding: string;            // one or two plain sentences, own words
  limitation: string;
  status: RefStatus;
  read: 'full text' | 'abstract' | 'summary page' | 'not opened';
  checkedOn: string;
  note?: string;              // correction, retraction, conflict or update found
  inV1: boolean;
}

export type Grade = 'strong' | 'moderate' | 'mixed' | 'insufficient' | 'unsupported';
export interface EvidenceItem {
  id: string;
  topic: 'condition' | 'exercise' | 'work' | 'sleep' | 'life' | 'treatment';
  claim: T;
  grade: Grade;
  population: T;
  basis: T;                   // why this grade
  effect?: T;                 // size of effect when reported
  conflict?: T;               // disagreement between sources
  refs: string[];
}

export interface Activity {
  id: string;
  group: 'work' | 'home' | 'sport' | 'travel' | 'rest' | 'prayer';
  name: T;
  summary: T;
  tolerance: T[];             // what changes how well it is tolerated
  modify: T[];
  progress: T;
  mistakes: T[];
  stop: T;
  clinician: T;
  evidence: T;
  refs: string[];
  exercises: string[];
}

export interface Treatment {
  id: string;
  group: 'active' | 'comfort' | 'devices' | 'medicines' | 'procedures' | 'supplements' | 'myths';
  name: T;
  what: T;
  benefit: T;
  limits: T;
  risks: T;
  grade: Grade;
  ask: T;                     // a question to bring to the clinician
  refs: string[];
}

export interface GlossaryTerm { id: string; term: T; plain: T; also?: string[] }

export interface GuideTopic {
  id: string;
  title: T;
  lead: T;
  points: T[];
  basis: T;                   // evidence or "comfort-based, no trial found"
  grade: Grade;
  refs: string[];
}
