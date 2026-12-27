/* Biblioteca de interface. Só depende de `vue`.

     import UI from './ui/index.js';
     createApp(App).use(UI).mount('#app');                   // registra tudo
     import { UiButton, dialogs, toast } from './ui/index.js'; // ou um a um */
import './fonts/fonts.css';
import './styles/tokens.css';
import './styles/base.css';

import UiAlert from './components/UiAlert.vue';
import UiBadge from './components/UiBadge.vue';
import UiButton from './components/UiButton.vue';
import UiCard from './components/UiCard.vue';
import UiCheckbox from './components/UiCheckbox.vue';
import UiCombobox from './components/UiCombobox.vue';
import UiDialog from './components/UiDialog.vue';
import UiDialogHost from './components/UiDialogHost.vue';
import UiDock from './components/UiDock.vue';
import UiDockMenu from './components/UiDockMenu.vue';
import UiDockPanel from './components/UiDockPanel.vue';
import UiDockTabs from './components/UiDockTabs.vue';
import UiDocTabs from './components/UiDocTabs.vue';
import UiField from './components/UiField.vue';
import UiHoldButton from './components/UiHoldButton.vue';
import UiIcon from './components/UiIcon.vue';
import UiIconButton from './components/UiIconButton.vue';
import UiInput from './components/UiInput.vue';
import UiKbd from './components/UiKbd.vue';
import UiLed from './components/UiLed.vue';
import UiMenu from './components/UiMenu.vue';
import UiMenuBar from './components/UiMenuBar.vue';
import UiNumber from './components/UiNumber.vue';
import UiPopupMenu from './components/UiPopupMenu.vue';
import UiProgress from './components/UiProgress.vue';
import UiRadioGroup from './components/UiRadioGroup.vue';
import UiSegmented from './components/UiSegmented.vue';
import UiSelect from './components/UiSelect.vue';
import UiSlider from './components/UiSlider.vue';
import UiSwitch from './components/UiSwitch.vue';
import UiTable from './components/UiTable.vue';
import UiTabs from './components/UiTabs.vue';
import UiThemeSwitch from './components/UiThemeSwitch.vue';
import UiToastHost from './components/UiToastHost.vue';
import UiToolButton from './components/UiToolButton.vue';
import UiToolGroup from './components/UiToolGroup.vue';
import UiToolSep from './components/UiToolSep.vue';
import UiToolbar from './components/UiToolbar.vue';
import UiWindow from './components/UiWindow.vue';
import { initTheme } from './theme.js';

const components = {
  UiAlert, UiBadge, UiButton, UiCard, UiCheckbox, UiCombobox, UiDialog, UiDialogHost, UiDock, UiDockMenu, UiDockPanel,
  UiDockTabs, UiDocTabs, UiField, UiHoldButton, UiIcon, UiIconButton, UiInput, UiKbd, UiLed, UiMenu, UiMenuBar, UiNumber,
  UiPopupMenu, UiProgress, UiRadioGroup, UiSegmented, UiSelect, UiSlider, UiSwitch, UiTable, UiTabs, UiThemeSwitch,
  UiToastHost, UiToolButton, UiToolGroup, UiToolSep, UiToolbar, UiWindow,
};

export {
  UiAlert, UiBadge, UiButton, UiCard, UiCheckbox, UiCombobox, UiDialog, UiDialogHost, UiDock, UiDockMenu, UiDockPanel,
  UiDockTabs, UiDocTabs, UiField, UiHoldButton, UiIcon, UiIconButton, UiInput, UiKbd, UiLed, UiMenu, UiMenuBar, UiNumber,
  UiPopupMenu, UiProgress, UiRadioGroup, UiSegmented, UiSelect, UiSlider, UiSwitch, UiTable, UiTabs, UiThemeSwitch,
  UiToastHost, UiToolButton, UiToolGroup, UiToolSep, UiToolbar, UiWindow,
};
export { hasOpenDialog } from './components/UiDialog.vue';
export { COLORS, tint } from './color.js';
export { dialogs } from './dialogs.js';
export { toast } from './toast.js';
export { THEME_MODES, initTheme, useTheme } from './theme.js';
export { dragGesture } from './drag.js';
export { ICONS, registerIcons } from './icons.js';
export {
  DOCK_SIDES, activeIn, createDockLayout, dockPanel, hidePanel, isTabbed, loadDockLayout, panelsIn, saveDockLayout,
  tabify, togglePanel,
} from './dock.js';

export default {
  install(app, { theme } = {}) {
    for (const [name, component] of Object.entries(components)) app.component(name, component);
    initTheme(theme || {});
  },
};
