const UmbrellaFallback = {
  subjects: [
    { id: 'design', name: 'Design' },
    { id: 'tech', name: 'Technology' },
    { id: 'math', name: 'Mathematics' },
    { id: 'lang', name: 'Languages' },
  ],

  courses: [
    { id: 'c1', subjectName: 'Design', name: 'Inclusive Design Foundations', description: 'Build interfaces that welcome every ability, from motor to cognitive needs.', imageUrl: null },
    { id: 'c2', subjectName: 'Technology', name: 'Accessible Web Development', description: 'Semantic HTML, ARIA and keyboard-first patterns for real products.', imageUrl: null },
    { id: 'c3', subjectName: 'Mathematics', name: 'Linear Algebra, Visually', description: 'Vectors and matrices explained with audio description and high contrast.', imageUrl: null },
    { id: 'c4', subjectName: 'Languages', name: 'Sign Language Essentials', description: 'Start communicating in sign language with guided video lessons.', imageUrl: null },
    { id: 'c5', subjectName: 'Technology', name: 'Assistive Technology 101', description: 'How screen readers, switches and eye tracking reshape learning.', imageUrl: null },
    { id: 'c6', subjectName: 'Design', name: 'Color & Contrast Science', description: 'Design palettes that work for color vision deficiencies.', imageUrl: null },
  ],

  enrolled: ['c1', 'c2', 'c3'],

  agenda: [
    { id: 'a1', time: '09:00', title: 'Inclusive Design · Live studio', location: 'Room Aurora · Online', state: 'past' },
    { id: 'a2', time: '11:30', title: 'Accessible Web · Lab session', location: 'Lab 2 · Hands-on', state: 'now' },
    { id: 'a3', time: '14:00', title: 'Mentoring with Prof. Turing', location: 'Quiet Room · 1:1', state: 'upcoming' },
    { id: 'a4', time: '16:30', title: 'Study group · Linear Algebra', location: 'Commons · Peer led', state: 'upcoming' },
  ],

  tutorReplies: [
    'Ótima pergunta. Vou dividir em passos pequenos e calmos para ficar fácil de acompanhar.',
    'Aqui vai um plano focado: comece com um bloco de 20 minutos, faça uma pausa curta e depois revise o que se destacou.',
    'Pense como um guarda-chuva: uma ideia no topo sustenta as menores embaixo. Quer que eu organize isso para você?',
    'Você está indo bem. Prefere um resumo visual ou uma recapitulação em áudio agora?',
  ],
};

const UmbrellaStatic = {
  tutorSuggestions: [
    'Explique isso com palavras mais simples',
    'Resuma minha última aula',
    'Monte um plano de estudo focado',
    'Como funcionam os leitores de tela?',
  ],
  subjectTones: {
    Design: '#153e90',
    Technology: '#0b4f4a',
    Mathematics: '#4c74c9',
    Languages: '#0d2f7a',
    default: '#153e90',
  },
};
