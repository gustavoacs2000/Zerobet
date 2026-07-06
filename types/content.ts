export type LessonOption = {
  id: string;
  label: string;
  correct?: boolean;
  feedback: string;
};

export type LessonInteraction =
  | {
      type: "multiple-choice";
      prompt: string;
      options: LessonOption[];
    }
  | {
      type: "calculator";
      kind:
        | "expected-loss"
        | "historic-loss"
        | "debt-interest"
        | "saved-money"
        | "emergency-goal";
      title: string;
      formula: string;
    }
  | {
      type: "chart";
      prompt: string;
      points: { label: string; value: number }[];
      caption: string;
    }
  | {
      type: "classification";
      prompt: string;
      buckets: { id: string; label: string }[];
      items: { id: string; label: string; bucketId: string }[];
    }
  | {
      type: "reflection";
      prompt: string;
      helper: string;
    }
  | {
      type: "trigger-map";
      prompt: string;
      options: string[];
    }
  | {
      type: "practice";
      prompt: string;
      steps: string[];
    }
  | {
      type: "budget";
      prompt: string;
      formula: string;
    }
  | {
      type: "list";
      prompt: string;
      suggestions: string[];
    };

export type Lesson = {
  id: string;
  unitId: string;
  number: string;
  title: string;
  objective: string;
  keyContent: string;
  formatLabel: string;
  reviewMarker: "<!-- REVISÃO ESPECIALISTA PENDENTE -->";
  screenTitle: string;
  body: string[];
  interaction: LessonInteraction;
};

export type Unit = {
  id: string;
  number: number;
  title: string;
  domain: string;
  focus: string;
  objective: string;
  badgeId: string;
  lessons: Lesson[];
};

export type Badge = {
  id: string;
  title: string;
  unlock: string;
};
