export const questions = [
  {
    key: 'goal',
    title: 'What matters most right now?',
    choices: [
      'Build strength',
      'Improve endurance',
      'Move more often',
      'Recover better',
      'Return to activity',
    ],
  },
  {
    key: 'activity',
    title: 'How do you usually move?',
    choices: [
      'Gym or home workouts',
      'Running or cycling',
      'Basketball or team sports',
      'Walking',
      'Yoga or mobility',
      'Something else',
    ],
  },
  {
    key: 'exercise',
    title: 'How many days do you exercise each week?',
    choices: ['0', '1', '2', '3', '4', '5', '6', '7'],
  },
  {
    key: 'lifting',
    title: 'How many of those days include lifting?',
    choices: ['0', '1', '2', '3', '4', '5', '6', '7'],
  },
  {
    key: 'sleep',
    title: 'How rested do you usually feel?',
    choices: ['Well rested', 'It varies', 'Often tired'],
  },
  {
    key: 'health',
    title: 'Anything affecting how you move?',
    choices: [
      'No limitations',
      'Low energy',
      'Limited mobility',
      'Activity restrictions',
      'Taking a break',
    ],
  },
] as const
export type Profile = Record<(typeof questions)[number]['key'], string> & { injuries: string[] }
export const blank: Profile = {
  goal: '',
  activity: '',
  exercise: '',
  lifting: '',
  sleep: '',
  health: '',
  injuries: [],
}
export function tips(p: Profile) {
  const plans: Record<string, string> = {
    'Build strength': 'Note how your energy changes between lifting days.',
    'Improve endurance': 'Compare how you feel after a short session and a longer one.',
    'Move more often': 'Choose one day to set aside for an activity you enjoy.',
    'Recover better': 'Make room in your calendar for quiet downtime.',
    'Return to activity':
      'Write down what you want to get back to and discuss it with your care team.',
  }
  return [
    ['Your focus', plans[p.goal] || 'Pick a habit that fits your week. Start with one check-in.'],
    [
      p.activity || 'Your routine',
      p.injuries.length ||
      ['Limited mobility', 'Activity restrictions', 'Taking a break'].includes(p.health)
        ? 'Respect your current limits. Ask a qualified clinician what activities are appropriate for you.'
        : Number(p.lifting) > 0
          ? 'After your next lifting day, note how you feel the following morning.'
          : Number(p.exercise) > 0
            ? 'After your next session, make a note of what felt easy or difficult.'
            : 'Choose a time each week to reflect on how movement fits into your day.',
    ],
    [
      'Recovery',
      p.sleep === 'Often tired' || p.health === 'Low energy'
        ? 'Record your bedtime and morning energy for a few days to spot patterns.'
        : p.sleep === 'Well rested'
          ? 'Keep track of the evening habits that help you wake up refreshed.'
          : 'Check in on your energy tomorrow morning. Compare it with today.',
    ],
  ]
}
