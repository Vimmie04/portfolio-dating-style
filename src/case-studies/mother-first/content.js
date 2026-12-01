/**
 * Mother First case study: all the words on the page live here.
 * Source: Vimla's Figma presentation ("Figma Flow") and Foundations page in the Mother First file.
 * It may become a real product, so the page shows ONE flow, never the whole service
 * (no clinic side, pricing, Care Fund, campaigns or the full app). The full project is on Behance.
 */
export const motherFirst = {
  slug: 'mother-first',
  pageTitle: 'Mother First case study · Vimla Issar',
  kind: 'Maternal care · Service design',
  readTime: '5-minute read',
  behance: 'https://www.behance.net/gallery/259319171/Service-Design-Mother-First',
  title: 'Expecting more',
  subtitle:
    'Pregnancy happens every day, not just during appointments. A design research study and social venture reimagining maternal care in India.',
  facts: [
    ['Project', 'Design for Social Innovation, graduation project'],
    ['For', 'First-time mothers in India'],
    ['Platform', 'Mobile app'],
    ['Method', 'Service design'],
  ],

  sections: [
    { id: 'gap', label: 'The gap' },
    { id: 'research', label: 'What I learned' },
    { id: 'system', label: 'The system' },
    { id: 'users', label: 'Who it’s for' },
    { id: 'question', label: 'The question' },
    { id: 'idea', label: 'The idea' },
    { id: 'prototype', label: 'One flow' },
    { id: 'design-system', label: 'Design system' },
    { id: 'explore', label: 'Full project' },
  ],

  gap: {
    title: 'Pregnancy lasts 280 days. Scheduled care fits into 4 visits.',
    lede: 'First-time mothers often navigate pregnancy alone, with unanswered questions and limited guidance.',
    // [label, illustration key]
    between: [
      ['Symptoms', 'symptoms'],
      ['Medication', 'tablets'],
      ['Tests', 'tube'],
      ['Nutrition', 'plate'],
    ],
    note: 'Between appointments, women navigate the everyday realities of pregnancy: nutrition, medication, tests and countless decisions.',
    stats: [
      { value: '65.2%', text: 'of women in India had four or more antenatal check-ups.' },
      { value: '75.8% vs 61.4%', text: 'Urban vs rural women with four or more check-ups.' },
    ],
    statSource: 'NFHS-6 (2023–24)',
    pull: 'Nearly 1 in 3 mothers did not receive the minimum four antenatal visits in 2023–24.',
  },

  research: {
    title: 'Evidence first, then the people around her',
    lede: 'I mapped what’s already known, then compared what she lives through with what her doctor covers at each check-up.',
    methods: [
      { title: 'Evidence mapping', text: 'Research papers, NFHS-6, the National Health Mission, WHO guidance, articles and videos.' },
      { title: 'Structured interviews', text: 'With women, about what each trimester feels like.' },
      { title: 'Expert interviews', text: 'With doctors, about what happens at each check-up.' },
    ],
    quotes: [
      { text: 'There is so much to learn about pregnancy; it’s impossible to remember it all.', who: 'Participant · Obstetric-care study' },
      {
        text: 'During my entire pregnancy, I had questions about my safety and my child’s. I am very scared about any harm to my child. I do not want to harm my child unintentionally.',
        who: 'Expectant mother, India',
      },
    ],
  },

  system: {
    title: 'Many people support her pregnancy. But who connects the pieces?',
    points: [
      { title: 'Many touchpoints', text: 'Her care is spread across family, healthcare providers and institutions.' },
      { title: 'Different responsibilities', text: 'Each stakeholder addresses a part of her pregnancy journey.' },
      { title: 'The space in between', text: 'Everyday needs continue, even when formal healthcare interactions don’t.' },
    ],
  },

  users: {
    title: 'Four women. One journey. Four different realities.',
    lede: 'We grouped first-time mothers into four segments, named by how each one gets information and care.',
    // [name, what it means, illustration key]
    segments: [
      ['The Guided', 'Relies on the people around her: her ASHA worker, family and public clinics decide most steps.', 'guided'],
      ['The Over-informed', 'Reads everything: apps, Instagram, YouTube and family advice, but no single source matches her doctor’s plan.', 'over'],
      ['The Unseen', 'Falls through the gaps: few check-ups, and no one checking in on her between them.', 'unseen'],
      ['The Stretched', 'Juggles work, money and family, so her own care gets whatever time is left.', 'stretched'],
    ],
  },

  question: 'How might we ensure every woman’s pregnancy journey is connected, coordinated, and supported from conception through postpartum recovery?',

  idea: {
    title: 'Mother First turns every check-up into a plan she can live with',
    tagline: 'Care that puts her at the centre.',
    principle: 'Pregnancy, one step at a time.',
    channels: 'Beyond the app, Mother First reaches her on WhatsApp and by voice call, so it works on any phone.',
  },

  prototype: {
    title: 'One flow: asking between visits',
    lede: 'Questions don’t wait for the next check-up. This is the one flow I’m sharing here: how she asks one.',
    decisions: [
      { title: 'Urgent help comes first', text: 'Danger signs sit above every answer, one tap from the ambulance, 108.' },
      { title: 'It explains, it never diagnoses', text: 'Plain words, and every answer says what it’s based on: guidance reviewed against MoHFW.' },
      { title: 'Respect for family', text: 'Food beliefs are met with evidence, and if elders and the doctor disagree, it becomes a question for the next visit.' },
      { title: 'Listen, or save it', text: 'Answers can be read aloud, and any question can be saved for her next check-up.' },
    ],
  },

  system2: {
    title: 'Calm, light, one step at a time',
    lede:
      'A pregnancy companion should feel like a quiet, well-organised friend — not a hospital dashboard. Off-white paper and white cards, charcoal type, and a few muted accents. Every colour has one job, so the screen never shouts.',
    roles: [
      { name: 'Teal means act', text: 'Primary buttons, links, ‘now’ on timelines, the active tab. One primary action per screen.', colors: ['#4a7a7d', '#3a6669', '#e6efee'] },
      { name: 'Sage means done', text: 'Ticks, completed doses, support and positive panels.', colors: ['#7f9a86', '#4d6a56', '#e9f0ea'] },
      { name: 'Sand is a gentle note', text: 'The one daily insight. Never a warning.', colors: ['#c9b48f', '#75613f', '#f4efe6'] },
      { name: 'Red only for urgency', text: 'Urgent help and danger signs, routed to 108 or the doctor. Nowhere else.', colors: ['#b3261e', '#fbece9'] },
    ],
    neutrals: [
      ['Page', '#f8f7f4'],
      ['Card', '#ffffff'],
      ['Line', '#e8e6e1'],
      ['Ink 3', '#6a7174'],
      ['Ink 2', '#4d5457'],
      ['Ink', '#26292b'],
      ['Clay · the mark only', '#b88c70'],
    ],
    typeNote: 'Newsreader (a soft serif) only for greetings, titles and big numbers. Inter for everything you read and tap. Hindi uses Tiro Devanagari Hindi for titles and Mukta for text.',
    type: [
      { family: 'Newsreader', role: 'Titles and big numbers', sample: 'What’s on your mind?', className: 'mfp-type--serif' },
      { family: 'Inter', role: 'Everything you read and tap', sample: 'Ask about a symptom, a test, food, or something your doctor said.', className: 'mfp-type--sans' },
      { family: 'Tiro Devanagari Hindi', role: 'Hindi titles', sample: 'आपके लिए क्या मददगार होगा?', className: 'mfp-type--tiro', lang: 'hi' },
      { family: 'Mukta', role: 'Hindi text', sample: 'आपका बच्चा आपकी आवाज़ सुन सकता है।', className: 'mfp-type--mukta', lang: 'hi' },
    ],
    basics: [
      { name: 'Spacing', text: '4-pt rhythm. Screen gutter 20, cards pad 18–20, sections 32 apart.' },
      { name: 'Radius', text: 'Soft, consistent corners. Pills for buttons, chips and tags.' },
      { name: 'Elevation', text: 'Barely-there shadows. Hairline borders do most of the work.' },
    ],
    bilingual: 'Light by default, and every string ships in English and Hindi.',
  },

  explore: {
    title: 'See the full project',
    text: 'This page is the five-minute version. The full Mother First case study, from research to service design, is on Behance.',
    cta: 'Explore on Behance',
  },

  nextProfile: { label: 'Next profile', title: 'Team Forge', text: 'A gamified team app where approved work becomes a certificate.', to: '/work/team-forge' },
};
