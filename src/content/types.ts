import type { ComponentType } from 'react';
import type { TestCase } from '@/python/types';

export type Example = {
  stdin: string;
  stdout: string;
  note?: string;
};

export type VariableRequirement = {
  name: string;
  label?: string;
  type?: 'int' | 'float' | 'str' | 'bool';
  value?: string | number | boolean;
};

export type PatternRequirement = {
  pattern: string;
  message: string;
};

export type Exercise = {
  id: string;
  lessonId: string | null;
  title: string;
  difficulty: 1 | 2 | 3;
  statement: string;
  inputFormat: string;
  outputFormat: string;
  examples: Example[];
  starterCode: string;
  tests: TestCase[];
  hints: string[];
  solutionCode: string;
  explanation: string;
  exam?: boolean;
  /** Проверки кода, которые не видны в обычном сравнении вывода. */
  requiredVariables?: VariableRequirement[];
  requiredPatterns?: PatternRequirement[];
};

export type LessonMeta = {
  id: string;
  moduleId: string;
  number: string;
  title: string;
  summary: string;
  goals: string[];
  durationMin: number;
};

export type Lesson = LessonMeta & {
  Theory: ComponentType;
  exercises: Exercise[];
};

export type ModuleDefinition = {
  id: string;
  title: string;
  shortTitle: string;
  description: string;
  lessonIds: string[];
};

export type Module = Omit<ModuleDefinition, 'lessonIds'> & {
  lessons: Lesson[];
};

export type LessonStatus = 'not-started' | 'theory-read' | 'in-progress' | 'completed';

export type QuizData = {
  question: string;
  code?: string;
  options: string[];
  correctIndex: number;
  explanation: string;
};

