interface Source {
  title: string
  href: string
}

interface Injury {
  id: string
  name: string
  trigger: string
  mechanism: string
  firstSteps: string
  seekCare: string
  recovery: string
  returnToPlay: string
  sources: Source[]
}

export const injuries = [
  {
    id: 'ankle',
    name: 'Ankle sprain',
    trigger: 'Rolled ankle on a landing',
    mechanism:
      'The ankle can roll inward when you land on another player’s shoe or make a sharp cut. Pain, swelling, and bruising can also occur with a fracture.',
    firstSteps:
      'Stop playing and protect the ankle. Elevation, light compression, and a cold pack wrapped in a towel can help with pain and swelling. Avoid painful weight-bearing.',
    seekCare:
      'Get urgent assessment if you cannot walk or put weight on the foot, or if pain or swelling is severe. Get checked if the ankle is repeatedly giving way or isn’t improving.',
    recovery:
      'Once a sprain has been assessed, gradually restore comfortable movement and weight-bearing as advised. Rehab often includes ankle strength, calf strength, and single-leg balance work.',
    returnToPlay:
      'Progress from walking to jogging, jumping, and cutting. Build up to full practice once you can do those movements with good control and without pain, swelling, or giving way. Ask whether a brace or tape would help prevent another sprain.',
    sources: [
      {
        title: 'AAOS · Sprained ankle',
        href: 'https://www.orthoinfo.org/bodypart/foot-ankle/sprained-ankle/',
      },
      {
        title: 'AAP · Basketball injuries',
        href: 'https://www.healthychildren.org/English/healthy-living/sports/pages/Basketball-and-Volleyball.aspx',
      },
    ],
  },
  {
    id: 'finger',
    name: 'Jammed finger',
    trigger: 'Ball hit the fingertip',
    mechanism:
      'A pass or rebound can force a finger joint backward or sideways. A sprain, fracture, dislocation, or tendon injury may look similar at first.',
    firstSteps:
      'Stop playing, remove any rings before swelling increases, and raise the hand. Use a wrapped cold pack for comfort. Leave a crooked finger in place while getting help.',
    seekCare:
      'Go to emergency care if the finger is crooked, blue, numb, or has an open wound with visible bone. Get it checked promptly if you cannot fully bend or straighten it, or if pain and swelling are significant.',
    recovery:
      'A clinician can check whether you need an X-ray, a splint, or buddy tape. Start gentle movement when advised to reduce stiffness and restore grip.',
    returnToPlay:
      'Ask when it is safe to return to ball handling or contact. Start with light catching and dribbling once movement and grip are comfortable and you have any protection recommended by your clinician.',
    sources: [
      {
        title: 'AAOS · Finger sprains',
        href: 'https://www.orthoinfo.org/bodypart/hand-wrist/sprained-finger/',
      },
      {
        title: 'NHS · Broken finger or thumb',
        href: 'https://www.nhs.uk/conditions/broken-finger/',
      },
    ],
  },
  {
    id: 'knee',
    name: 'Sudden knee injury',
    trigger: 'Twist, bad landing, or collision',
    mechanism:
      'A planted-foot pivot, awkward landing, or collision can injure the knee. A pop, swelling, locking, or a feeling that the knee gives way can occur with ligament or cartilage injuries.',
    firstSteps:
      'Stop playing and protect the knee. Use support if walking hurts or feels unstable. Elevation and a wrapped cold pack may ease symptoms while you arrange an assessment. Avoid testing the knee with jumps or pivots.',
    seekCare:
      'Get prompt medical assessment after a pop with swelling, locking, giving way, or an inability to fully straighten the knee. Seek urgent care if you cannot bear weight.',
    recovery:
      'Treatment depends on the injury. A clinician or physiotherapist can guide work on motion, strength, and balance. Some injuries need a brace or surgery.',
    returnToPlay:
      'Get clearance before returning to pivoting sports after a significant knee injury. Your clinician can test strength, movement control, and readiness for landing and cutting.',
    sources: [
      {
        title: 'AAP · ACL injuries',
        href: 'https://www.aap.org/globalassets/publications/coya/acl-injuries.1.0.pdf',
      },
      {
        title: 'AAOS · Meniscus tears',
        href: 'https://www.orthoinfo.org/bodypart/kneelower-leg/meniscus-tears/',
      },
      {
        title: 'AAOS · ACL treatment and return to sport',
        href: 'https://www.orthoinfo.org/bodypart/kneelower-leg/acl-injury-does-it-require-surgery/',
      },
    ],
  },
  {
    id: 'jumper',
    name: 'Jumper’s knee',
    trigger: 'Gradual pain below the kneecap',
    mechanism:
      'Repeated jumping and landing can overload the patellar tendon just below the kneecap. Discomfort tends to build with activity rather than starting with a single twist or collision.',
    firstSteps:
      'Reduce the number and intensity of jumps, sprints, and drills that aggravate the pain. Keep comfortable activities in your routine if they don’t worsen symptoms.',
    seekCare:
      'Arrange an assessment if pain keeps returning or affects normal activity. A sudden pop, major swelling, or inability to straighten the knee after an injury calls for prompt medical assessment.',
    recovery:
      'A common approach is to manage training load while gradually strengthening the quadriceps and loading the tendon. A physiotherapist can help match the exercises and progression to your symptoms.',
    returnToPlay:
      'Reintroduce jumping and landing drills before full practice. Increase load in stages and check how the knee feels during activity and the next day. Back off if symptoms worsen.',
    sources: [
      {
        title: 'Journal of Athletic Training · Patellar tendinopathy',
        href: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC9528703/',
      },
      {
        title: 'BJSM · Progressive tendon-loading trial',
        href: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC8070614/',
      },
      {
        title: 'AAOS · Patellar tendon tears',
        href: 'https://www.orthoinfo.org/diseases--conditions/patellar-tendon-tear/',
      },
    ],
  },
  {
    id: 'concussion',
    name: 'Possible concussion',
    trigger: 'Head hit or hard collision',
    mechanism:
      'A fall, elbow, or collision can jolt the brain. Headache, dizziness, nausea, or feeling foggy can develop right away or later. A concussion can occur without passing out.',
    firstSteps:
      'Stop playing immediately and get assessed by a healthcare provider. Tell a coach, teammate, or trusted adult. Stay out of sports for the rest of the day, even if you feel better.',
    seekCare:
      'Call local emergency services after a head injury with a worsening headache, repeated vomiting, a seizure, weakness, slurred speech, increasing confusion, or trouble waking.',
    recovery:
      'Follow your healthcare provider’s plan. With their guidance, ease back into everyday activities and light movement as tolerated. Avoid activities where another hit to the head could occur.',
    returnToPlay:
      'Return only with healthcare provider approval. The CDC’s supervised progression usually takes at least 24 hours per step. Stop and contact your provider if symptoms return.',
    sources: [
      {
        title: 'CDC · Responding to a sports-related concussion',
        href: 'https://www.cdc.gov/heads-up/response/',
      },
      {
        title: 'CDC · Concussion danger signs',
        href: 'https://www.cdc.gov/heads-up/signs-symptoms/index.html',
      },
      {
        title: 'CDC · Six-step return to sports',
        href: 'https://www.cdc.gov/heads-up/guidelines/returning-to-sports.html',
      },
    ],
  },
  {
    id: 'achilles',
    name: 'Possible Achilles tear',
    trigger: 'Sudden pop behind the heel',
    mechanism:
      'Pushing off, accelerating, or jumping can tear the Achilles tendon. Players may feel a snap or a kick at the back of the ankle and have trouble pushing off.',
    firstSteps:
      'Stop playing, keep weight off the leg, and arrange urgent assessment. Avoid stretching or testing the tendon before a clinician examines it.',
    seekCare:
      'Get medical care right away after a sudden pop near the heel or new difficulty pushing off. Being able to walk does not rule out a tear.',
    recovery:
      'Treatment may involve a boot or cast, with or without surgery. Follow the prescribed limits on movement and weight-bearing, then rebuild motion and calf strength through supervised rehab.',
    returnToPlay:
      'Return to running, jumping, and cutting only when your treating team clears you. Timing depends on tendon healing and how well you regain strength and push-off control.',
    sources: [
      {
        title: 'AAOS · Achilles tendon rupture',
        href: 'https://www.orthoinfo.org/bodypart/foot-ankle/achilles-tendon-rupture-tear/',
      },
      {
        title: 'Mayo Clinic · Achilles rupture symptoms',
        href: 'https://www.mayoclinic.org/diseases-conditions/achilles-tendon-rupture/symptoms-causes/syc-20353234',
      },
      {
        title: 'AOSSM · Immediate care and rehab',
        href: 'https://www.sportsmed.org/uploads/main/files/general/Resources/STOP-Tip-Sheets/Injury-Specific/2022__Achilles-Tendon.pdf',
      },
    ],
  },
] as const satisfies readonly Injury[]
