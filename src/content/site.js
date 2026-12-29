import procedures from './procedures.json';
import articles from './articles.json';

export { procedures, articles };

export const CONTACT = {
  phone: '+971 4 000 0000', // a placeholder number
  whatsapp: '97140000000', // digits only
  address: ['Al Wasl Road', 'Dubai'],
  hours: 'Sunday to Thursday, 9 to 6',
};

export const LINKS = [['/', 'Home'], ['/about', 'Care team'], ['/before-after', 'Before and after'], ['/advice', 'Advice'], ['/contact', 'Contact']];

export const TEAM = [
  { img: 'anaesthetist', name: 'Your anaesthetist', alt: 'A smiling woman with dark curly hair in teal scrubs', text: 'She checks your health before surgery and stays beside you until you wake.' },
  { img: 'nurse', name: 'Your nurse', alt: 'A nurse in a patterned cap laughing', text: 'She prepares you on the day, changes your dressings and answers your questions.' },
  { img: 'coordinator', name: 'Your coordinator', alt: 'A smiling woman in glasses and navy scrubs', text: 'She arranges your visits, prepares your papers and replies to your messages.' },
];

export const CASES = [
  { id: 'upper-eyelid', procedure: 'blepharoplasty', name: 'Upper eyelid surgery', note: 'The dotted line shows the scar, hidden in the fold of the lid', before: 'heavy upper lid that covers part of the eye', after: 'upper lid with a clear fold and an open eye' },
  { id: 'tummy', procedure: 'abdominoplasty-tummy-tuck', name: 'Tummy tuck', note: 'The dotted line shows the scar, low enough for underwear to cover', before: 'loose skin that folds over the lower tummy', after: 'flat tummy with a low scar' },
  { id: 'lower-eyelid', procedure: 'blepharoplasty', name: 'Lower eyelid surgery', note: 'Often done from inside the lid, with no visible scar', before: 'bag below the eye', after: 'smooth skin below the eye' },
];

export const DAY = [
  { img: 'arrive', alt: 'A nurse in navy scrubs with a clipboard outside the clinic', text: 'Your nurse meets you when you arrive' },
  { img: 'plan', alt: 'A doctor in glasses listening at her desk', text: 'Your surgeon goes through the plan with you again' },
  { img: 'theatre', alt: 'An operating team in blue gowns working together', text: 'The same team stays with you during surgery' },
  { img: 'rest', alt: 'A woman resting on a sofa with a cup', text: 'You rest at home, with our number to hand' },
  { img: 'check', alt: 'A doctor checking on a patient in a clinic gown', text: 'You come back so we can check how you are healing' },
];
