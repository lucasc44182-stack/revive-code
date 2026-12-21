export const questions = [
  {
    key: 'goal',
    title: 'What are you working toward?',
    description: 'Pick the goal that feels most important right now.',
    options: [
      { value: 'strength', label: 'Build strength', detail: 'Feel ready for your next lifting session.' },
      { value: 'endurance', label: 'Improve endurance', detail: 'Recover between runs, rides, or longer workouts.' },
      { value: 'consistency', label: 'Train more consistently', detail: 'Find a routine you can keep coming back to.' },
    ],
  },
  {
    key: 'frequency',
    title: 'How often do you train?',
    description: 'Think about a typical week, not your busiest one.',
    options: [
      { value: 'one-two', label: '1–2 days a week', detail: 'A few sessions or just getting started.' },
      { value: 'three-four', label: '3–4 days a week', detail: 'Training is a regular part of my week.' },
      { value: 'five-plus', label: '5+ days a week', detail: 'I train on most days.' },
    ],
  },
  {
    key: 'focus',
    title: 'What could use more attention?',
    description: 'We’ll suggest one small habit to start with.',
    options: [
      { value: 'sleep', label: 'Sleep and rest', detail: 'Make it easier to get enough rest.' },
      { value: 'soreness', label: 'Post-workout soreness', detail: 'Notice how different sessions leave you feeling.' },
      { value: 'nutrition', label: 'Fueling and hydration', detail: 'Get more consistent about eating and drinking around training.' },
    ],
  },
] as const

export type Preferences = {
  [Q in (typeof questions)[number] as Q['key']]: Q['options'][number]['value']
}

export type MemberView = {
  firstName: string
  preferences: Preferences | null
}

export function parsePreferences(input: unknown): Preferences | null {
  if (!input || typeof input !== 'object') return null
  const values = input as Record<string, unknown>
  const goal = questions[0].options.find(option => option.value === values.goal)?.value
  const frequency = questions[1].options.find(option => option.value === values.frequency)?.value
  const focus = questions[2].options.find(option => option.value === values.focus)?.value
  return goal && frequency && focus ? { goal, frequency, focus } : null
}

export const starterHabits: Record<Preferences['focus'], { title: string; detail: string }> = {
  sleep: { title: 'Check in on your sleep', detail: 'After you wake up, jot down when you went to bed and how rested you feel. Look for patterns over the next week.' },
  soreness: { title: 'Notice how you feel the next day', detail: 'The morning after training, make a quick note of what feels sore and what you trained. Compare notes after similar sessions.' },
  nutrition: { title: 'Plan your post-workout fuel', detail: 'Before your next session, decide what you’ll eat afterward and put a bottle of water where you’ll remember it.' },
}

export const trainingCues: Record<Preferences['goal'], Record<Preferences['frequency'], string>> = {
  strength: {
    'one-two': 'Try your new habit around your next strength session. One repeatable check-in is enough to start.',
    'three-four': 'Try this after two lifting days this week and compare how you feel before your next session.',
    'five-plus': 'Start by comparing a heavy lifting day with a lighter day. Notice what changes when the workload changes.',
  },
  endurance: {
    'one-two': 'Pair this with your next run, ride, or other endurance session so it’s easy to remember.',
    'three-four': 'Try the habit after both an easy session and a longer one to see how each affects you.',
    'five-plus': 'Check in after one of your harder sessions and again after an easy day to compare how you feel.',
  },
  consistency: {
    'one-two': 'Attach the habit to the workout that’s easiest to keep on your calendar.',
    'three-four': 'Choose two regular training days and check in at the same point in your routine each time.',
    'five-plus': 'Pick two anchor days in your week. You don’t need to track every workout to notice patterns.',
  },
}
