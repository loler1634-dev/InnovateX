
import type { Sound, Resource } from './types';

export const AMBIENT_SOUNDS: Sound[] = [
  { id: 'rain', name: 'Rain', icon: '🌧️' },
  { id: 'forest', name: 'Forest', icon: '🌲' },
  { id: 'cafe', name: 'Cafe', icon: '☕' },
  { id: 'lofi', name: 'Lofi Beats', icon: '🎵' },
  { id: 'waves', name: 'Ocean Waves', icon: '🌊' },
  { id: 'fireplace', name: 'Fireplace', icon: '🔥' },
];

export const EDUCATIONAL_RESOURCES: Resource[] = [
    {
        grade: 'NCERT Textbooks',
        links: [
            { name: 'Class 6-12 Books', url: 'https://ncert.nic.in/textbook.php' },
        ]
    },
    {
        grade: 'Student Support Materials',
        links: [
            { name: 'CBSE Academic', url: 'https://www.cbseacademic.nic.in/ssm.html' },
            { name: 'DIKSHA Platform', url: 'https://diksha.gov.in/' },
        ]
    }
];
