// What scenes and answers mean in this course, for test/course.test.mjs.
import { harness } from '../calculator/test/harness.mjs';
import { COURSE } from '../course/config.js';

export const { checkAnswer, checkScene, close, last, player, scene, subject, testScene, verify } = harness(COURSE.mode);

/** One row that solves each "do" task, by the id of the lesson; it replaces the row with the same left side. */
export const SOLUTIONS = {
  surface: ['h = 1'],
  partial: ['p = (1, -1)'],
  limit: ['k = 0.5'],
  vectors: ['v = (0.5, 1.5, 0)'],
  'tangent-plane': ['p = (-1, -1)'],
  gradient: ['p = (-2, 2)'],
  curve: ['k = 1.2'],
  chain: ['p = (1, -2)'],
  jacobian: ['p = (1, 1)'],
  critical: ['p = (1, 1)'],
  hessian: ['b = 2'],
  constrained: ['p = (2.5, 1.25)'],
  descent: ['p = (0.5, 1)'],
  double: ['h = 1'],
  iterated: ['k = 1.5'],
  polar: ['R = 0.8326'],
  substitution: ['k = 2'],
  triple: ['a = 1.5874'],
  work: ['k = 1.5'],
  potential: ['a = 1'],
  green: ['R = 2'],
  flux: ['a = 1.0472'],
  divergence: ['a = 1'],
  stokes: ['R = 2'],
};
