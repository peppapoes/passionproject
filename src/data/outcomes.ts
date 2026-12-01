// The learning outcomes from the brief. Entries refer to these by id.
export const outcomes = {
  'OLR01-I-1': 'Devises and substantiates a distinctive concept based on data and problem analysis from a briefing',
  'OLR02-I-1': 'Applies an appropriate work or research methodology in the different phases of a project to move from creative concept to a working end result',
  'OLR03-I-1': 'Explores various technologies to achieve a functional and visual result',
  'OLR03-I-2': 'Explores and iterates to develop a unique visual language',
  'OLR03-I-3': 'Reaches an implementable design through a creative and iterative process',
  'OLR04-I-1': 'Experiments with new technologies and applications for digital interaction',
  'OLR05-I-1': 'Adopts an investigative attitude during an iterative process',
  'OLR05-I-2': 'Purposefully uses techniques and methods to create a user experience tailored to the user',
  'OLR06-I-1': 'Applies various techniques to communicate a project, or part of it, both internally and externally',
  'OLR07-I-1': 'Keeps up to speed with the international field (society, trends, technology) and incorporates it into a personal development plan.',
  'OLR07-I-2': 'Questions existing methods / workflows / knowledge and explores alternatives',
  'OLR10-I-1': 'Has a critical and investigative attitude towards own creations',
} as const;
export type OutcomeId = keyof typeof outcomes;
export const outcomeIds = Object.keys(outcomes) as [OutcomeId, ...OutcomeId[]];
