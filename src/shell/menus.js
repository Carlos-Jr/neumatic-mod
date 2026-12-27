/* Simulador pneumático. Derivado do Picuino Pneumatic Simulator,
   Copyright © 2025 Carlos Félix Pardo Martín. Modificado por Carlos Dias Jr (2026).
   GPL-3.0-or-later: veja LICENSE. */
/* Menus da barra de título. */
import { computed } from 'vue';
import { useTheme } from '@/ui/index.js';
import { editor } from '@/editor/index.js';
import { EXAMPLE_GROUPS } from '@/examples/index.js';
import { i18n, t } from '@/i18n/index.js';
import { GROUPS, nameKey, SHORTCUTS } from './catalog.js';
import { dialog } from './dialogs.js';
import { isShown, resetLayout, togglePanel } from './layout.js';
import { viewMenu } from './viewMenu.js';

const item = (key, run, extra = {}) => ({ label: t(key), run, ...extra });
const open = url => () => window.open(url, '_blank', 'noopener');

function fileMenu() {
  return [
    item('fNew', () => editor.files.newSchema(), { icon: 'file-plus' }),
    item('fOpen', () => editor.files.open(), { icon: 'folder-open' }),
    { label: t('fSave'), icon: 'save', items: [
      item('fSaveStudent', () => editor.files.save('student'), { shortcut: 'Ctrl+S' }),
      item('fSaveTeacher', () => editor.files.save('teacher'), { icon: 'education' }),
    ] },
    item('fSavePNG', () => editor.files.savePNG(), { icon: 'download' }),
    { sep: true },
    item('fCompare', () => { dialog.open = 'compare'; }, { icon: 'split' }),
  ];
}

function editMenu() {
  const h = editor.history, any = editor.selection.list().length > 0;
  const tool = (key, name, icon, shortcut) => item(key, () => editor.tools.select(name),
    { icon, shortcut, checked: editor.tools.current === name || undefined });
  return [
    item('eUndo', () => h.undo(), { icon: 'undo', shortcut: 'Ctrl+Z', disabled: !h.undoCount }),
    item('eRedo', () => h.redo(), { icon: 'redo', shortcut: 'Ctrl+Y', disabled: !h.redoCount }),
    { sep: true },
    item('eCut', () => editor.clipboard.cut(), { shortcut: 'Ctrl+X', disabled: !any }),
    item('eCopy', () => editor.clipboard.copy(), { shortcut: 'Ctrl+C', disabled: !any }),
    item('ePaste', () => editor.clipboard.paste(), { shortcut: 'Ctrl+V', disabled: !editor.clipboard.count }),
    item('eSelectAll', () => editor.selection.all(), { shortcut: 'Ctrl+A' }),
    { sep: true },
    tool('eSelect', 'Select', 'cursor'),
    tool('eMove', 'Move', 'move', 'M'),
    tool('eFlip', 'Flip', 'flip'),
    item('eOptions', () => editor.properties.request(), { icon: 'settings', shortcut: 'O', checked: editor.properties.open || undefined }),
    tool('eDelete', 'Delete', 'trash', 'D'),
  ];
}

function drawMenu() {
  const entry = type => item(nameKey(type), () => editor.tools.draw(type), { shortcut: SHORTCUTS[type] });
  const [valves, aux, cylinders, other] = GROUPS;
  return [
    { label: t('valvesMenu'), items: valves.types.map(entry) },
    { label: t('auxValvesMenu'), items: aux.types.map(entry) },
    { label: t('cylinderMenu'), items: cylinders.types.map(entry) },
    { sep: true },
    ...other.types.map(entry),
  ];
}

function simulationMenu() {
  const sim = editor.simulation;
  return [
    item('sInit', () => sim.start(), { icon: 'play', shortcut: 'F9', disabled: sim.active }),
    item('sPause', () => sim.pause(), { icon: 'pause', shortcut: 'F9', disabled: !sim.active }),
    item('sStep', () => sim.step(), { icon: 'step', shortcut: 'S' }),
    item('sReset', () => sim.reset(), { icon: 'restart', shortcut: 'Shift+F9' }),
    { sep: true },
    item('sMotion', () => togglePanel('motion'), { icon: 'activity', checked: isShown('motion') || undefined }),
  ];
}

const examplesMenu = () => EXAMPLE_GROUPS.map(group => ({
  label: t(group.label),
  items: group.items.map(([key, file]) => item(key, () => editor.files.loadExample(file))),
}));

const helpMenu = () => [
  item('tutorialEn', open('https://www.picuino.com/en/mecan-neumatic-index.html'), { icon: 'book' }),
  item('tutorialEs', open('https://www.picuino.com/es/mecan-neumatic-index.html'), { icon: 'book' }),
  item('repoFork', open('https://github.com/Carlos-Jr'), { icon: 'link' }),
  { sep: true },
  item('fAbout', () => { dialog.open = 'about'; }, { icon: 'info' }),
];

export const menus = computed(() => {
  void editor.rev;
  void i18n.lang;
  const theme = useTheme();
  return [
    { id: 'file', label: t('fileMenu'), items: fileMenu() },
    { id: 'edit', label: t('editMenu'), items: editMenu() },
    { id: 'view', label: t('viewMenu'), items: viewMenu({ item, theme, isShown, togglePanel, resetLayout }) },
    { id: 'draw', label: t('drawMenu'), items: drawMenu() },
    { id: 'sim', label: t('simulateMenu'), items: simulationMenu() },
    { id: 'examples', label: t('examplesMenu'), items: examplesMenu() },
    { id: 'help', label: t('helpMenu'), items: helpMenu() },
  ];
});
