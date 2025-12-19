
import { Subject, ExamType } from './types';

export const SUBJECTS: Subject[] = ['Physics', 'Chemistry', 'Mathematics', 'Biology'];

export const EXAM_TYPES: ExamType[] = ['JEE Main', 'JEE Advanced', 'NEET'];

export const TOPICS: Record<Subject, string[]> = {
  Physics: ['Kinematics', 'Laws of Motion', 'Work Power Energy', 'Rotational Mechanics', 'Electrostatics', 'Magnetism', 'Optics', 'Modern Physics', 'Thermodynamics'],
  Chemistry: ['Atomic Structure', 'Chemical Bonding', 'Equilibrium', 'Organic Chemistry', 'Coordination Compounds', 'Thermodynamics', 'Solid State', 'Solutions'],
  Mathematics: ['Calculus', 'Algebra', 'Trigonometry', 'Coordinate Geometry', 'Vectors', 'Probability', 'Matrices'],
  Biology: ['Cell Biology', 'Genetics', 'Ecology', 'Human Physiology', 'Plant Physiology', 'Biotechnology', 'Evolution']
};

export const DIFFICULTY_LEVELS = ['Easy', 'Medium', 'Hard'] as const;
