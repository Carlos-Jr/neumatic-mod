/* Exemplos embutidos no programa, para funcionarem sem servidor. */
const texts = import.meta.glob('./*.txt', { query: '?raw', import: 'default', eager: true });

export const exampleText = name => texts['./' + name] || '';

/* Menu de exemplos, na ordem do original. */
export const EXAMPLE_GROUPS = [
  { label: 'singleMenu', items: [['eSingle01', 'single-22.txt'], ['eSingle02', 'single-32.txt'], ['eSingle03', 'single-32-auto.txt'],
    ['eSingle04', 'single-32-and.txt'], ['eSingle05', 'single-32-or.txt'], ['eSingle06', 'single-32-x2.txt']] },
  { label: 'doubleMenu', items: [['eDouble01', 'double-32-manual.txt'], ['eDouble02', 'double-52-manual.txt'],
    ['eDouble03', 'double-52-piloted.txt'], ['eDouble04', 'double-52-auto.txt']] },
  { label: 'multipleMenu', items: [['eMulti01', 'multi-abab.txt'], ['eMulti02', 'multi-abba.txt']] },
];
