// SHA256 (Inhalt ab Zeile 2, d.h. dieser Datei ohne diese erste Zeile): 25c5e2f1d9cebbe55d614927cdca47649e6c3790b456a11a6e16857262758ee4
/**
 * zigbee2mqtt-manager-card
 * -------------------------
 * Custom Lovelace card for the zigbee2mqtt_manager Home Assistant integration.
 *
 * Verwaltet Zigbee2MQTT direkt im Dashboard, ohne die Z2M-Weboberfläche. Aufbau
 * und Design folgen bewusst der fritzbox-anrufe-card (gleiche Kopfzeile mit
 * Icon-Kategorien, Zeilenliste, Detail-Popup, Akkordeon-Abschnitte, grafischer
 * Karten-Editor mit auf-/zuklappbaren Gruppen und frei einstellbaren Farben):
 *
 *   Geräte      - Liste aller Geräte mit Erreichbarkeit, Signal, Batterie
 *   Batterie    - batteriebetriebene Geräte, niedrigster Ladestand zuerst
 *   Updates     - OTA-Firmware: prüfen, einzeln oder nacheinander installieren
 *   Gruppen     - anlegen, umbenennen, Mitglieder verwalten
 *   Bindings    - Übersicht und Lösen von Gerät-zu-Gerät-Verknüpfungen
 *   Bridge      - Status, App-Version (mit Update-Hinweis), Pairing, Optionen, Neustart, Ereignisprotokoll
 *
 * Jede Kategorie ist einzeln ein-/ausblendbar (show_* im Editor bzw. YAML).
 * Geräte, Batterie und Updates lassen sich nach Hersteller oder Geräteklasse gruppieren
 * (Akkordeon) und über einen einklappbaren Filter-Bereich eingrenzen (seit 1.1.0).
 * Tippt man auf ein Gerät, öffnet sich ein Popup mit Akkordeon-Abschnitten:
 * Info, Funktionen (alle Expose-Funktionen mit aktuellem Wert), Umbenennen
 * (inkl. betroffener Entitäten), Geräteoptionen (Formular aus dem Z2M-Schema),
 * Firmware, Bindings, Gruppen und Entfernen. Schreibbare Schalter unter "Funktionen"
 * lassen sich direkt umlegen; die Entitäts-Namen lassen sich in die Zwischenablage kopieren.
 *
 * Mehrere Zigbee2MQTT-Instanzen (z. B. drei Sticks): Gibt es mehr als eine und
 * ist weder `entry_id` noch `base_topic` gesetzt, erscheint oben in der Karte
 * ein Umschalter. Mit `entry_id`/`base_topic` lässt sich eine Karte fest an eine
 * Instanz binden (z. B. eine Karte je Stick).
 *
 * Seit 1.2.1: Entitäten und das Gerät lassen sich per Link in Home Assistant öffnen, ein Knopf
 * "Netzwerk" führt zur Zigbee2MQTT-Netzwerkkarte, und Geräte, die aus der Z2M-Liste verschwinden,
 * bleiben ausgegraut als "fehlt" sichtbar (bis sie zurückkommen oder vergessen werden).
 *
 * Seit 1.3.0: Der Reiter "Netzwerk" zeigt die Zigbee-Topologie selbst (Coordinator, Router,
 * Endgeräte als Wolken) und darunter je Router ein Akkordeon mit seinen Verbindungen. Geräte lassen
 * sich im Popup auf "Offline ignorieren" setzen (z. B. Lampen hinter einem Wandschalter).
 *
 * Alle schreibenden Aktionen laufen über die Integration und sind dort auf
 * Administratoren beschränkt. Mit `read_only: true` blendet die Karte alle
 * Bedienelemente zum Ändern aus (z. B. für Wandtablets).
 *
 * Farben (Editor-Gruppe "Farben", color_* Schlüssel) akzeptieren Hex, rgb(),
 * hsl() oder var(--...) und fallen bei leerem Wert auf die Theme-Farben zurück.
 * Die Symbolfarbe jeder Kategorie (color_icon_*) färbt Tab-Symbol und die
 * Zeilen-Symbole der Kategorie; ist `color_row_icon` gesetzt, gewinnt diese.
 *
 * Kartentyp: custom:zigbee2mqtt-manager-card
 */

const CARD_VERSION = "1.6.2";

// Logo als Symbol "zmm:logo": eigener Symbolsatz für Home Assistant (nutzbar in jedem ha-icon,
// Symbolauswahl, Dashboards, Skripten). Der Satz "mdi:" selbst ist fest in Home Assistant eingebaut
// und lässt sich von Integrationen nicht erweitern.
const ZMM_LOGO_PATH = "M10.85 23.95C4.27 23.28 -0.56 17.45 0.05 10.92C0.76 3.23 8.42 -1.8 15.75 0.61C21.56 2.52 24.96 8.44 23.74 14.48C22.82 18.97 19.17 22.69 14.69 23.69C13.54 23.95 11.92 24.06 10.85 23.95ZM13.69 23.18C18.32 22.47 22.02 19.09 23.08 14.6C23.51 12.75 23.47 10.73 22.94 8.93C21.7 4.65 18.12 1.55 13.64 0.86C12.89 0.74 11.2 0.74 10.45 0.86C6.32 1.49 2.97 4.14 1.45 7.97C0.93 9.29 0.73 10.39 0.73 12C0.73 13.33 0.77 13.73 1.05 14.84C2.21 19.36 6.15 22.74 10.88 23.25C11.45 23.31 13.1 23.27 13.69 23.18ZM10.73 22.54C8.49 22.27 6.26 21.18 4.61 19.55C2 16.99 0.91 13.29 1.69 9.66C1.99 8.29 3.01 6.13 3.49 5.85C3.72 5.72 5.41 5.51 7.83 5.31C8.97 5.22 15.16 5.16 15.25 5.24C15.28 5.28 15.21 5.38 15 5.61C14.74 5.88 11.16 9.62 6.84 14.11C4.76 16.27 4.73 16.31 4.77 16.61C4.9 17.76 5.65 18.6 6.92 19.04C7.65 19.28 8.51 19.38 10.83 19.46C13 19.53 14.68 19.46 17.74 19.17C20.13 18.95 19.99 18.96 19.93 19.06C19.85 19.21 18.93 20.08 18.48 20.43C17.15 21.45 15.61 22.14 13.9 22.46C13.31 22.57 11.38 22.62 10.73 22.54ZM8.86 18.36C8.86 18.27 9.13 17.98 13.24 13.73C17.87 8.95 17.76 9.06 18.35 8.44C19.52 7.2 19.5 7.23 19.29 6.57C19.02 5.76 18.58 5.26 17.84 4.9C16.66 4.33 15.6 4.2 11.98 4.2C9.44 4.2 8.3 4.25 6.07 4.46C5.25 4.53 4.56 4.59 4.53 4.59C4.44 4.59 5.13 3.93 5.58 3.59C7.47 2.16 9.4 1.48 11.74 1.42C14.72 1.35 17.29 2.34 19.39 4.37C21.92 6.82 23.05 10.18 22.52 13.71C22.3 15.2 21.26 17.66 20.8 17.81C20.46 17.91 18.47 18.14 16.12 18.33C15.02 18.42 8.86 18.45 8.86 18.36Z";
try {
  const zmmGetIcon = async (name) => ({ path: name === "logo" ? ZMM_LOGO_PATH : "", viewBox: "0 0 24 24" });
  window.customIconsets = window.customIconsets || {};
  if (!window.customIconsets.zmm) window.customIconsets.zmm = zmmGetIcon;
  window.customIcons = window.customIcons || {};
  if (!window.customIcons.zmm) window.customIcons.zmm = { getIcon: zmmGetIcon, getIconList: async () => [{ name: "logo" }] };
} catch (_e) {
  /* Symbole sind optional */
}

// Eigene Gerätebilder (experimentell): nur geprüfte data-Adressen werden angezeigt
const SAFE_IMG_RE = /^data:image\/(?:jpeg|png|webp);base64,[A-Za-z0-9+/]+={0,2}$/;
const IMG_FULL_MAX = 640;
const IMG_THUMB_MAX = 160;
const IMG_FULL_BYTES = 280000;
const IMG_THUMB_BYTES = 36000;
const IMG_SOURCE_MAX = 30 * 1024 * 1024;

async function loadImageSource(blob) {
  if (window.createImageBitmap) {
    try {
      return await createImageBitmap(blob, { imageOrientation: "from-image" });
    } catch (_e) {
      /* Fallback über <img> */
    }
  }
  return await new Promise((resolve, reject) => {
    const url = URL.createObjectURL(blob);
    const img = new Image();
    img.onload = () => {
      URL.revokeObjectURL(url);
      resolve(img);
    };
    img.onerror = () => {
      URL.revokeObjectURL(url);
      reject(new Error("image"));
    };
    img.src = url;
  });
}

// Skaliert auf höchstens maxSide Pixel (ohne Vergrößern) und kodiert als JPEG auf weißem Grund.
// Wird das Ergebnis zu groß, sinkt erst die Qualität, dann die Größe.
function renderJpeg(src, sw, sh, maxSide, maxBytes) {
  let scale = Math.min(1, maxSide / Math.max(sw, sh));
  for (let attempt = 0; attempt < 6; attempt += 1) {
    const w = Math.max(1, Math.round(sw * scale));
    const h = Math.max(1, Math.round(sh * scale));
    const canvas = document.createElement("canvas");
    canvas.width = w;
    canvas.height = h;
    const ctx = canvas.getContext("2d");
    ctx.fillStyle = "#fff";
    ctx.fillRect(0, 0, w, h);
    ctx.drawImage(src, 0, 0, w, h);
    for (const q of [0.85, 0.72, 0.6, 0.48]) {
      const url = canvas.toDataURL("image/jpeg", q);
      if (url.startsWith("data:image/jpeg;base64,") && (url.length - 23) * 0.75 <= maxBytes) return url;
    }
    scale *= 0.8;
  }
  throw new Error("too_large");
}

async function scaleImage(blob) {
  const src = await loadImageSource(blob);
  const sw = src.naturalWidth || src.width;
  const sh = src.naturalHeight || src.height;
  if (!sw || !sh) throw new Error("empty");
  const full = renderJpeg(src, sw, sh, IMG_FULL_MAX, IMG_FULL_BYTES);
  const thumb = renderJpeg(src, sw, sh, IMG_THUMB_MAX, IMG_THUMB_BYTES);
  if (typeof src.close === "function") src.close();
  return { full, thumb };
}
// Datengetriebenes Neuzeichnen höchstens alle 2 s (Bedienaktionen zeichnen sofort)
const RENDER_MIN_MS = 2000;
// Zoom der Netzwerkzeichnung (Faktor; 1 = Originalgröße)
const NET_ZOOM_MIN = 0.15, NET_ZOOM_MAX = 3, NET_ZOOM_KEY = "zigbee2mqtt_manager_net_zoom";
const RELEASES_URL = "https://github.com/Meine-smarte-Welt/zigbee2mqtt_manager/releases";

const TAB_ORDER = ["devices", "battery", "updates", "groups", "bindings", "network", "statistics", "bridge"];

const TAB_META = {
  devices: { icon: "mdi:zigbee", label: "tab_devices" },
  battery: { icon: "mdi:battery-70", label: "tab_battery" },
  updates: { icon: "mdi:update", label: "tab_updates" },
  groups: { icon: "mdi:group", label: "tab_groups" },
  bindings: { icon: "mdi:link-variant", label: "tab_bindings" },
  network: { icon: "mdi:graph-outline", label: "network" },
  bridge: { icon: "mdi:cog", label: "tab_bridge" },
  statistics: { icon: "mdi:chart-box-outline", label: "tab_statistics" },
};

const CATEGORY_ICON_COLOR_KEYS = Object.fromEntries(TAB_ORDER.map((k) => [k, `color_icon_${k}`]));

const SORT_OPTIONS = [
  { value: "name_asc", label: "sort_name_asc" },
  { value: "name_desc", label: "sort_name_desc" },
  { value: "battery_asc", label: "sort_battery_asc" },
  { value: "lqi_asc", label: "sort_lqi_asc" },
  { value: "last_seen_desc", label: "sort_last_seen_desc" },
  { value: "last_seen_asc", label: "sort_last_seen_asc" },
  { value: "ota", label: "sort_ota" },
];
const DEFAULT_SORT = "name_asc";
const TAB_DEFAULT_SORT = { battery: "battery_asc", updates: "ota" };

const OTA_ORDER = { updating: 0, available: 1, scheduled: 2, idle: 3 };

// --- Gruppieren und Filtern (seit 1.1.0) ---------------------------------------
// Tabs mit Geräteliste, auf die Gruppierung und Filter wirken.
const FILTER_TABS = ["devices", "battery", "updates"];
const GROUP_BY_OPTIONS = [
  { value: "none", label: "group_none" },
  { value: "vendor", label: "group_vendor" },
  { value: "class", label: "group_class" },
  { value: "area", label: "group_area" },
];
// Die Klasse leitet das Backend aus den Expose-Funktionen ab (Reihenfolge = Anzeige).
const DEVICE_CLASSES = ["light", "switch", "climate", "cover", "lock", "fan", "remote", "sensor", "other"];
const CLASS_ICON = {
  light: "mdi:lightbulb-outline",
  switch: "mdi:power-socket-eu",
  climate: "mdi:thermostat",
  cover: "mdi:window-shutter",
  lock: "mdi:lock-outline",
  fan: "mdi:fan",
  remote: "mdi:remote",
  sensor: "mdi:eye-outline",
  other: "mdi:help-circle-outline",
};
const UNKNOWN_VENDOR = "__unknown__";
// Feste Filter (Auswahl: Wert -> Textschlüssel). Hersteller und Klasse werden aus den Daten gebildet.
const FILTER_FIELDS = [
  { key: "status", label: "flt_status", options: [["online", "flt_online"], ["offline", "flt_offline"], ["lost", "flt_lost"], ["stale", "flt_stale"], ["disabled", "flt_disabled"], ["ignored", "flt_ignored"], ["missing", "flt_missing"]] },
  {
    key: "power",
    label: "flt_power",
    options: [["battery", "flt_battery_only"], ["mains", "flt_mains_only"], ["low", "flt_battery_low"]],
  },
  {
    key: "signal",
    label: "flt_signal",
    options: [["good", "flt_sig_good"], ["mid", "flt_sig_mid"], ["weak", "flt_sig_weak"]],
  },
  { key: "role", label: "flt_role", options: [["Router", "type_Router"], ["EndDevice", "type_EndDevice"]] },
  { key: "firmware", label: "flt_firmware", options: [["available", "flt_fw_available"]] },
  { key: "seen", label: "flt_seen", options: [["24h", "flt_seen_24h"], ["7d", "flt_seen_7d"]] },
  { key: "membership", label: "flt_membership", options: [["none", "flt_no_group"]] },
];
const FILTER_KEYS = [...FILTER_FIELDS.map((f) => f.key), "vendor", "class"];

const DEVICE_ICON = {
  Router: "mdi:router-wireless",
  EndDevice: "mdi:chip",
  Coordinator: "mdi:access-point-network",
};

// Geräte-Bilder aus der Zigbee2MQTT-Dokumentation (dieselbe Quelle wie das Z2M-Frontend).
const IMAGE_BASE = "https://www.zigbee2mqtt.io/images/devices/";
// Ab dieser Zeit ohne Nachricht gilt ein Gerät ohne Z2M-Verfügbarkeit als "lange nicht gehört"
// (entspricht dem Standard-Timeout von Z2M für Batteriegeräte: 25 Stunden).
const STALE_AFTER_MS = 25 * 3600 * 1000;

// Dateiname des Bildes: genau wie im Z2M-Frontend werden ":", Leerzeichen und "/" zu "-"
// (Modell "SP 120" -> "SP-120.png"; ohne diese Ersetzung fehlten z. B. Bilder von innr-Steckdosen).
function imageSlug(model) {
  return String(model).replace(/:|\s|\//g, "-");
}

function deviceImageUrl(d) {
  const custom = typeof d.icon === "string" ? d.icon.trim() : "";
  if (/^https?:\/\//i.test(custom)) return custom;
  // Bild, das Zigbee2MQTT selbst für das Gerät meldet (definition.icon)
  const fromZ2m = typeof d.icon_url === "string" ? d.icon_url.trim() : "";
  if (/^https:\/\//i.test(fromZ2m)) return fromZ2m;
  if (!d.image_model) return "";
  return `${IMAGE_BASE}${encodeURIComponent(imageSlug(d.image_model))}.png`;
}

// Nur http(s)-Adressen oder Pfade in Home Assistant ("/…") dürfen Ziel eines Knopfes sein
function safeLink(value) {
  const text = String(value || "").trim();
  if (!text || text.length > 500 || /[\s"'<>`\\]/.test(text)) return "";
  if (/^https?:\/\//i.test(text)) return text;
  return text.startsWith("/") && !text.startsWith("//") ? text : "";
}

// --- Konfigurierbare Farben ---------------------------------------------
//
// Jede Farbgruppe entspricht einer CSS-Custom-Property, die _colorVars() pro
// Karteninstanz setzt. Leer/ungültig = fester Theme-Farbwert (fallback).
const COLOR_CONFIG_KEYS = {
  tab_active: { cssVar: "--zmm-color-tab-active", fallback: "var(--primary-color, #03a9f4)" },
  success: { cssVar: "--zmm-color-success", fallback: "var(--success-color, #43a047)" },
  warning: { cssVar: "--zmm-color-warning", fallback: "var(--warning-color, #ff9800)" },
  error: { cssVar: "--zmm-color-error", fallback: "var(--error-color, #db4437)" },
  info: { cssVar: "--zmm-color-info", fallback: "var(--info-color, #039be5)" },
  row_icon: { cssVar: "--zmm-color-row-icon", fallback: "var(--secondary-text-color, #727272)" },
  live_banner: {
    cssVar: "--zmm-color-live-banner",
    fallback: "var(--state-icon-active-color, #03a9f4)",
  },
};

// Erlaubte Zeichen für benutzerdefinierte Farbwerte, bevor sie in einen
// <style>-Block gelangen: Hex, rgb()/hsl(), var(--x, fallback), Farbwörter.
// Alles, was eine Deklaration oder das <style>-Tag verlassen könnte (; { } < >
// Anführungszeichen), wird verworfen und wie "nicht gesetzt" behandelt.
const SAFE_COLOR_RE = /^[a-zA-Z0-9#(),.%\-\s]+$/;

function sanitizeColor(value) {
  const trimmed = String(value || "").trim();
  if (!trimmed) return "";
  if (!SAFE_COLOR_RE.test(trimmed)) {
    // eslint-disable-next-line no-console
    console.warn("zigbee2mqtt_manager: ungültiger Farbwert ignoriert:", value);
    return "";
  }
  return trimmed;
}

// Symbol der Integration (liegt im www-Ordner, wird mit der Karte ausgeliefert)
const TITLE_ICON_URL = `/zigbee2mqtt_manager_files/zigbee2mqtt-manager-icon.png?v=${CARD_VERSION}`;

const CONFIG_DEFAULTS = {
  title: "Zigbee2MQTT Manager",
  // Nur bei mehreren Z2M-Instanzen: Karte fest an eine Instanz binden (Config-Entry-ID
  // oder Base-Topic). Leer = Umschalter in der Karte, sobald es mehrere Instanzen gibt.
  entry_id: "",
  base_topic: "",
  show_title: true,
  // Symbol der Integration links neben dem Titel (im Karteneditor ein-/ausschaltbar)
  show_title_icon: true,
  // Kategorien (Tabs) einzeln ein-/ausblendbar.
  show_devices: true,
  show_battery: true,
  show_updates: true,
  show_groups: true,
  show_bindings: true,
  show_bridge: true,
  show_network: true,
  show_statistics: true,
  default_tab: "devices",
  // Darstellung
  max_rows: 0, // 0 = alle Zeilen
  zoom: 1,
  show_stats: true,
  show_images: true,
  show_search: true,
  show_filter_bar: true,
  default_sort: DEFAULT_SORT,
  // Gruppieren (Akkordeon nach Hersteller/Geräteklasse) und Filter-Bereich
  show_group_by: true,
  default_group_by: "none",
  show_filters: true,
  // Spalten der Geräteliste
  show_model: true,
  show_vendor: true,
  show_ieee: false,
  show_lqi: true,
  show_area: true,
  // Beschreibung (Z2M-Feld "description") in der Geraeteliste. Neuer Schluessel seit 1.3.0: Der alte Schluessel
  // show_comment stand bis 1.2.2 auf false und wurde vom Editor in viele Konfigurationen geschrieben.
  show_description: true,
  show_battery_value: true,
  show_last_seen: true,
  // Bearbeiten
  read_only: false,
  show_pairing: true,
  // Spalten der Geräteliste (auto, 1 bis 4; experimentell seit 1.4.0)
  list_columns: "auto",
  // Knopf "Netzwerk" (Zigbee2MQTT-Netzwerkkarte); network_url überschreibt die Adresse der Integration
  show_network_link: true,
  network_url: "",
  // Farben (leer = Theme-Standard)
  color_tab_active: "",
  color_success: "",
  color_warning: "",
  color_error: "",
  color_info: "",
  color_row_icon: "",
  color_live_banner: "",
  color_icon_devices: "",
  color_icon_battery: "",
  color_icon_updates: "",
  color_icon_groups: "",
  color_icon_bindings: "",
  color_icon_network: "",
  color_icon_statistics: "",
  color_icon_bridge: "",
};

function withDefaults(config) {
  return { ...CONFIG_DEFAULTS, ...(config || {}) };
}

// Experimentelle Funktionen (noch nicht bestätigt): immer sichtbar und aktiv, mit Badge. Schlüsselgleich mit
// EXPERIMENTAL_FEATURES in const.py. Eintrag: { key, since, icon, gruppe }.
// Seit 1.6.2 sind alle Funktionen geprüft; die Liste ist leer, das Gerüst bleibt für neue Funktionen.
const EXPERIMENTAL = [];
// Gemerkte Rückmeldungen je Home-Assistant-Benutzer (alle Geräte), gültig für eine Version (Issue #32)
const FEEDBACK_KEY = "zigbee2mqtt_manager_feedback";
const HIDDEN_TABS_KEY = "zigbee2mqtt_manager_hidden_tabs";
// Spalten der Geräteliste in diesem Browser (seit 1.6.2, Wunsch aus den Rückmeldungen); leer = wie im Karteneditor
const LIST_COLS_KEY = "zigbee2mqtt_manager_list_columns";
const LIST_COLUMNS_VALUES = ["auto", "1", "2", "3", "4"];

function escapeHtml(value) {
  return String(value === undefined || value === null ? "" : value).replace(
    /[&<>"']/g,
    (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c])
  );
}

const esc = escapeHtml;

/* Rückmeldeknöpfe für die Karten von „Meine smarte Welt“ (Vorlage 14, Stand 4.6.0), ohne export in die Karte
   eingefügt. Gegenüber der Vorlage ergänzt: nur die Texte und die Auswahl der weiteren Projektsprachen. */
const MSW_ZIEL = 'https://feedback.meinesmartewelt.de/';
const MSW_UNTERSTUETZEN = 'https://meinesmartewelt.de/linktree'; // Regel 0.13
const MSW_TICKETS = 'https://meinesmartewelt.de/meine-tickets';
// Symbole aus Home Assistant (Material Design Icons). Für TikTok gibt es dort keines, deshalb die Note.
const MSW_KANAELE = [
  ['YouTube', 'mdi:youtube', 'https://www.youtube.com/@meinesmartewelt?sub_confirmation=1'],
  ['Facebook', 'mdi:facebook', 'https://www.facebook.com/meinesmartewelt'],
  ['Instagram', 'mdi:instagram', 'https://www.instagram.com/meinesmartewelt'],
  ['TikTok', 'mdi:music-note', 'https://www.tiktok.com/@meinesmartewelt'],
  ['GitHub', 'mdi:github', 'https://github.com/meine-smarte-welt'],
  ['Blog', 'mdi:web', 'https://meinesmartewelt.de']];
const MSW_TEXTE = {
  de: {neu: 'Neu', experimentell: 'Experimentell', ok: 'Funktioniert bei mir', fehler: 'Fehler melden',
    okTitel: 'Funktion als getestet melden?', fehlerTitel: 'Fehler melden', wunschTitel: 'Dein Wunsch', meldungTitel: 'Deine Rückmeldung',
    gesendet: 'Das wird an meinesmartewelt.de gesendet:',
    senden: 'Senden', abbrechen: 'Abbrechen', schliessen: 'Schließen', danke: 'Danke, angekommen.',
    weg: 'Senden nicht möglich.', formular: 'Im Browser öffnen', rueck: 'Rückmeldung geben', wunsch: 'Wunsch vorschlagen',
    hilfe: 'Individuelle Hilfe: meine Tickets', unterstuetzen: 'Unterstützen', folgen: 'Folgen unterstützt meine Arbeit.',
    liste: "Experimentelle Funktionen", bitte: "Mit der Maus über „Experimentell“ fahren (am Handy antippen): ✓ funktioniert, ✕ Fehler.", keine: "Aktuell gibt es keine experimentellen Funktionen."},
  en: {neu: 'New', experimentell: 'Experimental', ok: 'Works for me', fehler: 'Report a problem',
    okTitel: 'Report this feature as tested?', fehlerTitel: 'What happened?', wunschTitel: 'Your wish', meldungTitel: 'Your feedback',
    gesendet: 'This will be sent to meinesmartewelt.de:',
    senden: 'Send', abbrechen: 'Cancel', schliessen: 'Close', danke: 'Thank you, received.',
    weg: 'Could not send.', formular: 'Open in browser', rueck: 'Give feedback', wunsch: 'Request a feature',
    hilfe: 'Individual help: my tickets', unterstuetzen: 'Support', folgen: 'Following supports my work.',
    liste: "Experimental features", bitte: "Hover over “Experimental” (tap on a phone): ✓ works, ✕ problem.", keine: "There are no experimental features at the moment."},
  nl: {neu: 'Nieuw', experimentell: 'Experimenteel', ok: 'Werkt bij mij', fehler: 'Probleem melden',
    okTitel: 'Functie als getest melden?', fehlerTitel: 'Probleem melden', wunschTitel: 'Jouw wens', meldungTitel: 'Jouw feedback',
    gesendet: 'Dit wordt naar meinesmartewelt.de gestuurd:',
    senden: 'Versturen', abbrechen: 'Annuleren', schliessen: 'Sluiten', danke: 'Bedankt, ontvangen.',
    weg: 'Versturen niet mogelijk.', formular: 'In browser openen', rueck: 'Feedback geven', wunsch: 'Wens voorstellen',
    hilfe: 'Persoonlijke hulp: mijn tickets', unterstuetzen: 'Steunen', folgen: 'Volgen steunt mijn werk.',
    liste: "Experimentele functies", bitte: "Beweeg de muis over “Experimenteel” (tik op de telefoon): ✓ werkt, ✕ probleem.", keine: "Er zijn momenteel geen experimentele functies."},
  "fr": {neu: "Nouveau", experimentell: "Expérimental", ok: "Fonctionne chez moi", fehler: "Signaler un problème", okTitel: "Signaler cette fonction comme testée ?", fehlerTitel: "Signaler un problème", wunschTitel: "Votre souhait", meldungTitel: "Votre retour", gesendet: "Ceci sera envoyé à meinesmartewelt.de :", senden: "Envoyer", abbrechen: "Annuler", schliessen: "Fermer", danke: "Merci, bien reçu.", weg: "Envoi impossible.", formular: "Ouvrir dans le navigateur", rueck: "Donner un retour", wunsch: "Proposer un souhait", hilfe: "Aide individuelle : mes tickets", unterstuetzen: 'Soutenir', folgen: "Vous abonner soutient mon travail.", liste: "Fonctions expérimentales", bitte: "Survolez « Expérimental » (touchez sur téléphone) : ✓ fonctionne, ✕ problème.", keine: "Il n'y a actuellement aucune fonction expérimentale."},
  "es": {neu: "Nuevo", experimentell: "Experimental", ok: "A mí me funciona", fehler: "Informar de un problema", okTitel: "¿Informar de que esta función está probada?", fehlerTitel: "Informar de un problema", wunschTitel: "Tu deseo", meldungTitel: "Tu opinión", gesendet: "Esto se enviará a meinesmartewelt.de:", senden: "Enviar", abbrechen: "Cancelar", schliessen: "Cerrar", danke: "Gracias, recibido.", weg: "No se puede enviar.", formular: "Abrir en el navegador", rueck: "Dar opinión", wunsch: "Proponer un deseo", hilfe: "Ayuda individual: mis tickets", unterstuetzen: 'Apoyar', folgen: "Seguirme apoya mi trabajo.", liste: "Funciones experimentales", bitte: "Pasa el ratón por «Experimental» (en el móvil, tócalo): ✓ funciona, ✕ problema.", keine: "Ahora mismo no hay funciones experimentales."},
  "ro": {neu: "Nou", experimentell: "Experimental", ok: "La mine funcționează", fehler: "Raportează o problemă", okTitel: "Raportezi această funcție ca testată?", fehlerTitel: "Raportează o problemă", wunschTitel: "Dorința ta", meldungTitel: "Părerea ta", gesendet: "Aceasta se trimite la meinesmartewelt.de:", senden: "Trimite", abbrechen: "Anulează", schliessen: "Închide", danke: "Mulțumesc, am primit.", weg: "Trimiterea nu este posibilă.", formular: "Deschide în browser", rueck: "Trimite o părere", wunsch: "Propune o dorință", hilfe: "Ajutor individual: tichetele mele", unterstuetzen: 'Susține', folgen: "Urmărirea îmi susține munca.", liste: "Funcții experimentale", bitte: "Treci cu mouse-ul peste „Experimental” (pe telefon atinge): ✓ funcționează, ✕ problemă.", keine: "Momentan nu există funcții experimentale."},
  "it": {neu: "Nuovo", experimentell: "Sperimentale", ok: "Da me funziona", fehler: "Segnala un problema", okTitel: "Segnalare questa funzione come provata?", fehlerTitel: "Segnala un problema", wunschTitel: "Il tuo desiderio", meldungTitel: "Il tuo riscontro", gesendet: "Questo verrà inviato a meinesmartewelt.de:", senden: "Invia", abbrechen: "Annulla", schliessen: "Chiudi", danke: "Grazie, ricevuto.", weg: "Invio non possibile.", formular: "Apri nel browser", rueck: "Lascia un riscontro", wunsch: "Proponi un desiderio", hilfe: "Aiuto individuale: i miei ticket", unterstuetzen: 'Sostieni', folgen: "Seguirmi sostiene il mio lavoro.", liste: "Funzioni sperimentali", bitte: "Passa il mouse su «Sperimentale» (sul telefono tocca): ✓ funziona, ✕ problema.", keine: "Al momento non ci sono funzioni sperimentali."},
  "sr": {neu: "Ново", experimentell: "Експериментално", ok: "Код мене ради", fehler: "Пријави проблем", okTitel: "Пријавити ову функцију као испробану?", fehlerTitel: "Пријави проблем", wunschTitel: "Ваша жеља", meldungTitel: "Ваш утисак", gesendet: "Ово се шаље на meinesmartewelt.de:", senden: "Пошаљи", abbrechen: "Откажи", schliessen: "Затвори", danke: "Хвала, стигло је.", weg: "Слање није могуће.", formular: "Отвори у прегледачу", rueck: "Пошаљи утисак", wunsch: "Предложи жељу", hilfe: "Појединачна помоћ: моји тикети", unterstuetzen: 'Подржите', folgen: "Праћење подржава мој рад.", liste: "Експерименталне функције", bitte: "Пређите мишем преко „Експериментално” (на телефону додирните): ✓ ради, ✕ проблем.", keine: "Тренутно нема експерименталних функција."},
  "sr-Latn": {neu: "Novo", experimentell: "Eksperimentalno", ok: "Kod mene radi", fehler: "Prijavi problem", okTitel: "Prijaviti ovu funkciju kao isprobanu?", fehlerTitel: "Prijavi problem", wunschTitel: "Vaša želja", meldungTitel: "Vaš utisak", gesendet: "Ovo se šalje na meinesmartewelt.de:", senden: "Pošalji", abbrechen: "Otkaži", schliessen: "Zatvori", danke: "Hvala, stiglo je.", weg: "Slanje nije moguće.", formular: "Otvori u pregledaču", rueck: "Pošalji utisak", wunsch: "Predloži želju", hilfe: "Pojedinačna pomoć: moji tiketi", unterstuetzen: 'Podržite', folgen: "Praćenje podržava moj rad.", liste: "Eksperimentalne funkcije", bitte: "Pređite mišem preko „Eksperimentalno” (na telefonu dodirnite): ✓ radi, ✕ problem.", keine: "Trenutno nema eksperimentalnih funkcija."}};
const mswText = hass => {
  const l = String(hass?.language || '');
  return MSW_TEXTE[/^sr[-_]latn/i.test(l) ? 'sr-Latn' : l.slice(0, 2)] || MSW_TEXTE.en;
};

const MSW_STIL = `
.msw-marke{display:inline-flex;position:relative;align-items:center;justify-content:center;min-width:96px;min-height:24px;white-space:nowrap}
.msw-badge{font-size:11px;font-weight:700;border-radius:99px;padding:1px 8px;background:#ed8c2a;color:#1a231c}
.msw-badge.neu{background:#3b6642;color:#fff}
.msw-knopf{width:24px;height:24px;border-radius:50%;border:1px solid currentColor;background:transparent;cursor:pointer;font-weight:700;line-height:1;padding:0}
.msw-knopf.ja{color:var(--success-color,#2e7d32);left:calc(50% - 28px)}.msw-knopf.nein{color:var(--error-color,#c62828);left:calc(50% + 4px)}
.msw-marke>.msw-badge{cursor:pointer}
.msw-marke>.msw-knopf{position:absolute;top:0;visibility:hidden}
.msw-marke.offen>.msw-knopf,.msw-marke:has(>:focus-visible)>.msw-knopf{visibility:visible}
.msw-marke.offen>.msw-badge,.msw-marke:has(>.msw-knopf:focus-visible)>.msw-badge{opacity:0}
@media (hover:hover) and (pointer:fine){.msw-marke:hover>.msw-knopf{visibility:visible}.msw-marke:hover>.msw-badge{opacity:0;pointer-events:none}}
.msw-liste{margin-top:12px;border:1px solid var(--divider-color,#ccc);border-radius:8px;padding:8px 12px;flex-basis:100%}
.msw-liste summary{cursor:pointer;font-weight:700}
.msw-liste h4{margin:12px 0 2px}
.msw-zeile{display:flex;align-items:center;gap:8px;padding:4px 0}
.msw-zeile>span:first-child{flex:1 1 0;min-width:0;overflow-wrap:anywhere}
.msw-zeile small{opacity:.6}
.msw-dialog{border:0;border-radius:12px;padding:20px;width:min(420px,92vw);background:var(--card-background-color,#fff);color:var(--primary-text-color,#212121);white-space:normal;font-weight:400}
.msw-dialog::backdrop{background:rgba(0,0,0,.5)}
.msw-fenster{box-sizing:border-box;width:min(660px,96vw);max-width:96vw;padding:12px}
.msw-fenster iframe{display:block;width:100%;height:min(72vh,820px);border:1px solid var(--divider-color,#ccc);border-radius:8px;background:#fff}
.msw-kopf{display:flex;justify-content:space-between;align-items:center;gap:8px;margin-bottom:8px;font-weight:700}
.msw-welt{margin-top:12px;border:1px solid var(--divider-color,#ccc);border-radius:8px;padding:8px 12px;flex-basis:100%}
.msw-welt summary{cursor:pointer;font-weight:700}
.msw-welt p{margin:8px 0 0}
.msw-welt a{display:inline-flex;align-items:center;gap:6px}
.msw-welt ha-icon{--mdc-icon-size:20px}
.msw-dialog pre{white-space:pre-wrap;font-size:12px;opacity:.8}
.msw-reihe{display:flex;gap:8px;flex-wrap:wrap;margin-top:12px}
.msw-reihe>button,.msw-reihe>a{font:inherit;padding:8px 14px;border-radius:8px;border:1px solid var(--divider-color,#ccc);background:transparent;color:inherit;cursor:pointer;text-decoration:none}
.msw-reihe>button.haupt{background:#3b6642;border-color:#3b6642;color:#fff}`;

function mswEl(tag, attrs, ...kinder) {
  const el = document.createElement(tag);
  for (const [k, v] of Object.entries(attrs || {})) k.startsWith('on') ? el.addEventListener(k.slice(2), v) : el.setAttribute(k, v);
  el.append(...kinder.filter(x => x !== null && x !== undefined && x !== false));
  return el;
}

const mswUmgebung = hass => hass?.config?.version ? 'Home Assistant ' + hass.config.version : '';
const mswLink = (ziel, ...inhalt) => mswEl('a', {href: ziel, target: '_blank', rel: 'noopener noreferrer'}, ...inhalt);
const mswSymbol = name => mswEl('ha-icon', {icon: name, 'aria-hidden': 'true'});

function mswZeigen(huelle, dialog) {
  dialog.addEventListener('cancel', () => setTimeout(() => dialog.remove()));
  // Klicks und Tasten bleiben im Fenster, damit Akkordeons darunter nicht umschalten.
  for (const name of ['click', 'keydown']) dialog.addEventListener(name, e => e.stopPropagation());
  huelle.append(dialog);
  dialog.showModal();
}

/* Adresse der Feedback-Seite mit vorausgefüllten Feldern. */
function mswAdresse(info, art) {
  const de = String(info.hass?.language || '').startsWith('de');
  return MSW_ZIEL + '?' + new URLSearchParams({popup: '1', lang: de ? 'de' : 'en', art, projekt: info.projekt,
    version: info.version || '', funktion: info.funktion || '', umgebung: mswUmgebung(info.hass), quelle: 'karte'});
}

/* Rotes Kreuz, Rückmeldung und Wunsch: die Seite selbst in einem Fenster. */
function mswFenster(huelle, info, art) {
  const t = mswText(info.hass), adresse = mswAdresse(info, art);
  const dialog = mswEl('dialog', {class: 'msw-dialog msw-fenster', 'aria-label': t[art + 'Titel']});
  const zu = () => { dialog.close(); dialog.remove(); };
  // Die Seite im Fenster meldet das Absenden nicht: beim Schließen nachfragen, damit Abbrechen nichts ausblendet.
  const schliessen = () => {
    if (art !== 'fehler' || !info.gesendetMelden || !info.funktion) return zu();
    const w = info.nachfrage;
    dialog.replaceChildren(mswEl('p', {}, w.frage), mswEl('div', {class: 'msw-reihe'},
      mswEl('button', {type: 'button', class: 'haupt', onclick: () => { zu(); info.gesendetMelden(info.funktion); }}, w.ja),
      mswEl('button', {type: 'button', onclick: zu}, w.nein)));
  };
  dialog.addEventListener('cancel', e => { if (art === 'fehler' && info.funktion) { e.preventDefault(); e.stopImmediatePropagation(); schliessen(); } });
  dialog.append(
    mswEl('div', {class: 'msw-kopf'}, mswEl('span', {}, t[art + 'Titel']),
      mswEl('div', {class: 'msw-reihe', style: 'margin:0'}, mswEl('button', {type: 'button', onclick: schliessen}, t.schliessen))),
    mswEl('iframe', {src: adresse, title: t[art + 'Titel'], referrerpolicy: 'no-referrer',
      sandbox: 'allow-forms allow-same-origin allow-popups allow-popups-to-escape-sandbox'}),
    mswEl('div', {class: 'msw-reihe'}, mswLink(adresse, t.formular), mswLink(MSW_TICKETS, t.hilfe)));
  mswZeigen(huelle, dialog);
}

/* Grüner Haken: kurze Rückfrage, was gesendet wird. */
function mswBestaetigen(huelle, info) {
  const t = mswText(info.hass);
  const daten = {art: 'ok', projekt: info.projekt, version: info.version || '', funktion: info.funktion || '',
    umgebung: mswUmgebung(info.hass), quelle: 'karte'};
  const meldung = mswEl('p', {role: 'status'});
  const dialog = mswEl('dialog', {class: 'msw-dialog'});
  const zu = () => { dialog.close(); dialog.remove(); };
  const senden = mswEl('button', {type: 'button', class: 'haupt', onclick: async () => {
    senden.disabled = true;
    try {
      const r = await fetch(MSW_ZIEL, {method: 'POST', headers: {'Content-Type': 'application/json'},
        body: JSON.stringify({...daten, text: ''}), credentials: 'omit', referrerPolicy: 'no-referrer'});
      if (!r.ok) throw new Error(String(r.status));
      info.gesendetMelden?.(info.funktion);
      meldung.textContent = t.danke; senden.remove(); setTimeout(zu, 1500);
    } catch (e) {
      senden.disabled = false;
      meldung.replaceChildren(t.weg + ' ', mswLink(mswAdresse(info, 'ok'), t.formular));
    }
  }}, t.senden);
  const angaben = [daten.projekt, daten.version, daten.funktion, daten.umgebung].filter(Boolean).join('\n');
  dialog.append(mswEl('h3', {}, t.okTitel), mswEl('p', {}, t.gesendet), mswEl('pre', {}, angaben), meldung,
    mswEl('div', {class: 'msw-reihe'}, senden, mswEl('button', {type: 'button', onclick: zu}, t.abbrechen)));
  mswZeigen(huelle, dialog);
}

function mswKnopf(huelle, info, art, klasse, zeichen, titel) {
  return mswEl('button', {type: 'button', class: klasse, title: titel, 'aria-label': titel,
    onclick: e => { e.stopPropagation(); e.preventDefault(); (art === 'ok' ? mswBestaetigen : mswFenster)(huelle, info, art); }}, zeichen);
}

function mswMarke(info) {
  const t = mswText(info.hass), art = info.art === 'neu' ? 'neu' : 'experimentell';
  const huelle = mswEl('span', {class: 'msw-marke'}, mswEl('style', {}, MSW_STIL), mswEl('span', {class: 'msw-badge ' + art}, t[art]));
  huelle.append(mswKnopf(huelle, info, 'ok', 'msw-knopf ja', '✓', t.ok), mswKnopf(huelle, info, 'fehler', 'msw-knopf nein', '✕', t.fehler));
  mswAufklappen(huelle);
  return huelle;
}

/* Antippen und Tastatur: Aus dem Badge werden Haken und Kreuz. Gelauscht wird am ganzen Zeichen, weil manche
   Handys „hover“ melden und der Klick dann neben dem Badge landet. */
function mswAufklappen(huelle) {
  const badge = huelle.querySelector('.msw-badge');
  badge.setAttribute('role', 'button');
  badge.setAttribute('tabindex', '0');
  const auf = e => {
    if (e.target.closest('.msw-knopf, dialog')) return;
    e.preventDefault();
    e.stopPropagation();
    huelle.getRootNode().querySelectorAll('.msw-marke.offen').forEach(x => x.classList.remove('offen'));
    huelle.classList.add('offen');
  };
  huelle.addEventListener('click', auf);
  huelle.addEventListener('keydown', e => { if (e.key === 'Enter' || e.key === ' ') auf(e); });
  // Nur die Maus schließt beim Verlassen; nach dem Antippen bleiben Haken und Kreuz stehen.
  huelle.addEventListener('pointerleave', e => { if (e.pointerType === 'mouse') huelle.classList.remove('offen'); });
}

/* Alle experimentellen Funktionen, nach Gruppen, für den Einstellungsbereich. Aufgeklappt. */
function mswExperimentell(info) {
  const t = mswText(info.hass), de = String(info.hass?.language || '').startsWith('de');
  const wort = x => typeof x === 'string' ? x : x ? (de ? x.de : x.en || x.de) : '';
  const alle = info.funktionen || [];
  const bereich = mswEl('details', {class: 'msw-liste', open: ''},
    mswEl('summary', {}, t.liste + ' (' + alle.length + ')'), mswEl('p', {}, alle.length ? t.bitte : t.keine));
  const gruppen = new Map();
  for (const f of alle) gruppen.set(wort(f.gruppe), [...(gruppen.get(wort(f.gruppe)) || []), f]);
  for (const [name, liste] of gruppen) {
    if (name) bereich.append(mswEl('h4', {}, name));
    for (const f of liste) bereich.append(mswEl('div', {class: 'msw-zeile'},
      mswEl('span', {}, wort(f.label) || f.key, f.since ? mswEl('small', {}, ' ' + f.since) : null,
        f.vermerk ? mswEl('small', {}, ' · ' + f.vermerk) : null),
      mswMarke({...info, art: 'experimentell', funktion: f.key})));
  }
  bereich.addEventListener('click', e => e.stopPropagation());
  return bereich;
}

/* Bereich „Meine smarte Welt“ für den Einstellungsbereich. */
function mswKanal(info) {
  const t = mswText(info.hass);
  const bereich = mswEl('details', {class: 'msw-welt', open: ''}, mswEl('summary', {}, 'Meine smarte Welt'),
    mswEl('p', {}, t.folgen),
    mswEl('div', {class: 'msw-reihe'}, ...MSW_KANAELE.map(([name, symbol, ziel]) => mswLink(ziel, mswSymbol(symbol), name))),
    mswEl('div', {class: 'msw-reihe'}, mswLink(MSW_TICKETS, mswSymbol('mdi:lifebuoy'), t.hilfe),
      mswLink(MSW_UNTERSTUETZEN, mswSymbol('mdi:heart-outline'), t.unterstuetzen || 'Support')));
  bereich.addEventListener('click', e => e.stopPropagation());
  return bereich;
}

function mswEinstellungen(info) {
  const t = mswText(info.hass);
  const huelle = mswEl('div', {class: 'msw-reihe'}, mswEl('style', {}, MSW_STIL));
  huelle.append(mswKnopf(huelle, info, 'meldung', '', t.rueck, t.rueck), mswKnopf(huelle, info, 'wunsch', '', t.wunsch, t.wunsch));
  if (info.funktionen) huelle.append(mswExperimentell(info));
  huelle.append(mswKanal(info));
  return huelle;
}

// --- Texte (Deutsch/Englisch, nach Home-Assistant-Sprache) -------------------

const I18N = {
  de: {
    st_mains: "Netzbetrieb",
    st_battery_powered: "Batteriebetrieb",
    tab_statistics: "Statistik",
    st_hint: "Auswertung der aktuell bekannten Geräte und der zuletzt gelesenen Netzwerkkarte.",
    st_overview: "Überblick",
    st_avail_hint: "Zigbee2MQTT meldet für diese Geräte keine Verfügbarkeit. Aktiviere in Zigbee2MQTT `availability: true`, dann erscheinen Online und Offline.",
    st_kinds: "Gerätearten",
    st_weakest: "Schwächstes Signal",
    st_b_full: "Voll",
    st_b_ok: "In Ordnung",
    st_b_low: "Niedrig",
    st_b_crit: "Kritisch",
    st_lowest: "Niedrigste Batteriestände",
    st_activity: "Aktivität",
    st_seen_hour: "Letzte Stunde",
    st_seen_day: "Letzte 24 Stunden",
    st_seen_older: "Älter als 24 Stunden",
    st_chatty: "Meiste Nachrichten (seit Start)",
    st_chatty_none: "Noch keine Nachrichten gezählt. Die Zählung beginnt mit dem Einschalten der Funktion und startet bei jedem Neustart neu.",
    st_models: "Häufigste Modelle",
    st_links: "Verbindungen",
    st_avg_link: "Ø Signal der Verbindungen",
    st_depth: "Router nach Ebene",
    st_depth_n: "Ebene {n}",
    fb_given: "Rückmeldung gegeben",
    fb_sent_question: "Hast du die Meldung abgeschickt?",
    fb_sent_yes: "Ja, abgeschickt",
    fb_sent_no: "Nein",
    st_busiest: "Meiste Endgeräte je Router",
    st_no_network: "Die Netzwerkkarte wurde noch nicht gelesen. Im Reiter „Netzwerk“ einlesen.",
    st_fw_none: "Ohne OTA-Unterstützung",
    st_vendors_n: "{n} Hersteller",
    img_title: "Bild",
    img_upload: "Hochladen",
    img_camera: "Foto aufnehmen",
    img_remove: "Bild entfernen",
    img_hint: "Das Bild wird vor dem Speichern verkleinert (höchstens 640 Pixel) und ersetzt das Standardbild in Liste und Popup.",
    img_saved: "Bild gespeichert",
    img_removed: "Bild entfernt",
    img_error: "Das Bild konnte nicht verarbeitet werden.",
    img_camera_denied: "Kein Zugriff auf die Kamera. Erlaube sie im Browser oder wähle „Hochladen“.",
    img_capture: "Aufnehmen",
    exp_f_device_images: "Eigene Gerätebilder",
    exp_f_device_images_desc: "Im Popup eines Geräts lässt sich unter „Bild“ ein eigenes Bild hochladen oder mit der Kamera aufnehmen. Es wird vor dem Hochladen verkleinert und ersetzt in der Karte das Standardbild.",
    exp_f_statistics_tab: "Statistik-Reiter",
    exp_f_statistics_tab_desc: "Zeigt den Reiter „Statistik“ mit Auswertungen zu Geräten, Signal, Batterien, Aktivität und Netzwerk.",
    net_parent_reported: "Elternknoten (gemeldet): {name}",
    net_parent_estimated: "Kein Elternknoten gemeldet, geschätzt über die beste Verbindung: {name}",
    net_parent_path: "Günstigster Weg wäre über {name}",
    connecting: "Verbinde …",
    error_generic: "Aktion fehlgeschlagen.",
    tab_devices: "Geräte", tab_battery: "Batterie", tab_updates: "Updates",
    tab_groups: "Gruppen", tab_bindings: "Bindings", tab_bridge: "Einstellungen",
    exp_f_network_parents: "Netzwerkbaum nach gemeldeten Eltern-Knoten",
    exp_f_external_broker: "Externer MQTT-Broker",
    exp_f_notification_center: "Anbindung an das Notification Center",
    exp_f_category_toggles: "Kategorien in den Einstellungen ein- und ausblenden",
    exp_g_devices: "Geräte",
    exp_g_views: "Ansichten",
    exp_g_background: "Hintergrund",
    cat_card_title: "Kategorien",
    cat_card_hint: "Gilt nur in diesem Browser. Dauerhaft für alle stellst du Kategorien und Darstellung im Karteneditor ein.",
    cols_user: "Spalten der Geräteliste", cols_card: "Wie im Karteneditor", cols_one: "1 (mehrspaltig aus)", cols_auto: "Automatisch",
    chip_devices: "Geräte", chip_offline: "Offline", chip_low_battery: "Batterie niedrig", chip_updates: "Updates",
    search: "Name, Modell oder IEEE suchen", sort: "Sortierung",
    sort_name_asc: "Name A–Z", sort_name_desc: "Name Z–A", sort_battery_asc: "Batterie (niedrig zuerst)",
    sort_lqi_asc: "Signal (schwach zuerst)", sort_last_seen_desc: "Zuletzt gesehen (neu zuerst)",
    sort_last_seen_asc: "Zuletzt gesehen (alt zuerst)", sort_ota: "Update-Status",
    no_data: "Noch keine Daten von Zigbee2MQTT. Läuft die Bridge?", no_results: "Keine Treffer.",
    show_more: "{n} weitere anzeigen",
    status_online: "Online (laut Zigbee2MQTT)", status_offline: "Offline (laut Zigbee2MQTT)", status_seen: "Vermutlich online – zuletzt gesehen {t}. Die Z2M-Verfügbarkeit ist nicht aktiv.", status_stale: "Lange nichts gehört – zuletzt gesehen {t}. Die Z2M-Verfügbarkeit ist nicht aktiv.", status_unknown: "Status unbekannt – noch keine Nachricht empfangen.",
    offline: "offline", online: "online", unknown: "unbekannt", inactive: "inaktiv", interviewing: "Interview", disabled: "deaktiviert",
    never: "noch nie", yes: "ja", no: "nein", close: "Schließen", save: "Speichern", add: "Hinzufügen", cancel: "Abbrechen",
    confirm: "Wirklich?", loading: "Lade …", details: "Details", remove: "Gerät entfernen", rename: "Umbenennen",
    group: "Gruppe",
    // Banner
    bridge_error: "Keine Verbindung zur Integration", bridge_offline: "Zigbee2MQTT-Bridge offline",
    bridge_offline_hint: "Die Bridge meldet sich nicht. Angezeigte Werte stammen aus dem Zwischenspeicher.",
    bridge_incompatible: "Zigbee2MQTT-Version nicht unterstützt",
    bridge_incompatible_hint: "Version {v} erkannt – benötigt wird Zigbee2MQTT 2.x.",
    pairing_active: "Pairing aktiv", pairing_start: "Pairing starten", pairing_stop: "Pairing beenden", until: "bis {time}",
    restart_required: "Neustart erforderlich", restart_required_hint: "Zigbee2MQTT meldet geänderte Optionen, die einen Neustart brauchen.",
    job_check: "Firmware-Prüfung läuft", job_update: "Firmware-Updates werden installiert",
    // Updates
    check_all: "Alle auf Updates prüfen", checking: "Prüfung gestartet …", update_all: "{n} Updates nacheinander installieren",
    update_all_hint: "Updates werden nacheinander installiert, nie parallel. Geräte sollten Strom haben und in Reichweite bleiben.",
    install: "Installieren", check: "Nach Update suchen", update_now: "Update installieren",
    ota_available: "Update verfügbar", ota_updating: "Wird aktualisiert", ota_scheduled: "Geplant", ota_idle: "Aktuell",
    ota_unknown: "Nicht geprüft", ota_unsupported: "Dieses Gerät unterstützt keine OTA-Updates.",
    update_confirm: "Während des Updates muss das Gerät Strom haben und in Reichweite bleiben.",
    update_found: "Update verfügbar", no_update: "Kein Update verfügbar", done_update: "Update abgeschlossen",
    // Gruppen
    group_name: "Name der neuen Gruppe", group_create: "Gruppe anlegen", group_delete: "Gruppe löschen", group_empty: "Diese Gruppe hat noch keine Mitglieder.",
    group_add_member: "Gerät hinzufügen", remove_member: "Aus Gruppe entfernen", no_groups: "Keine Gruppen vorhanden.",
    group_broadcast_hint: "Gruppen senden Befehle als Broadcast an alle Mitglieder gleichzeitig.", done_group: "Gruppe aktualisiert",
    no_groups_device: "Kein Mitglied einer Gruppe.",
    // Bindings
    no_bindings: "Keine Bindings vorhanden.", no_bindings_device: "Keine Bindings eingerichtet.",
    bindings_hint: "Bindings verknüpfen Geräte direkt (z. B. Schalter → Lampe) und funktionieren auch ohne Home Assistant.",
    bind: "Verknüpfen", unbind: "Lösen", bind_target: "Ziel (Gerät oder Gruppe)", pick_target: "Bitte ein Ziel wählen.",
    bind_hint: "Ohne Auswahl werden alle passenden Cluster verknüpft. Batteriegeräte vorher durch einen Tastendruck aufwecken.",
    done_bound: "Verknüpft", done_unbound: "Verknüpfung gelöst",
    // Bridge
    sec_app: "App-Version", f_integration_version: "Integration", f_card_version: "Karte", f_latest_version: "Neueste Version",
    app_up_to_date: "Aktuell", app_update_available: "Update verfügbar: {v}", app_check_failed: "Prüfung nicht möglich (GitHub nicht erreichbar)", app_not_checked: "noch nicht geprüft",
    f_checked: "Zuletzt geprüft", app_check_now: "Jetzt prüfen", app_checking: "Prüfe auf neue Version …", app_release: "Release ansehen",
    app_update_hint: "Aktualisiere über HACS (Integration) und starte Home Assistant neu. Danach den Browser neu laden (Strg+F5).",
    z2m_update_available: "Update verfügbar: {v}", z2m_update_hint: "Das Update erfolgt manuell auf dem Zigbee2MQTT-Server bzw. im Docker-Container, nicht über HACS.",
    z2m_check_now: "Jetzt prüfen", z2m_check_failed: "Prüfung nicht möglich", z2m_release: "Release ansehen",
    app_mismatch: "Karte ({card}) und Integration ({integration}) haben unterschiedliche Versionen. Browser-Cache leeren (Strg+F5) bzw. die App neu laden.",
    sec_status: "Status", sec_pairing: "Pairing", sec_options: "Bridge-Optionen", sec_maintenance: "Wartung", sec_events: "Ereignisse",
    f_status: "Status", f_version: "Zigbee2MQTT-Version", f_coordinator: "Koordinator", f_base_topic: "Base-Topic", f_pairing: "Pairing",
    pairing_hint: "Der Pairing-Modus bleibt höchstens 254 Sekunden aktiv.",
    opt_log_level: "Log-Level", opt_last_seen: "„Zuletzt gesehen“-Format",
    options_hint: "Änderungen werden sofort an Zigbee2MQTT gesendet. Manche Optionen brauchen einen Neustart.",
    done_bridge_option: "Option gespeichert", restart: "Bridge neu starten",
    restart_hint: "Startet nur Zigbee2MQTT neu. Das Zigbee-Netz ist währenddessen kurz nicht erreichbar.", done_restart: "Neustart angefordert",
    read_only_hint: "Die Karte ist schreibgeschützt.", no_events: "Noch keine Ereignisse seit dem Start.",
    ev_device_joined: "Beigetreten", ev_device_leave: "Hat das Netz verlassen", ev_device_interview: "Interview", ev_device_announce: "Meldet sich",
    ev_offline: "Offline", ev_online: "Wieder online", ev_battery_low: "Batterie niedrig", ev_update_available: "Update verfügbar",
    // Popup
    sec_info: "Informationen", sec_device_options: "Geräteoptionen", sec_firmware: "Firmware", sec_remove: "Gerät entfernen",
    new_name: "Neuer Name", rename_entities_hint: "Beim Umbenennen werden {n} Entitäten in Home Assistant mit angepasst:",
    done_renamed: "Umbenannt", done_options: "Optionen gespeichert", no_options: "Dieses Gerät hat keine einstellbaren Optionen.",
    options_device_hint: "Zigbee2MQTT speichert die Optionen in seiner Konfiguration.", no_changes: "Keine Änderungen.",
    remove_hint: "Entfernt das Gerät aus dem Zigbee-Netz. Es muss danach neu angelernt werden.",
    force_remove: "Erzwingen (auch wenn das Gerät nicht antwortet)", done_removed: "Gerät entfernt",
    f_vendor: "Hersteller", f_model: "Modell", f_description: "Produktbeschreibung", f_type: "Typ", f_ieee: "IEEE-Adresse", f_nwk: "Netzwerkadresse",
    f_power: "Stromversorgung", f_firmware: "Firmware-Build", f_lqi: "Signalqualität", f_battery: "Batterie", f_voltage: "Spannung",
    f_available: "Erreichbar", f_last_seen: "Zuletzt gesehen",
    flt_missing: "Fehlt in Zigbee2MQTT", chip_missing: "Fehlt", status_missing: "Fehlt in Zigbee2MQTT (zuletzt bekanntes Gerät)", missing_badge: "fehlt", missing_hint: "Diese Geräte waren bekannt, fehlen aber aktuell in der Zigbee2MQTT-Geräteliste. Sie verschwinden von selbst, sobald sie zurückkehren.", missing_popup_hint: "Dieses Gerät steht nicht mehr in der Geräteliste von Zigbee2MQTT. Angezeigt werden die zuletzt bekannten Daten. Kommt es zurück, verschwindet die Markierung von selbst; mit „Vergessen“ entfernst du es aus dieser Liste.", forget: "Vergessen", forget_all: "Alle fehlenden vergessen", f_missing_since: "Fehlt seit", network: "Netzwerk", network_open: "Zigbee2MQTT-Netzwerkkarte öffnen", open_entity: "Entität in Home Assistant öffnen", open_device: "Gerät in Home Assistant öffnen", ev_device_missing: "Fehlt in Zigbee2MQTT", ev_device_back: "Wieder in der Geräteliste",
    network_tab_hint: "Öffnet die Zigbee2MQTT-Netzwerkkarte (Topologie) in Home Assistant bzw. in einem neuen Tab.", network_no_url: "Noch keine Adresse der Netzwerkkarte bekannt. Trage sie unter Einstellungen → Geräte & Dienste → Zigbee2MQTT Manager → Konfigurieren als „Adresse der Netzwerkkarte“ ein (z. B. http://192.168.1.10:8080/#/network oder /a0d7b954_zigbee2mqtt), oder setze in der Karte `network_url`.",
    net_intro: "Aufbau des Zigbee-Netzes aus den Nachbartabellen der Router. Jeder Router hängt an dem Elternknoten, den er selbst meldet. Meldet er keinen, gilt seine beste Verbindung zum Coordinator (stark, wenige Sprünge) als Näherung.", net_refresh: "Netz neu einlesen", net_refresh_hint: "Zigbee2MQTT fragt dafür jedes Gerät einzeln ab. Das dauert je nach Netz mehrere Minuten und belastet das Zigbee-Netz. Lies es nur ein, wenn du es brauchst.", net_loading: "Netz wird eingelesen (gestartet {t}) …",
    net_updated: "Stand: {t}", net_none: "Das Netz wurde noch nicht eingelesen. Starte die Abfrage mit „Netz neu einlesen“.", net_error_failed: "Zigbee2MQTT hat die Netzwerkkarte nicht geliefert.", net_error_timeout: "Zigbee2MQTT hat nicht rechtzeitig geantwortet (nach 10 Minuten abgebrochen).",
    net_summary: "{routers} Router · {clients} Endgeräte · {links} Verbindungen", net_coordinator: "Coordinator", net_router: "Router", net_cloud: "{n} Endgeräte",
    net_links_routers: "Verbindungen zu Routern", net_end_devices: "Endgeräte", net_rel_parent: "Elternknoten", net_rel_child: "Kind",
    net_rel_sibling: "Nachbar", net_orphan: "Keine Verbindung zum Coordinator bekannt", net_unassigned: "Ohne bekannte Verbindung", net_unassigned_hint: "Diese Endgeräte stehen in keiner Nachbartabelle (z. B. gerade außer Reichweite, neu oder nur kurz aktiv).",
    net_open_tip: "{name} öffnen", net_show_tip: "Endgeräte von {name} anzeigen", net_no_links: "Keine Verbindungen bekannt", net_refresh_done: "Netzwerkkarte aktualisiert",
    net_lqi: "Signal", ev_network_map: "Netzwerkkarte eingelesen", sec_monitor: "Überwachung", ignore_offline: "Offline-Status ignorieren",
    ignore_offline_hint: "Das Gerät gilt nicht als offline: keine Störung, keine Ereignisse, keine Meldung ans Notification Center. Sinnvoll z. B. für Lampen hinter einem Wandschalter.", ignored_badge: "Offline ignoriert", status_ignored: "Offline, wird ignoriert", flt_ignored: "Offline ignoriert",
    net_map_label: "Zigbee-Netzwerkkarte", net_native: "Zigbee2MQTT-Oberfläche öffnen",
    net_zoom_label: "Zoom der Netzwerkkarte", net_zoom_out: "Verkleinern", net_zoom_in: "Vergrößern", net_zoom_fit: "Einpassen", net_zoom_reset: "Auf 100 % zurücksetzen", net_zoom_hint: "Zoom: Regler oder Knöpfe; am Smartphone mit zwei Fingern auseinanderziehen bzw. zusammenschieben, am Desktop Strg + Mausrad. Mit gedrückter Maustaste verschiebst du die Karte in alle Richtungen.",
    status_lost: "Offline – letzte Nachricht {t} (Grenze: {d} Tage), vermutlich nicht mehr im Netz.", lost_badge: "verloren", avail_silent: "nein (seit Tagen keine Nachricht)", flt_lost: "Verloren (lange keine Nachricht)",
    avail_activity: "ja (kürzlich Nachricht empfangen, trotz Offline-Meldung)",
    type_Router: "Router", type_EndDevice: "Endgerät",
    // Expose-Funktionen (Popup)
    sec_exposes: "Funktionen (Expose)", no_exposes: "Dieses Gerät meldet keine Funktionen.",
    exposes_hint: "Alle Funktionen, die Zigbee2MQTT für dieses Gerät bereitstellt, mit dem zuletzt bekannten Wert. Nur Anzeige.",
    exposes_filter: "Funktionen filtern …", exposes_none_match: "Keine Treffer.",
    ex_no_value: "noch kein Wert", ex_read: "Lesen", ex_write: "Schreiben", ex_get: "Abfragen",
    ex_config: "Konfiguration", ex_diagnostic: "Diagnose", ex_on: "an", ex_off: "aus",
    ex_range: "Bereich", ex_values: "Werte", ex_endpoint: "Endpunkt",
    ex_g_light: "Licht", ex_g_switch: "Schalter", ex_g_fan: "Lüfter", ex_g_cover: "Rollo", ex_g_lock: "Schloss", ex_g_climate: "Klima",
    // Mehrere Instanzen
    instance: "Instanz (Stick)",
    // Gruppieren und Filtern (seit 1.1.0)
    group_by: "Gruppieren", group_none: "Keine Gruppierung", group_vendor: "Hersteller", group_class: "Geräteklasse", group_unknown: "Unbekannt",
    chip_disabled: "Deaktiviert", sec_comment: "Beschreibung", comment_ph: "Beschreibung zum Gerät (z. B. Standort, Datum des Batteriewechsels)", comment_hint: "Zigbee2MQTT speichert den Text im Feld „Beschreibung“ (Geräteeinstellung „description“, höchstens 500 Zeichen). Leer lassen entfernt ihn.", done_comment: "Beschreibung gespeichert",
    flt_disabled: "Deaktiviert", flt_stale: "Lange nichts gehört", chip_stale: "Lange still", stale_badge: "lange still", status_disabled: "In Zigbee2MQTT deaktiviert", group_area: "Raum", group_no_area: "Ohne Raum", f_area: "Raum", f_ha_device: "HA-Gerät", f_comment: "Beschreibung", status_silent: "Online laut Zigbee2MQTT, aber lange nichts gehört – zuletzt gesehen {t}.",
    expand_all: "Alle aufklappen", collapse_all: "Alle zuklappen",
    filters: "Filter", filter_active: "{n} aktiv", filter_reset: "Alle Filter zurücksetzen", filter_remove: "Filter entfernen",
    flt_all: "Alle", flt_status: "Status", flt_online: "Online", flt_offline: "Offline",
    flt_power: "Stromversorgung", flt_battery_only: "Nur Batteriegeräte", flt_mains_only: "Nur Netzbetrieb", flt_battery_low: "Batterie niedrig",
    flt_signal: "Signal", flt_sig_good: "Gut (ab 100)", flt_sig_mid: "Mittel (50–99)", flt_sig_weak: "Schwach (unter 50)",
    flt_role: "Netzwerk-Rolle", flt_firmware: "Firmware", flt_fw_available: "Update verfügbar",
    flt_seen: "Zuletzt gesehen", flt_seen_24h: "Vor mehr als 24 Stunden", flt_seen_7d: "Vor mehr als 7 Tagen",
    flt_membership: "Zigbee-Gruppen", flt_no_group: "In keiner Gruppe", flt_vendor: "Hersteller", flt_class: "Geräteklasse",
    flt_hint: "Mehrere Filter gelten gleichzeitig (UND). Ohne aktive Z2M-Verfügbarkeit wird „Online/Offline“ aus „zuletzt gesehen“ abgeleitet, wie beim Statuspunkt. Die Filter gelten für Geräte, Batterie und Updates.",
    cls_light: "Lampen", cls_switch: "Steckdosen & Schalter", cls_climate: "Heizung & Klima", cls_cover: "Rollos & Jalousien", cls_lock: "Schlösser",
    cls_fan: "Lüfter", cls_remote: "Taster & Fernbedienungen", cls_sensor: "Sensoren", cls_other: "Sonstige",
    // Schalter in den Funktionen, Entitäten kopieren (seit 1.1.0)
    ex_set_on: "An", ex_set_off: "Aus",
    exposes_hint_switch: "Alle Funktionen, die Zigbee2MQTT für dieses Gerät bereitstellt, mit dem zuletzt bekannten Wert. Schalter lassen sich direkt umlegen und wirken sofort am Gerät.",
    sec_entities: "Entitäten (für Automationen)", entities_hint: "Entitäts-Namen aus Home Assistant. Mit dem Symbol kopierst du einen Namen in die Zwischenablage, zum Beispiel für Automationen oder Skripte.",
    no_entities: "Keine Home-Assistant-Entitäten gefunden (ist die MQTT-Erkennung aktiv?).",
    copy: "In die Zwischenablage kopieren", copy_all: "Alle kopieren", copy_entities: "Entitäts-Namen kopieren",
    copied: "Kopiert: {v}", copied_n: "{n} Entitäten kopiert",
    copy_failed: "Kopieren nicht möglich. Der Browser erlaubt die Zwischenablage nur über HTTPS.", copy_manual: "Zum Kopieren markieren (Strg+C):",
    // Notification Center (seit 1.2.0)
    nc_title: "Notification Center", nc_detected: "erkannt", nc_not_installed: "nicht installiert",
    nc_master: "Meldungen senden", nc_types: "Meldungsarten",
    nc_hint: "Das Notification Center sammelt Meldungen und verteilt sie weiter. Hier legst du fest, was dieser Manager meldet. Die Liste ist nach Dringlichkeit sortiert, Kritisches steht oben.",
    nc_missing_hint: "Das Notification Center ist nicht installiert. Die Schalter wirken, sobald es installiert ist; ohne passiert nichts.",
    nc_saved: "Gespeichert",
    nc_sev_critical: "Kritisch", nc_sev_warning: "Warnung", nc_sev_info: "Info", nc_sev_ok: "OK",
    // Experimentell (seit 1.4.0)
    exp_title: "Experimentell",
    exp_badge: "Experimentell",
    exp_hint: "Diese Funktionen sind ungeprüft und standardmäßig aus. Schalte nur ein, was du testen willst; Rückmeldungen sind willkommen.",
    exp_f_expose_numeric_edit: "Zahlenwerte bearbeiten",
    exp_f_expose_numeric_edit_desc: "Schreibbare Zahlenfunktionen (z. B. Helligkeit oder Offset) lassen sich im Popup unter „Funktionen“ per Schieberegler oder durch direkte Eingabe ändern, auch negative Werte. Dasselbe gilt für Zahlen in den Geräteoptionen.",
    exp_f_list_columns: "Mehrspaltige Geräteliste",
    exp_f_list_columns_desc: "Zeigt die Geräteliste auf breiten Bildschirmen in mehreren Spalten. Die Anzahl stellst du im Karteneditor ein (Automatisch oder 1 bis 4); im Seitenleisten-Eintrag gilt Automatisch.",
    ex_num_set: "Setzen",
    ex_num_invalid: "Ungültiger Wert",
    exposes_hint_numeric: "Zahlenwerte änderst du direkt: Wert eingeben, „Setzen“ drücken oder Enter. Der Wert wirkt sofort am Gerät.",
  },
  en: {
    st_mains: "Mains powered",
    st_battery_powered: "Battery powered",
    tab_statistics: "Statistics",
    st_hint: "Evaluation of the currently known devices and the most recently read network map.",
    st_overview: "Overview",
    st_avail_hint: "Zigbee2MQTT reports no availability for these devices. Enable `availability: true` in Zigbee2MQTT to see Online and Offline.",
    st_kinds: "Device types",
    st_weakest: "Weakest signal",
    st_b_full: "Full",
    st_b_ok: "OK",
    st_b_low: "Low",
    st_b_crit: "Critical",
    st_lowest: "Lowest battery levels",
    st_activity: "Activity",
    st_seen_hour: "Last hour",
    st_seen_day: "Last 24 hours",
    st_seen_older: "Older than 24 hours",
    st_chatty: "Most messages (since start)",
    st_chatty_none: "No messages counted yet. Counting starts when the feature is switched on and restarts with every restart.",
    st_models: "Most common models",
    st_links: "Links",
    st_avg_link: "Avg. link signal",
    st_depth: "Routers by level",
    st_depth_n: "Level {n}",
    fb_given: "Feedback given",
    fb_sent_question: "Did you submit the report?",
    fb_sent_yes: "Yes, submitted",
    fb_sent_no: "No",
    st_busiest: "Most end devices per router",
    st_no_network: "The network map has not been read yet. Read it in the “Network” tab.",
    st_fw_none: "No OTA support",
    st_vendors_n: "{n} manufacturers",
    img_title: "Picture",
    img_upload: "Upload",
    img_camera: "Take photo",
    img_remove: "Remove picture",
    img_hint: "The picture is scaled down before saving (at most 640 pixels) and replaces the default image in the list and popup.",
    img_saved: "Picture saved",
    img_removed: "Picture removed",
    img_error: "The picture could not be processed.",
    img_camera_denied: "No access to the camera. Allow it in the browser or choose “Upload”.",
    img_capture: "Capture",
    exp_f_device_images: "Custom device pictures",
    exp_f_device_images_desc: "In a device's popup, under “Picture”, you can upload your own picture or take one with the camera. It is scaled down before upload and replaces the default image in the card.",
    exp_f_statistics_tab: "Statistics tab",
    exp_f_statistics_tab_desc: "Shows the “Statistics” tab with evaluations of devices, signal, batteries, activity and network.",
    net_parent_reported: "Parent (reported): {name}",
    net_parent_estimated: "No parent reported, estimated from the best link: {name}",
    net_parent_path: "Cheapest path would be via {name}",
    connecting: "Connecting …",
    error_generic: "Action failed.",
    tab_devices: "Devices", tab_battery: "Battery", tab_updates: "Updates",
    tab_groups: "Groups", tab_bindings: "Bindings", tab_bridge: "Settings",
    exp_f_network_parents: "Network tree by reported parent nodes",
    exp_f_external_broker: "External MQTT broker",
    exp_f_notification_center: "Notification Center connection",
    exp_f_category_toggles: "Show or hide categories in the settings",
    exp_g_devices: "Devices",
    exp_g_views: "Views",
    exp_g_background: "Background",
    cat_card_title: "Categories",
    cat_card_hint: "Applies to this browser only. Set categories and appearance for everyone in the card editor.",
    cols_user: "Device list columns", cols_card: "As in the card editor", cols_one: "1 (multi-column off)", cols_auto: "Automatic",
    chip_devices: "Devices", chip_offline: "Offline", chip_low_battery: "Low battery", chip_updates: "Updates",
    search: "Search name, model or IEEE", sort: "Sort",
    sort_name_asc: "Name A–Z", sort_name_desc: "Name Z–A", sort_battery_asc: "Battery (lowest first)",
    sort_lqi_asc: "Signal (weakest first)", sort_last_seen_desc: "Last seen (newest first)",
    sort_last_seen_asc: "Last seen (oldest first)", sort_ota: "Update status",
    no_data: "No data from Zigbee2MQTT yet. Is the bridge running?", no_results: "No matches.",
    show_more: "Show {n} more",
    status_online: "Online (per Zigbee2MQTT)", status_offline: "Offline (per Zigbee2MQTT)", status_seen: "Probably online – last seen {t}. Z2M availability is not enabled.", status_stale: "Not heard from in a long time – last seen {t}. Z2M availability is not enabled.", status_unknown: "Status unknown – no message received yet.",
    offline: "offline", online: "online", unknown: "unknown", inactive: "inactive", interviewing: "Interviewing", disabled: "disabled",
    never: "never", yes: "yes", no: "no", close: "Close", save: "Save", add: "Add", cancel: "Cancel",
    confirm: "Sure?", loading: "Loading …", details: "Details", remove: "Remove device", rename: "Rename",
    group: "Group",
    bridge_error: "No connection to the integration", bridge_offline: "Zigbee2MQTT bridge offline",
    bridge_offline_hint: "The bridge is not responding. Values shown come from the cache.",
    bridge_incompatible: "Zigbee2MQTT version not supported",
    bridge_incompatible_hint: "Detected version {v} – Zigbee2MQTT 2.x is required.",
    pairing_active: "Pairing active", pairing_start: "Start pairing", pairing_stop: "Stop pairing", until: "until {time}",
    restart_required: "Restart required", restart_required_hint: "Zigbee2MQTT reports changed options that need a restart.",
    job_check: "Firmware check running", job_update: "Installing firmware updates",
    check_all: "Check all for updates", checking: "Check started …", update_all: "Install {n} updates one by one",
    update_all_hint: "Updates are installed one after another, never in parallel. Devices should stay powered and in range.",
    install: "Install", check: "Check for update", update_now: "Install update",
    ota_available: "Update available", ota_updating: "Updating", ota_scheduled: "Scheduled", ota_idle: "Up to date",
    ota_unknown: "Not checked", ota_unsupported: "This device does not support OTA updates.",
    update_confirm: "While updating, the device must stay powered and within range.",
    update_found: "Update available", no_update: "No update available", done_update: "Update finished",
    group_name: "Name of the new group", group_create: "Create group", group_delete: "Delete group", group_empty: "This group has no members yet.",
    group_add_member: "Add device", remove_member: "Remove from group", no_groups: "No groups yet.",
    group_broadcast_hint: "Groups send commands as a broadcast to all members at once.", done_group: "Group updated",
    no_groups_device: "Not a member of any group.",
    no_bindings: "No bindings.", no_bindings_device: "No bindings set up.",
    bindings_hint: "Bindings link devices directly (e.g. switch → light) and work even without Home Assistant.",
    bind: "Bind", unbind: "Unbind", bind_target: "Target (device or group)", pick_target: "Please pick a target.",
    bind_hint: "Without a selection all matching clusters are bound. Wake battery devices first by pressing a button.",
    done_bound: "Bound", done_unbound: "Binding removed",
    sec_app: "App version", f_integration_version: "Integration", f_card_version: "Card", f_latest_version: "Latest version",
    app_up_to_date: "Up to date", app_update_available: "Update available: {v}", app_check_failed: "Check failed (GitHub not reachable)", app_not_checked: "not checked yet",
    f_checked: "Last checked", app_check_now: "Check now", app_checking: "Checking for a new version …", app_release: "View release",
    app_update_hint: "Update via HACS (integration) and restart Home Assistant. Then reload the browser (Ctrl+F5).",
    z2m_update_available: "Update available: {v}", z2m_update_hint: "Update Zigbee2MQTT manually on its server or in the Docker container, not via HACS.",
    z2m_check_now: "Check now", z2m_check_failed: "Check not possible", z2m_release: "View release",
    app_mismatch: "Card ({card}) and integration ({integration}) have different versions. Clear the browser cache (Ctrl+F5) or reload the app.",
    sec_status: "Status", sec_pairing: "Pairing", sec_options: "Bridge options", sec_maintenance: "Maintenance", sec_events: "Events",
    f_status: "Status", f_version: "Zigbee2MQTT version", f_coordinator: "Coordinator", f_base_topic: "Base topic", f_pairing: "Pairing",
    pairing_hint: "Pairing mode stays active for 254 seconds at most.",
    opt_log_level: "Log level", opt_last_seen: "“Last seen” format",
    options_hint: "Changes are sent to Zigbee2MQTT right away. Some options need a restart.",
    done_bridge_option: "Option saved", restart: "Restart bridge",
    restart_hint: "Restarts Zigbee2MQTT only. The Zigbee network is briefly unreachable.", done_restart: "Restart requested",
    read_only_hint: "This card is read-only.", no_events: "No events since startup.",
    ev_device_joined: "Joined", ev_device_leave: "Left the network", ev_device_interview: "Interview", ev_device_announce: "Announced",
    ev_offline: "Offline", ev_online: "Back online", ev_battery_low: "Battery low", ev_update_available: "Update available",
    sec_info: "Information", sec_device_options: "Device options", sec_firmware: "Firmware", sec_remove: "Remove device",
    new_name: "New name", rename_entities_hint: "Renaming also updates {n} entities in Home Assistant:",
    done_renamed: "Renamed", done_options: "Options saved", no_options: "This device has no configurable options.",
    options_device_hint: "Zigbee2MQTT stores these options in its configuration.", no_changes: "No changes.",
    remove_hint: "Removes the device from the Zigbee network. It has to be paired again afterwards.",
    force_remove: "Force (even if the device does not respond)", done_removed: "Device removed",
    f_vendor: "Vendor", f_model: "Model", f_description: "Product description", f_type: "Type", f_ieee: "IEEE address", f_nwk: "Network address",
    f_power: "Power source", f_firmware: "Firmware build", f_lqi: "Link quality", f_battery: "Battery", f_voltage: "Voltage",
    f_available: "Reachable", f_last_seen: "Last seen",
    flt_missing: "Missing in Zigbee2MQTT", chip_missing: "Missing", status_missing: "Missing in Zigbee2MQTT (last known device)", missing_badge: "missing", missing_hint: "These devices were known but are currently missing from the Zigbee2MQTT device list. They disappear from here by themselves once they return.", missing_popup_hint: "This device is no longer in the Zigbee2MQTT device list. The last known data is shown. If it comes back, the marker disappears by itself; use \"Forget\" to remove it from this list.", forget: "Forget", forget_all: "Forget all missing", f_missing_since: "Missing since", network: "Network", network_open: "Open the Zigbee2MQTT network map", open_entity: "Open entity in Home Assistant", open_device: "Open device in Home Assistant", ev_device_missing: "Missing in Zigbee2MQTT", ev_device_back: "Back in the device list",
    network_tab_hint: "Opens the Zigbee2MQTT network map (topology) in Home Assistant or in a new tab.", network_no_url: "No network map address known yet. Enter it under Settings → Devices & services → Zigbee2MQTT Manager → Configure as \"Network map address\" (e.g. http://192.168.1.10:8080/#/network or /a0d7b954_zigbee2mqtt), or set `network_url` in the card.",
    net_intro: "Structure of the Zigbee network, read from the routers' neighbour tables. Each router hangs off the parent it reports itself. If it reports none, its best link to the coordinator (strong, few hops) is used as an approximation.", net_refresh: "Re-read network", net_refresh_hint: "Zigbee2MQTT queries every device one by one for this. Depending on the network it takes several minutes and puts load on the Zigbee network. Only read it when you need it.", net_loading: "Reading the network (started {t}) …",
    net_updated: "As of {t}", net_none: "The network has not been read yet. Start the query with “Re-read network”.", net_error_failed: "Zigbee2MQTT did not deliver the network map.", net_error_timeout: "Zigbee2MQTT did not answer in time (aborted after 10 minutes).",
    net_summary: "{routers} routers · {clients} end devices · {links} links", net_coordinator: "Coordinator", net_router: "Router", net_cloud: "{n} end devices",
    net_links_routers: "Links to routers", net_end_devices: "End devices", net_rel_parent: "Parent", net_rel_child: "Child",
    net_rel_sibling: "Neighbour", net_orphan: "No connection to the coordinator known", net_unassigned: "No known connection", net_unassigned_hint: "These end devices appear in no neighbour table (e.g. out of range right now, new or only briefly active).",
    net_open_tip: "Open {name}", net_show_tip: "Show end devices of {name}", net_no_links: "No links known", net_refresh_done: "Network map updated",
    net_lqi: "Signal", ev_network_map: "Network map read", sec_monitor: "Monitoring", ignore_offline: "Ignore offline status",
    ignore_offline_hint: "The device does not count as offline: no problem state, no events, no Notification Center message. Useful e.g. for lamps behind a wall switch.", ignored_badge: "Offline ignored", status_ignored: "Offline, ignored", flt_ignored: "Offline ignored",
    net_map_label: "Zigbee network map", net_native: "Open the Zigbee2MQTT interface",
    net_zoom_label: "Network map zoom", net_zoom_out: "Zoom out", net_zoom_in: "Zoom in", net_zoom_fit: "Fit", net_zoom_reset: "Reset to 100 %", net_zoom_hint: "Zoom: slider or buttons; on a phone pinch with two fingers, on desktop Ctrl + mouse wheel. Hold the mouse button and drag to move the map in any direction.",
    status_lost: "Offline – last message {t} (limit: {d} days), probably no longer in the network.", lost_badge: "lost", avail_silent: "no (no message for days)", flt_lost: "Lost (no message for a long time)",
    avail_activity: "yes (message received recently, despite offline report)",
    type_Router: "Router", type_EndDevice: "End device",
    sec_exposes: "Features (exposes)", no_exposes: "This device reports no features.",
    exposes_hint: "All features Zigbee2MQTT exposes for this device, with the last known value. Display only.",
    exposes_filter: "Filter features …", exposes_none_match: "No matches.",
    ex_no_value: "no value yet", ex_read: "Read", ex_write: "Write", ex_get: "Query",
    ex_config: "Configuration", ex_diagnostic: "Diagnostic", ex_on: "on", ex_off: "off",
    ex_range: "Range", ex_values: "Values", ex_endpoint: "Endpoint",
    ex_g_light: "Light", ex_g_switch: "Switch", ex_g_fan: "Fan", ex_g_cover: "Cover", ex_g_lock: "Lock", ex_g_climate: "Climate",
    instance: "Instance (stick)",
    // Grouping and filters (since 1.1.0)
    group_by: "Group by", group_none: "No grouping", group_vendor: "Manufacturer", group_class: "Device class", group_unknown: "Unknown",
    chip_disabled: "Disabled", sec_comment: "Description", comment_ph: "Description for this device (e.g. location, battery change date)", comment_hint: "Zigbee2MQTT stores the text in the \"Description\" field, i.e. the device setting \"description\" (up to 500 characters). Leave it empty to remove it.", done_comment: "Description saved",
    flt_disabled: "Disabled", flt_stale: "Not heard for long", chip_stale: "Silent", stale_badge: "silent", status_disabled: "Disabled in Zigbee2MQTT", group_area: "Area", group_no_area: "No area", f_area: "Area", f_ha_device: "HA device", f_comment: "Description", status_silent: "Online according to Zigbee2MQTT, but not heard from in a long time – last seen {t}.",
    expand_all: "Expand all", collapse_all: "Collapse all",
    filters: "Filters", filter_active: "{n} active", filter_reset: "Reset all filters", filter_remove: "Remove filter",
    flt_all: "All", flt_status: "Status", flt_online: "Online", flt_offline: "Offline",
    flt_power: "Power source", flt_battery_only: "Battery devices only", flt_mains_only: "Mains-powered only", flt_battery_low: "Low battery",
    flt_signal: "Signal", flt_sig_good: "Good (100+)", flt_sig_mid: "Medium (50–99)", flt_sig_weak: "Weak (below 50)",
    flt_role: "Network role", flt_firmware: "Firmware", flt_fw_available: "Update available",
    flt_seen: "Last seen", flt_seen_24h: "More than 24 hours ago", flt_seen_7d: "More than 7 days ago",
    flt_membership: "Zigbee groups", flt_no_group: "Not in any group", flt_vendor: "Manufacturer", flt_class: "Device class",
    flt_hint: "Several filters apply together (AND). Without Z2M availability enabled, online/offline is derived from “last seen”, like the status dot. Filters apply to Devices, Battery and Updates.",
    cls_light: "Lights", cls_switch: "Plugs & switches", cls_climate: "Heating & climate", cls_cover: "Blinds & covers", cls_lock: "Locks",
    cls_fan: "Fans", cls_remote: "Buttons & remotes", cls_sensor: "Sensors", cls_other: "Other",
    // Switches in the features, copy entities (since 1.1.0)
    ex_set_on: "On", ex_set_off: "Off",
    exposes_hint_switch: "All features Zigbee2MQTT exposes for this device, with the last known value. Switches can be toggled directly and take effect on the device immediately.",
    sec_entities: "Entities (for automations)", entities_hint: "Entity names from Home Assistant. Use the icon to copy a name to the clipboard, for example for automations or scripts.",
    no_entities: "No Home Assistant entities found (is MQTT discovery enabled?).",
    copy: "Copy to clipboard", copy_all: "Copy all", copy_entities: "Copy entity names",
    copied: "Copied: {v}", copied_n: "{n} entities copied",
    copy_failed: "Copying failed. The browser only allows clipboard access over HTTPS.", copy_manual: "Select to copy (Ctrl+C):",
    // Notification Center (since 1.2.0)
    nc_title: "Notification Center", nc_detected: "detected", nc_not_installed: "not installed",
    nc_master: "Send notifications", nc_types: "Notification types",
    nc_hint: "The Notification Center collects notifications and passes them on. Here you decide what this manager reports. The list is sorted by urgency, critical items first.",
    nc_missing_hint: "The Notification Center is not installed. The switches take effect once it is installed; without it nothing happens.",
    nc_saved: "Saved",
    nc_sev_critical: "Critical", nc_sev_warning: "Warning", nc_sev_info: "Info", nc_sev_ok: "OK",
    // Experimentell (seit 1.4.0)
    exp_title: "Experimental",
    exp_badge: "Experimental",
    exp_hint: "These features are untested and off by default. Only switch on what you want to try; feedback is welcome.",
    exp_f_expose_numeric_edit: "Edit numeric values",
    exp_f_expose_numeric_edit_desc: "Writable numeric features (e.g. brightness or offset) can be changed in the popup under “Features” with a slider or by typing a value, negative values included. The same applies to numbers in the device options.",
    exp_f_list_columns: "Multi-column device list",
    exp_f_list_columns_desc: "Shows the device list in several columns on wide screens. Set the number in the card editor (Automatic or 1 to 4); the sidebar entry uses Automatic.",
    ex_num_set: "Set",
    ex_num_invalid: "Invalid value",
    exposes_hint_numeric: "Numeric values can be changed directly: enter a value and press “Set” or Enter. The value takes effect on the device immediately.",
  },
  nl: {
    st_mains: "Netvoeding",
    st_battery_powered: "Batterijvoeding",
    tab_statistics: "Statistieken",
    st_hint: "Overzicht van de momenteel bekende apparaten en de laatst gelezen netwerkkaart.",
    st_overview: "Overzicht",
    st_avail_hint: "Zigbee2MQTT meldt voor deze apparaten geen beschikbaarheid. Zet in Zigbee2MQTT `availability: true` aan, dan verschijnen Online en Offline.",
    st_kinds: "Apparaattypen",
    st_weakest: "Zwakste signaal",
    st_b_full: "Vol",
    st_b_ok: "Goed",
    st_b_low: "Laag",
    st_b_crit: "Kritiek",
    st_lowest: "Laagste batterijniveaus",
    st_activity: "Activiteit",
    st_seen_hour: "Laatste uur",
    st_seen_day: "Laatste 24 uur",
    st_seen_older: "Ouder dan 24 uur",
    st_chatty: "Meeste berichten (sinds start)",
    st_chatty_none: "Nog geen berichten geteld. Het tellen begint zodra de functie wordt ingeschakeld en begint na elke herstart opnieuw.",
    st_models: "Meest voorkomende modellen",
    st_links: "Verbindingen",
    st_avg_link: "Gem. signaal van de verbindingen",
    st_depth: "Routers per niveau",
    st_depth_n: "Niveau {n}",
    fb_given: "Feedback gegeven",
    fb_sent_question: "Heb je de melding verstuurd?",
    fb_sent_yes: "Ja, verstuurd",
    fb_sent_no: "Nee",
    st_busiest: "Meeste eindapparaten per router",
    st_no_network: "De netwerkkaart is nog niet gelezen. Lees hem in op het tabblad “Netwerk”.",
    st_fw_none: "Zonder OTA-ondersteuning",
    st_vendors_n: "{n} fabrikanten",
    img_title: "Afbeelding",
    img_upload: "Uploaden",
    img_camera: "Foto maken",
    img_remove: "Afbeelding verwijderen",
    img_hint: "De afbeelding wordt vóór het opslaan verkleind (maximaal 640 pixels) en vervangt de standaardafbeelding in lijst en pop-up.",
    img_saved: "Afbeelding opgeslagen",
    img_removed: "Afbeelding verwijderd",
    img_error: "De afbeelding kon niet worden verwerkt.",
    img_camera_denied: "Geen toegang tot de camera. Sta dit toe in de browser of kies “Uploaden”.",
    img_capture: "Opnemen",
    exp_f_device_images: "Eigen apparaatafbeeldingen",
    exp_f_device_images_desc: "In de pop-up van een apparaat kun je onder “Afbeelding” een eigen afbeelding uploaden of met de camera maken. Ze wordt vóór het uploaden verkleind en vervangt in de kaart de standaardafbeelding.",
    exp_f_statistics_tab: "Tabblad Statistieken",
    exp_f_statistics_tab_desc: "Toont het tabblad “Statistieken” met overzichten over apparaten, signaal, batterijen, activiteit en netwerk.",
    net_parent_reported: "Bovenliggend knooppunt (gemeld): {name}",
    net_parent_estimated: "Geen bovenliggend knooppunt gemeld, geschat via de beste verbinding: {name}",
    net_parent_path: "Voordeligste route zou via {name} lopen",
    connecting: "Verbinden …",
    error_generic: "Actie mislukt.",
    tab_devices: "Apparaten", tab_battery: "Batterij", tab_updates: "Updates",
    tab_groups: "Groepen", tab_bindings: "Bindings", tab_bridge: "Instellingen",
    exp_f_network_parents: "Netwerkboom op gemelde bovenliggende knooppunten",
    exp_f_external_broker: "Externe MQTT-broker",
    exp_f_notification_center: "Koppeling met het Notification Center",
    exp_f_category_toggles: "Categorieën in de instellingen tonen of verbergen",
    exp_g_devices: "Apparaten",
    exp_g_views: "Weergaven",
    exp_g_background: "Achtergrond",
    cat_card_title: "Categorieën",
    cat_card_hint: "Geldt alleen in deze browser. Categorieën en weergave voor iedereen stel je in de kaarteditor in.",
    cols_user: "Kolommen van de apparatenlijst", cols_card: "Zoals in de kaarteditor", cols_one: "1 (meerdere kolommen uit)", cols_auto: "Automatisch",
    chip_devices: "Apparaten", chip_offline: "Offline", chip_low_battery: "Batterij laag", chip_updates: "Updates",
    search: "Zoek op naam, model of IEEE", sort: "Sortering",
    sort_name_asc: "Naam A–Z", sort_name_desc: "Naam Z–A", sort_battery_asc: "Batterij (laagste eerst)",
    sort_lqi_asc: "Signaal (zwakste eerst)", sort_last_seen_desc: "Laatst gezien (nieuwste eerst)",
    sort_last_seen_asc: "Laatst gezien (oudste eerst)", sort_ota: "Updatestatus",
    no_data: "Nog geen gegevens van Zigbee2MQTT. Draait de bridge?", no_results: "Geen resultaten.",
    show_more: "{n} meer tonen",
    status_online: "Online (volgens Zigbee2MQTT)", status_offline: "Offline (volgens Zigbee2MQTT)", status_seen: "Waarschijnlijk online – laatst gezien {t}. De Z2M-beschikbaarheid is niet actief.", status_stale: "Lang niets gehoord – laatst gezien {t}. De Z2M-beschikbaarheid is niet actief.", status_unknown: "Status onbekend – nog geen bericht ontvangen.",
    offline: "offline", online: "online", unknown: "onbekend", inactive: "inactief", interviewing: "Interview", disabled: "uitgeschakeld",
    never: "nog nooit", yes: "ja", no: "nee", close: "Sluiten", save: "Opslaan", add: "Toevoegen", cancel: "Annuleren",
    confirm: "Zeker weten?", loading: "Laden …", details: "Details", remove: "Apparaat verwijderen", rename: "Hernoemen",
    group: "Groep",
    // Banner
    bridge_error: "Geen verbinding met de integratie", bridge_offline: "Zigbee2MQTT-bridge offline",
    bridge_offline_hint: "De bridge meldt zich niet. Getoonde waarden komen uit de cache.",
    bridge_incompatible: "Zigbee2MQTT-versie wordt niet ondersteund",
    bridge_incompatible_hint: "Versie {v} gevonden – Zigbee2MQTT 2.x is vereist.",
    pairing_active: "Koppelen actief", pairing_start: "Koppelen starten", pairing_stop: "Koppelen stoppen", until: "tot {time}",
    restart_required: "Herstart vereist", restart_required_hint: "Zigbee2MQTT meldt gewijzigde opties die een herstart nodig hebben.",
    job_check: "Firmwarecontrole bezig", job_update: "Firmware-updates worden geïnstalleerd",
    // Updates
    check_all: "Alles op updates controleren", checking: "Controle gestart …", update_all: "{n} updates na elkaar installeren",
    update_all_hint: "Updates worden na elkaar geïnstalleerd, nooit tegelijk. Apparaten moeten stroom hebben en binnen bereik blijven.",
    install: "Installeren", check: "Op update controleren", update_now: "Update installeren",
    ota_available: "Update beschikbaar", ota_updating: "Wordt bijgewerkt", ota_scheduled: "Gepland", ota_idle: "Actueel",
    ota_unknown: "Niet gecontroleerd", ota_unsupported: "Dit apparaat ondersteunt geen OTA-updates.",
    update_confirm: "Tijdens de update moet het apparaat stroom hebben en binnen bereik blijven.",
    update_found: "Update beschikbaar", no_update: "Geen update beschikbaar", done_update: "Update voltooid",
    // Groepen
    group_name: "Naam van de nieuwe groep", group_create: "Groep aanmaken", group_delete: "Groep verwijderen", group_empty: "Deze groep heeft nog geen leden.",
    group_add_member: "Apparaat toevoegen", remove_member: "Uit groep verwijderen", no_groups: "Geen groepen aanwezig.",
    group_broadcast_hint: "Groepen sturen opdrachten als broadcast tegelijk naar alle leden.", done_group: "Groep bijgewerkt",
    no_groups_device: "Geen lid van een groep.",
    // Bindings
    no_bindings: "Geen bindings aanwezig.", no_bindings_device: "Geen bindings ingesteld.",
    bindings_hint: "Bindings koppelen apparaten rechtstreeks (bijv. schakelaar → lamp) en werken ook zonder Home Assistant.",
    bind: "Koppelen", unbind: "Loskoppelen", bind_target: "Doel (apparaat of groep)", pick_target: "Kies een doel.",
    bind_hint: "Zonder keuze worden alle passende clusters gekoppeld. Maak batterijapparaten eerst wakker met een druk op de knop.",
    done_bound: "Gekoppeld", done_unbound: "Koppeling verbroken",
    // Bridge
    sec_app: "App-versie", f_integration_version: "Integratie", f_card_version: "Kaart", f_latest_version: "Nieuwste versie",
    app_up_to_date: "Actueel", app_update_available: "Update beschikbaar: {v}", app_check_failed: "Controle niet mogelijk (GitHub niet bereikbaar)", app_not_checked: "nog niet gecontroleerd",
    f_checked: "Laatst gecontroleerd", app_check_now: "Nu controleren", app_checking: "Controleren op nieuwe versie …", app_release: "Release bekijken",
    app_update_hint: "Werk bij via HACS (integratie) en start Home Assistant opnieuw op. Laad daarna de browser opnieuw (Ctrl+F5).",
    app_mismatch: "Kaart ({card}) en integratie ({integration}) hebben verschillende versies. Leeg de browsercache (Ctrl+F5) of laad de app opnieuw.",
    sec_status: "Status", sec_pairing: "Koppelen", sec_options: "Bridge-opties", sec_maintenance: "Onderhoud", sec_events: "Gebeurtenissen",
    f_status: "Status", f_version: "Zigbee2MQTT-versie", f_coordinator: "Coördinator", f_base_topic: "Base-topic", f_pairing: "Koppelen",
    pairing_hint: "De koppelmodus blijft maximaal 254 seconden actief.",
    opt_log_level: "Logniveau", opt_last_seen: "Formaat „laatst gezien“",
    options_hint: "Wijzigingen worden direct naar Zigbee2MQTT gestuurd. Sommige opties vereisen een herstart.",
    done_bridge_option: "Optie opgeslagen", restart: "Bridge herstarten",
    restart_hint: "Herstart alleen Zigbee2MQTT. Het Zigbee-netwerk is daarbij kort niet bereikbaar.", done_restart: "Herstart aangevraagd",
    read_only_hint: "De kaart is alleen-lezen.", no_events: "Nog geen gebeurtenissen sinds de start.",
    ev_device_joined: "Toegetreden", ev_device_leave: "Heeft het netwerk verlaten", ev_device_interview: "Interview", ev_device_announce: "Meldt zich",
    ev_offline: "Offline", ev_online: "Weer online", ev_battery_low: "Batterij laag", ev_update_available: "Update beschikbaar",
    // Popup
    sec_info: "Informatie", sec_device_options: "Apparaatopties", sec_firmware: "Firmware", sec_remove: "Apparaat verwijderen",
    new_name: "Nieuwe naam", rename_entities_hint: "Bij het hernoemen worden {n} entiteiten in Home Assistant mee aangepast:",
    done_renamed: "Hernoemd", done_options: "Opties opgeslagen", no_options: "Dit apparaat heeft geen instelbare opties.",
    options_device_hint: "Zigbee2MQTT slaat de opties op in zijn configuratie.", no_changes: "Geen wijzigingen.",
    remove_hint: "Verwijdert het apparaat uit het Zigbee-netwerk. Daarna moet het opnieuw worden aangemeld.",
    force_remove: "Forceren (ook als het apparaat niet reageert)", done_removed: "Apparaat verwijderd",
    f_vendor: "Fabrikant", f_model: "Model", f_description: "Productbeschrijving", f_type: "Type", f_ieee: "IEEE-adres", f_nwk: "Netwerkadres",
    f_power: "Voeding", f_firmware: "Firmware-build", f_lqi: "Signaalkwaliteit", f_battery: "Batterij", f_voltage: "Spanning",
    f_available: "Bereikbaar", f_last_seen: "Laatst gezien",
    flt_missing: "Ontbreekt in Zigbee2MQTT", chip_missing: "Ontbreekt", status_missing: "Ontbreekt in Zigbee2MQTT (laatst bekend apparaat)", missing_badge: "ontbreekt", missing_hint: "Deze apparaten waren bekend, maar ontbreken nu in de apparatenlijst van Zigbee2MQTT. Ze verdwijnen vanzelf zodra ze terugkomen.", missing_popup_hint: "Dit apparaat staat niet meer in de apparatenlijst van Zigbee2MQTT. De laatst bekende gegevens worden getoond. Komt het terug, dan verdwijnt de markering vanzelf; met „Vergeten” haal je het uit deze lijst.", forget: "Vergeten", forget_all: "Alle ontbrekende vergeten", f_missing_since: "Ontbreekt sinds", network: "Netwerk", network_open: "Zigbee2MQTT-netwerkkaart openen", open_entity: "Entiteit openen in Home Assistant", open_device: "Apparaat openen in Home Assistant", ev_device_missing: "Ontbreekt in Zigbee2MQTT", ev_device_back: "Weer in de apparatenlijst",
    network_tab_hint: "Opent de Zigbee2MQTT-netwerkkaart (topologie) in Home Assistant of in een nieuw tabblad.", network_no_url: "Nog geen adres van de netwerkkaart bekend. Vul het in onder Instellingen → Apparaten & services → Zigbee2MQTT Manager → Configureren als „Adres van de netwerkkaart” (bijv. http://192.168.1.10:8080/#/network of /a0d7b954_zigbee2mqtt), of stel `network_url` in de kaart in.",
    net_intro: "Opbouw van het Zigbee-netwerk uit de buurtabellen van de routers. Elke router hangt aan het bovenliggende knooppunt dat hij zelf meldt. Meldt hij er geen, dan geldt zijn beste verbinding met de coordinator (sterk, weinig sprongen) als benadering.", net_refresh: "Netwerk opnieuw inlezen", net_refresh_hint: "Zigbee2MQTT bevraagt hiervoor elk apparaat afzonderlijk. Dat duurt afhankelijk van het netwerk enkele minuten en belast het Zigbee-netwerk. Lees het alleen in als je het nodig hebt.", net_loading: "Netwerk wordt ingelezen (gestart {t}) …",
    net_updated: "Stand: {t}", net_none: "Het netwerk is nog niet ingelezen. Start de opdracht met „Netwerk opnieuw inlezen”.", net_error_failed: "Zigbee2MQTT heeft de netwerkkaart niet geleverd.", net_error_timeout: "Zigbee2MQTT antwoordde niet op tijd (afgebroken na 10 minuten).",
    net_summary: "{routers} routers · {clients} eindapparaten · {links} verbindingen", net_coordinator: "Coordinator", net_router: "Router", net_cloud: "{n} eindapparaten",
    net_links_routers: "Verbindingen met routers", net_end_devices: "Eindapparaten", net_rel_parent: "Ouder", net_rel_child: "Kind",
    net_rel_sibling: "Buur", net_orphan: "Geen verbinding met de coordinator bekend", net_unassigned: "Zonder bekende verbinding", net_unassigned_hint: "Deze eindapparaten staan in geen enkele buurtabel (bijv. nu buiten bereik, nieuw of maar kort actief).",
    net_open_tip: "{name} openen", net_show_tip: "Eindapparaten van {name} tonen", net_no_links: "Geen verbindingen bekend", net_refresh_done: "Netwerkkaart bijgewerkt",
    net_lqi: "Signaal", ev_network_map: "Netwerkkaart ingelezen", sec_monitor: "Bewaking", ignore_offline: "Offline-status negeren",
    ignore_offline_hint: "Het apparaat geldt niet als offline: geen storing, geen gebeurtenissen, geen melding aan het Notification Center. Handig bijv. voor lampen achter een wandschakelaar.", ignored_badge: "Offline genegeerd", status_ignored: "Offline, wordt genegeerd", flt_ignored: "Offline genegeerd",
    net_map_label: "Zigbee-netwerkkaart", net_native: "Zigbee2MQTT-interface openen",
    net_zoom_label: "Zoom van de netwerkkaart", net_zoom_out: "Uitzoomen", net_zoom_in: "Inzoomen", net_zoom_fit: "Passend maken", net_zoom_reset: "Terugzetten op 100 %", net_zoom_hint: "Zoom: schuifregelaar of knoppen; op een smartphone met twee vingers knijpen, op desktop Ctrl + muiswiel. Houd de muisknop ingedrukt en sleep om de kaart in elke richting te verschuiven.",
    status_lost: "Offline – laatste bericht {t} (grens: {d} dagen), waarschijnlijk niet meer in het netwerk.", lost_badge: "verloren", avail_silent: "nee (al dagen geen bericht)", flt_lost: "Verloren (lang geen bericht)",
    avail_activity: "ja (recent bericht ontvangen, ondanks offline-melding)",
    type_Router: "Router", type_EndDevice: "Eindapparaat",
    // Expose-functies (popup)
    sec_exposes: "Functies (expose)", no_exposes: "Dit apparaat meldt geen functies.",
    exposes_hint: "Alle functies die Zigbee2MQTT voor dit apparaat beschikbaar stelt, met de laatst bekende waarde. Alleen weergave.",
    exposes_filter: "Functies filteren …", exposes_none_match: "Geen resultaten.",
    ex_no_value: "nog geen waarde", ex_read: "Lezen", ex_write: "Schrijven", ex_get: "Opvragen",
    ex_config: "Configuratie", ex_diagnostic: "Diagnose", ex_on: "aan", ex_off: "uit",
    ex_range: "Bereik", ex_values: "Waarden", ex_endpoint: "Endpoint",
    ex_g_light: "Licht", ex_g_switch: "Schakelaar", ex_g_fan: "Ventilator", ex_g_cover: "Rolluik", ex_g_lock: "Slot", ex_g_climate: "Klimaat",
    // Meerdere instanties
    instance: "Instantie (stick)",
    // Groeperen en filteren (sinds 1.1.0)
    group_by: "Groeperen", group_none: "Geen groepering", group_vendor: "Fabrikant", group_class: "Apparaatklasse", group_unknown: "Onbekend",
    chip_disabled: "Uitgeschakeld", sec_comment: "Beschrijving", comment_ph: "Beschrijving van het apparaat (bijv. locatie, datum batterijwissel)", comment_hint: "Zigbee2MQTT slaat de tekst op in het veld „Beschrijving” (apparaatinstelling „description”, maximaal 500 tekens). Leeg laten verwijdert haar.", done_comment: "Beschrijving opgeslagen",
    flt_disabled: "Uitgeschakeld", flt_stale: "Lang niets gehoord", chip_stale: "Stil", stale_badge: "stil", status_disabled: "Uitgeschakeld in Zigbee2MQTT", group_area: "Ruimte", group_no_area: "Zonder ruimte", f_area: "Ruimte", f_ha_device: "HA-apparaat", f_comment: "Beschrijving", status_silent: "Online volgens Zigbee2MQTT, maar lang niets gehoord – laatst gezien {t}.",
    expand_all: "Alles uitklappen", collapse_all: "Alles inklappen",
    filters: "Filters", filter_active: "{n} actief", filter_reset: "Alle filters wissen", filter_remove: "Filter verwijderen",
    flt_all: "Alle", flt_status: "Status", flt_online: "Online", flt_offline: "Offline",
    flt_power: "Voeding", flt_battery_only: "Alleen batterijapparaten", flt_mains_only: "Alleen netvoeding", flt_battery_low: "Batterij laag",
    flt_signal: "Signaal", flt_sig_good: "Goed (vanaf 100)", flt_sig_mid: "Matig (50–99)", flt_sig_weak: "Zwak (onder 50)",
    flt_role: "Netwerkrol", flt_firmware: "Firmware", flt_fw_available: "Update beschikbaar",
    flt_seen: "Laatst gezien", flt_seen_24h: "Langer dan 24 uur geleden", flt_seen_7d: "Langer dan 7 dagen geleden",
    flt_membership: "Zigbee-groepen", flt_no_group: "In geen enkele groep", flt_vendor: "Fabrikant", flt_class: "Apparaatklasse",
    flt_hint: "Meerdere filters gelden tegelijk (EN). Zonder actieve Z2M-beschikbaarheid wordt online/offline afgeleid uit “laatst gezien”, net als bij het statusbolletje. De filters gelden voor Apparaten, Batterij en Updates.",
    cls_light: "Lampen", cls_switch: "Stekkers & schakelaars", cls_climate: "Verwarming & klimaat", cls_cover: "Rolluiken & zonwering", cls_lock: "Sloten",
    cls_fan: "Ventilatoren", cls_remote: "Knoppen & afstandsbedieningen", cls_sensor: "Sensoren", cls_other: "Overig",
    // Schakelaars in de functies, entiteiten kopiëren (sinds 1.1.0)
    ex_set_on: "Aan", ex_set_off: "Uit",
    exposes_hint_switch: "Alle functies die Zigbee2MQTT voor dit apparaat beschikbaar stelt, met de laatst bekende waarde. Schakelaars kun je direct omzetten; het werkt meteen op het apparaat.",
    sec_entities: "Entiteiten (voor automatiseringen)", entities_hint: "Entiteitsnamen uit Home Assistant. Met het pictogram kopieer je een naam naar het klembord, bijvoorbeeld voor automatiseringen of scripts.",
    no_entities: "Geen Home Assistant-entiteiten gevonden (is MQTT-discovery actief?).",
    copy: "Naar klembord kopiëren", copy_all: "Alles kopiëren", copy_entities: "Entiteitsnamen kopiëren",
    copied: "Gekopieerd: {v}", copied_n: "{n} entiteiten gekopieerd",
    copy_failed: "Kopiëren mislukt. De browser staat het klembord alleen toe via HTTPS.", copy_manual: "Selecteer om te kopiëren (Ctrl+C):",
    // Notification Center (sinds 1.2.0)
    nc_title: "Notification Center", nc_detected: "gevonden", nc_not_installed: "niet geïnstalleerd",
    nc_master: "Meldingen verzenden", nc_types: "Soorten meldingen",
    nc_hint: "Het Notification Center verzamelt meldingen en geeft ze door. Hier bepaal je wat deze manager meldt. De lijst is op urgentie gesorteerd, kritieke meldingen staan bovenaan.",
    nc_missing_hint: "Het Notification Center is niet geïnstalleerd. De schakelaars werken zodra het is geïnstalleerd; zonder gebeurt er niets.",
    nc_saved: "Opgeslagen",
    nc_sev_critical: "Kritiek", nc_sev_warning: "Waarschuwing", nc_sev_info: "Info", nc_sev_ok: "OK",
    z2m_update_available: "Update beschikbaar: {v}", z2m_update_hint: "Werk Zigbee2MQTT handmatig bij op de server of in de Docker-container, niet via HACS.", z2m_check_now: "Nu controleren", z2m_check_failed: "Controle niet mogelijk", z2m_release: "Release bekijken",
    // Experimentell (seit 1.4.0)
    exp_title: "Experimenteel",
    exp_badge: "Experimenteel",
    exp_hint: "Deze functies zijn niet getest en staan standaard uit. Zet alleen aan wat je wilt uitproberen; feedback is welkom.",
    exp_f_expose_numeric_edit: "Numerieke waarden bewerken",
    exp_f_expose_numeric_edit_desc: "Beschrijfbare numerieke functies (bijv. helderheid of offset) kun je in de pop-up onder “Functies” wijzigen met een schuifregelaar of door een waarde in te typen, ook negatieve waarden. Hetzelfde geldt voor getallen in de apparaatopties.",
    exp_f_list_columns: "Apparatenlijst met meerdere kolommen",
    exp_f_list_columns_desc: "Toont de apparatenlijst op brede schermen in meerdere kolommen. Het aantal stel je in de kaarteditor in (Automatisch of 1 tot 4); de zijbalkpagina gebruikt Automatisch.",
    ex_num_set: "Instellen",
    ex_num_invalid: "Ongeldige waarde",
    exposes_hint_numeric: "Numerieke waarden wijzig je direct: voer een waarde in en druk op “Instellen” of Enter. De waarde werkt meteen op het apparaat.",
  },
  fr: {
    st_mains: "Alimentation secteur",
    st_battery_powered: "Sur batterie",
    tab_statistics: "Statistiques",
    st_hint: "Évaluation des appareils actuellement connus et de la dernière carte du réseau lue.",
    st_overview: "Aperçu",
    st_avail_hint: "Zigbee2MQTT ne signale pas la disponibilité de ces appareils. Active `availability: true` dans Zigbee2MQTT pour voir En ligne et Hors ligne.",
    st_kinds: "Types d'appareils",
    st_weakest: "Signal le plus faible",
    st_b_full: "Pleine",
    st_b_ok: "Correcte",
    st_b_low: "Faible",
    st_b_crit: "Critique",
    st_lowest: "Niveaux de batterie les plus bas",
    st_activity: "Activité",
    st_seen_hour: "Dernière heure",
    st_seen_day: "24 dernières heures",
    st_seen_older: "Plus de 24 heures",
    st_chatty: "Le plus de messages (depuis le démarrage)",
    st_chatty_none: "Aucun message compté pour l'instant. Le comptage commence à l'activation de la fonction et repart de zéro à chaque redémarrage.",
    st_models: "Modèles les plus fréquents",
    st_links: "Liaisons",
    st_avg_link: "Signal moyen des liaisons",
    st_depth: "Routeurs par niveau",
    st_depth_n: "Niveau {n}",
    fb_given: "Retour envoyé",
    fb_sent_question: "As-tu envoyé le signalement ?",
    fb_sent_yes: "Oui, envoyé",
    fb_sent_no: "Non",
    st_busiest: "Le plus de terminaux par routeur",
    st_no_network: "La carte du réseau n'a pas encore été lue. Lis-la dans l'onglet « Réseau ».",
    st_fw_none: "Sans prise en charge OTA",
    st_vendors_n: "{n} fabricants",
    img_title: "Image",
    img_upload: "Téléverser",
    img_camera: "Prendre une photo",
    img_remove: "Supprimer l'image",
    img_hint: "L'image est réduite avant l'enregistrement (640 pixels au maximum) et remplace l'image par défaut dans la liste et la fenêtre.",
    img_saved: "Image enregistrée",
    img_removed: "Image supprimée",
    img_error: "L'image n'a pas pu être traitée.",
    img_camera_denied: "Pas d'accès à la caméra. Autorise-le dans le navigateur ou choisis « Téléverser ».",
    img_capture: "Capturer",
    exp_f_device_images: "Images d'appareils personnalisées",
    exp_f_device_images_desc: "Dans la fenêtre d'un appareil, sous « Image », tu peux téléverser ta propre image ou en prendre une avec la caméra. Elle est réduite avant le téléversement et remplace l'image par défaut dans la carte.",
    exp_f_statistics_tab: "Onglet Statistiques",
    exp_f_statistics_tab_desc: "Affiche l'onglet « Statistiques » avec des évaluations sur les appareils, le signal, les batteries, l'activité et le réseau.",
    net_parent_reported: "Parent (signalé) : {name}",
    net_parent_estimated: "Aucun parent signalé, estimé via la meilleure liaison : {name}",
    net_parent_path: "Le chemin le plus favorable passerait par {name}",
    connecting: "Connexion …",
    error_generic: "L'action a échoué.",
    tab_devices: "Appareils", tab_battery: "Batterie", tab_updates: "Mises à jour",
    tab_groups: "Groupes", tab_bindings: "Bindings", tab_bridge: "Paramètres",
    exp_f_network_parents: "Arbre réseau selon les nœuds parents signalés",
    exp_f_external_broker: "Courtier MQTT externe",
    exp_f_notification_center: "Liaison avec le Notification Center",
    exp_f_category_toggles: "Afficher ou masquer les catégories dans les paramètres",
    exp_g_devices: "Appareils",
    exp_g_views: "Vues",
    exp_g_background: "Arrière-plan",
    cat_card_title: "Catégories",
    cat_card_hint: "Valable uniquement dans ce navigateur. Pour tous, réglez les catégories et l'affichage dans l'éditeur de la carte.",
    cols_user: "Colonnes de la liste d'appareils", cols_card: "Comme dans l'éditeur de la carte", cols_one: "1 (multicolonne désactivé)", cols_auto: "Automatique",
    chip_devices: "Appareils", chip_offline: "Hors ligne", chip_low_battery: "Batterie faible", chip_updates: "Mises à jour",
    search: "Rechercher un nom, un modèle ou une adresse IEEE", sort: "Tri",
    sort_name_asc: "Nom A–Z", sort_name_desc: "Nom Z–A", sort_battery_asc: "Batterie (la plus faible d'abord)",
    sort_lqi_asc: "Signal (le plus faible d'abord)", sort_last_seen_desc: "Dernière activité (la plus récente d'abord)",
    sort_last_seen_asc: "Dernière activité (la plus ancienne d'abord)", sort_ota: "État des mises à jour",
    no_data: "Pas encore de données de Zigbee2MQTT. Le bridge fonctionne-t-il ?", no_results: "Aucun résultat.",
    show_more: "Afficher {n} de plus",
    status_online: "En ligne (selon Zigbee2MQTT)", status_offline: "Hors ligne (selon Zigbee2MQTT)", status_seen: "Probablement en ligne – dernière activité {t}. La disponibilité Z2M n'est pas activée.", status_stale: "Sans nouvelles depuis longtemps – dernière activité {t}. La disponibilité Z2M n'est pas activée.", status_unknown: "État inconnu – aucun message reçu pour l'instant.",
    offline: "hors ligne", online: "en ligne", unknown: "inconnu", inactive: "inactif", interviewing: "Interview", disabled: "désactivé",
    never: "jamais", yes: "oui", no: "non", close: "Fermer", save: "Enregistrer", add: "Ajouter", cancel: "Annuler",
    confirm: "Sûr ?", loading: "Chargement …", details: "Détails", remove: "Supprimer l'appareil", rename: "Renommer",
    group: "Groupe",
    // Bannière
    bridge_error: "Pas de connexion à l'intégration", bridge_offline: "Bridge Zigbee2MQTT hors ligne",
    bridge_offline_hint: "Le bridge ne répond pas. Les valeurs affichées proviennent du cache.",
    bridge_incompatible: "Version de Zigbee2MQTT non prise en charge",
    bridge_incompatible_hint: "Version {v} détectée – Zigbee2MQTT 2.x est requis.",
    pairing_active: "Appairage actif", pairing_start: "Démarrer l'appairage", pairing_stop: "Arrêter l'appairage", until: "jusqu'à {time}",
    restart_required: "Redémarrage requis", restart_required_hint: "Zigbee2MQTT signale des options modifiées qui nécessitent un redémarrage.",
    job_check: "Vérification du firmware en cours", job_update: "Installation des mises à jour du firmware",
    // Mises à jour
    check_all: "Rechercher des mises à jour pour tous", checking: "Vérification lancée …", update_all: "Installer {n} mises à jour l'une après l'autre",
    update_all_hint: "Les mises à jour sont installées l'une après l'autre, jamais en parallèle. Les appareils doivent rester alimentés et à portée.",
    install: "Installer", check: "Rechercher une mise à jour", update_now: "Installer la mise à jour",
    ota_available: "Mise à jour disponible", ota_updating: "Mise à jour en cours", ota_scheduled: "Planifiée", ota_idle: "À jour",
    ota_unknown: "Non vérifié", ota_unsupported: "Cet appareil ne prend pas en charge les mises à jour OTA.",
    update_confirm: "Pendant la mise à jour, l'appareil doit rester alimenté et à portée.",
    update_found: "Mise à jour disponible", no_update: "Aucune mise à jour disponible", done_update: "Mise à jour terminée",
    // Groupes
    group_name: "Nom du nouveau groupe", group_create: "Créer le groupe", group_delete: "Supprimer le groupe", group_empty: "Ce groupe n'a encore aucun membre.",
    group_add_member: "Ajouter un appareil", remove_member: "Retirer du groupe", no_groups: "Aucun groupe.",
    group_broadcast_hint: "Les groupes envoient les commandes en diffusion à tous les membres en même temps.", done_group: "Groupe mis à jour",
    no_groups_device: "N'appartient à aucun groupe.",
    // Bindings
    no_bindings: "Aucun binding.", no_bindings_device: "Aucun binding configuré.",
    bindings_hint: "Les bindings relient directement des appareils (p. ex. interrupteur → lampe) et fonctionnent aussi sans Home Assistant.",
    bind: "Lier", unbind: "Délier", bind_target: "Cible (appareil ou groupe)", pick_target: "Veuillez choisir une cible.",
    bind_hint: "Sans sélection, tous les clusters compatibles sont liés. Réveillez d'abord les appareils sur pile en appuyant sur un bouton.",
    done_bound: "Lié", done_unbound: "Liaison supprimée",
    // Bridge
    sec_app: "Version de l'application", f_integration_version: "Intégration", f_card_version: "Carte", f_latest_version: "Dernière version",
    app_up_to_date: "À jour", app_update_available: "Mise à jour disponible : {v}", app_check_failed: "Vérification impossible (GitHub injoignable)", app_not_checked: "pas encore vérifié",
    f_checked: "Dernière vérification", app_check_now: "Vérifier maintenant", app_checking: "Recherche d'une nouvelle version …", app_release: "Voir la version",
    app_update_hint: "Mettez à jour via HACS (intégration) et redémarrez Home Assistant. Rechargez ensuite le navigateur (Ctrl+F5).",
    app_mismatch: "La carte ({card}) et l'intégration ({integration}) ont des versions différentes. Videz le cache du navigateur (Ctrl+F5) ou rechargez l'application.",
    sec_status: "État", sec_pairing: "Appairage", sec_options: "Options du bridge", sec_maintenance: "Maintenance", sec_events: "Événements",
    f_status: "État", f_version: "Version de Zigbee2MQTT", f_coordinator: "Coordinateur", f_base_topic: "Base topic", f_pairing: "Appairage",
    pairing_hint: "Le mode d'appairage reste actif 254 secondes au maximum.",
    opt_log_level: "Niveau de journal", opt_last_seen: "Format « dernière activité »",
    options_hint: "Les modifications sont envoyées immédiatement à Zigbee2MQTT. Certaines options nécessitent un redémarrage.",
    done_bridge_option: "Option enregistrée", restart: "Redémarrer le bridge",
    restart_hint: "Redémarre uniquement Zigbee2MQTT. Le réseau Zigbee est brièvement injoignable pendant ce temps.", done_restart: "Redémarrage demandé",
    read_only_hint: "La carte est en lecture seule.", no_events: "Aucun événement depuis le démarrage.",
    ev_device_joined: "A rejoint le réseau", ev_device_leave: "A quitté le réseau", ev_device_interview: "Interview", ev_device_announce: "Se signale",
    ev_offline: "Hors ligne", ev_online: "De nouveau en ligne", ev_battery_low: "Batterie faible", ev_update_available: "Mise à jour disponible",
    // Popup
    sec_info: "Informations", sec_device_options: "Options de l'appareil", sec_firmware: "Firmware", sec_remove: "Supprimer l'appareil",
    new_name: "Nouveau nom", rename_entities_hint: "Le renommage met aussi à jour {n} entités dans Home Assistant :",
    done_renamed: "Renommé", done_options: "Options enregistrées", no_options: "Cet appareil n'a aucune option configurable.",
    options_device_hint: "Zigbee2MQTT enregistre ces options dans sa configuration.", no_changes: "Aucune modification.",
    remove_hint: "Retire l'appareil du réseau Zigbee. Il devra ensuite être appairé de nouveau.",
    force_remove: "Forcer (même si l'appareil ne répond pas)", done_removed: "Appareil supprimé",
    f_vendor: "Fabricant", f_model: "Modèle", f_description: "Description du produit", f_type: "Type", f_ieee: "Adresse IEEE", f_nwk: "Adresse réseau",
    f_power: "Alimentation", f_firmware: "Build du firmware", f_lqi: "Qualité du signal", f_battery: "Batterie", f_voltage: "Tension",
    f_available: "Joignable", f_last_seen: "Dernière activité",
    flt_missing: "Absent de Zigbee2MQTT", chip_missing: "Absents", status_missing: "Absent de Zigbee2MQTT (dernier appareil connu)", missing_badge: "absent", missing_hint: "Ces appareils étaient connus mais manquent actuellement dans la liste d'appareils de Zigbee2MQTT. Ils disparaissent d'ici dès qu'ils reviennent.", missing_popup_hint: "Cet appareil ne figure plus dans la liste d'appareils de Zigbee2MQTT. Les dernières données connues sont affichées. S'il revient, le repère disparaît de lui-même ; avec « Oublier », tu le retires de cette liste.", forget: "Oublier", forget_all: "Oublier tous les absents", f_missing_since: "Absent depuis", network: "Réseau", network_open: "Ouvrir la carte du réseau Zigbee2MQTT", open_entity: "Ouvrir l'entité dans Home Assistant", open_device: "Ouvrir l'appareil dans Home Assistant", ev_device_missing: "Absent de Zigbee2MQTT", ev_device_back: "De retour dans la liste",
    network_tab_hint: "Ouvre la carte du réseau Zigbee2MQTT (topologie) dans Home Assistant ou dans un nouvel onglet.", network_no_url: "Aucune adresse de la carte du réseau connue. Saisis-la sous Paramètres → Appareils et services → Zigbee2MQTT Manager → Configurer comme « Adresse de la carte du réseau » (p. ex. http://192.168.1.10:8080/#/network ou /a0d7b954_zigbee2mqtt), ou définis `network_url` dans la carte.",
    net_intro: "Structure du réseau Zigbee, lue dans les tables de voisinage des routeurs. Chaque routeur est rattaché au parent qu'il signale lui-même. S'il n'en signale aucun, sa meilleure liaison vers le coordinateur (forte, peu de sauts) sert d'approximation.", net_refresh: "Relire le réseau", net_refresh_hint: "Zigbee2MQTT interroge chaque appareil un par un. Selon le réseau, cela prend plusieurs minutes et charge le réseau Zigbee. Ne le relis que si nécessaire.", net_loading: "Lecture du réseau (démarrée {t}) …",
    net_updated: "État : {t}", net_none: "Le réseau n'a pas encore été lu. Lance la requête avec « Relire le réseau ».", net_error_failed: "Zigbee2MQTT n'a pas fourni la carte du réseau.", net_error_timeout: "Zigbee2MQTT n'a pas répondu à temps (abandon après 10 minutes).",
    net_summary: "{routers} routeurs · {clients} terminaux · {links} liaisons", net_coordinator: "Coordinateur", net_router: "Routeur", net_cloud: "{n} terminaux",
    net_links_routers: "Liaisons avec les routeurs", net_end_devices: "Terminaux", net_rel_parent: "Parent", net_rel_child: "Enfant",
    net_rel_sibling: "Voisin", net_orphan: "Aucune liaison connue avec le coordinateur", net_unassigned: "Sans liaison connue", net_unassigned_hint: "Ces terminaux figurent dans aucune table de voisinage (p. ex. hors de portée, nouveaux ou brièvement actifs).",
    net_open_tip: "Ouvrir {name}", net_show_tip: "Afficher les terminaux de {name}", net_no_links: "Aucune liaison connue", net_refresh_done: "Carte du réseau mise à jour",
    net_lqi: "Signal", ev_network_map: "Carte du réseau lue", sec_monitor: "Surveillance", ignore_offline: "Ignorer l'état hors ligne",
    ignore_offline_hint: "L'appareil n'est pas considéré hors ligne : pas de défaut, pas d'événements, pas de message au Notification Center. Utile p. ex. pour des lampes derrière un interrupteur mural.", ignored_badge: "Hors ligne ignoré", status_ignored: "Hors ligne, ignoré", flt_ignored: "Hors ligne ignoré",
    net_map_label: "Carte du réseau Zigbee", net_native: "Ouvrir l'interface Zigbee2MQTT",
    net_zoom_label: "Zoom de la carte du réseau", net_zoom_out: "Dézoomer", net_zoom_in: "Zoomer", net_zoom_fit: "Ajuster", net_zoom_reset: "Revenir à 100 %", net_zoom_hint: "Zoom : curseur ou boutons ; sur smartphone, pince à deux doigts ; sur ordinateur, Ctrl + molette. Maintiens le bouton de la souris enfoncé et fais glisser pour déplacer la carte dans toutes les directions.",
    status_lost: "Hors ligne – dernier message {t} (limite : {d} jours), probablement plus dans le réseau.", lost_badge: "perdu", avail_silent: "non (aucun message depuis des jours)", flt_lost: "Perdu (longtemps sans message)",
    avail_activity: "oui (message reçu récemment, malgré le signalement hors ligne)",
    type_Router: "Routeur", type_EndDevice: "Appareil terminal",
    // Fonctions expose (popup)
    sec_exposes: "Fonctions (expose)", no_exposes: "Cet appareil ne signale aucune fonction.",
    exposes_hint: "Toutes les fonctions que Zigbee2MQTT expose pour cet appareil, avec la dernière valeur connue. Affichage uniquement.",
    exposes_filter: "Filtrer les fonctions …", exposes_none_match: "Aucun résultat.",
    ex_no_value: "pas encore de valeur", ex_read: "Lecture", ex_write: "Écriture", ex_get: "Interrogation",
    ex_config: "Configuration", ex_diagnostic: "Diagnostic", ex_on: "activé", ex_off: "désactivé",
    ex_range: "Plage", ex_values: "Valeurs", ex_endpoint: "Endpoint",
    ex_g_light: "Lumière", ex_g_switch: "Interrupteur", ex_g_fan: "Ventilateur", ex_g_cover: "Volet", ex_g_lock: "Serrure", ex_g_climate: "Climat",
    // Plusieurs instances
    instance: "Instance (clé)",
    // Regrouper et filtrer (depuis 1.1.0)
    group_by: "Regrouper", group_none: "Aucun regroupement", group_vendor: "Fabricant", group_class: "Classe d'appareil", group_unknown: "Inconnu",
    chip_disabled: "Désactivés", sec_comment: "Description", comment_ph: "Description de l'appareil (p. ex. emplacement, date de changement de pile)", comment_hint: "Zigbee2MQTT enregistre le texte dans le champ « Description » (paramètre d'appareil « description », 500 caractères maximum). Laisse le champ vide pour le supprimer.", done_comment: "Description enregistrée",
    flt_disabled: "Désactivé", flt_stale: "Silencieux depuis longtemps", chip_stale: "Silencieux", stale_badge: "silencieux", status_disabled: "Désactivé dans Zigbee2MQTT", group_area: "Pièce", group_no_area: "Sans pièce", f_area: "Pièce", f_ha_device: "Appareil HA", f_comment: "Description", status_silent: "En ligne selon Zigbee2MQTT, mais sans nouvelles depuis longtemps – dernière activité {t}.",
    expand_all: "Tout déplier", collapse_all: "Tout replier",
    filters: "Filtres", filter_active: "{n} actifs", filter_reset: "Réinitialiser tous les filtres", filter_remove: "Retirer le filtre",
    flt_all: "Tous", flt_status: "État", flt_online: "En ligne", flt_offline: "Hors ligne",
    flt_power: "Alimentation", flt_battery_only: "Appareils sur pile uniquement", flt_mains_only: "Alimentés par le secteur uniquement", flt_battery_low: "Batterie faible",
    flt_signal: "Signal", flt_sig_good: "Bon (à partir de 100)", flt_sig_mid: "Moyen (50–99)", flt_sig_weak: "Faible (moins de 50)",
    flt_role: "Rôle réseau", flt_firmware: "Firmware", flt_fw_available: "Mise à jour disponible",
    flt_seen: "Dernière activité", flt_seen_24h: "Il y a plus de 24 heures", flt_seen_7d: "Il y a plus de 7 jours",
    flt_membership: "Groupes Zigbee", flt_no_group: "Dans aucun groupe", flt_vendor: "Fabricant", flt_class: "Classe d'appareil",
    flt_hint: "Plusieurs filtres s'appliquent ensemble (ET). Sans disponibilité Z2M activée, « en ligne/hors ligne » est déduit de « dernière activité », comme pour le point d'état. Les filtres s'appliquent à Appareils, Batterie et Mises à jour.",
    cls_light: "Lampes", cls_switch: "Prises et interrupteurs", cls_climate: "Chauffage et climat", cls_cover: "Volets et stores", cls_lock: "Serrures",
    cls_fan: "Ventilateurs", cls_remote: "Boutons et télécommandes", cls_sensor: "Capteurs", cls_other: "Autres",
    // Interrupteurs dans les fonctions, copier les entités (depuis 1.1.0)
    ex_set_on: "Marche", ex_set_off: "Arrêt",
    exposes_hint_switch: "Toutes les fonctions que Zigbee2MQTT expose pour cet appareil, avec la dernière valeur connue. Les interrupteurs se basculent directement et agissent immédiatement sur l'appareil.",
    sec_entities: "Entités (pour les automatisations)", entities_hint: "Noms d'entités de Home Assistant. Avec l'icône, tu copies un nom dans le presse-papiers, par exemple pour des automatisations ou des scripts.",
    no_entities: "Aucune entité Home Assistant trouvée (la découverte MQTT est-elle active ?).",
    copy: "Copier dans le presse-papiers", copy_all: "Tout copier", copy_entities: "Copier les noms d'entités",
    copied: "Copié : {v}", copied_n: "{n} entités copiées",
    copy_failed: "Copie impossible. Le navigateur n'autorise le presse-papiers que via HTTPS.", copy_manual: "Sélectionne pour copier (Ctrl+C) :",
    // Notification Center (depuis 1.2.0)
    nc_title: "Notification Center", nc_detected: "détecté", nc_not_installed: "non installé",
    nc_master: "Envoyer les notifications", nc_types: "Types de notifications",
    nc_hint: "Le Notification Center collecte les notifications et les distribue. Ici, tu choisis ce que ce gestionnaire signale. La liste est triée par urgence, les notifications critiques en premier.",
    nc_missing_hint: "Le Notification Center n'est pas installé. Les interrupteurs agissent dès son installation ; sans lui, rien ne se passe.",
    nc_saved: "Enregistré",
    nc_sev_critical: "Critique", nc_sev_warning: "Avertissement", nc_sev_info: "Info", nc_sev_ok: "OK",
    z2m_update_available: "Mise à jour disponible : {v}", z2m_update_hint: "Mets Zigbee2MQTT à jour manuellement sur son serveur ou dans le conteneur Docker, pas via HACS.", z2m_check_now: "Vérifier maintenant", z2m_check_failed: "Vérification impossible", z2m_release: "Voir la version",
    // Experimentell (seit 1.4.0)
    exp_title: "Expérimental",
    exp_badge: "Expérimental",
    exp_hint: "Ces fonctions ne sont pas testées et désactivées par défaut. N'activer que ce qui doit être essayé ; les retours sont bienvenus.",
    exp_f_expose_numeric_edit: "Modifier les valeurs numériques",
    exp_f_expose_numeric_edit_desc: "Les fonctions numériques modifiables (p. ex. luminosité ou décalage) se changent dans la fenêtre sous « Fonctions » avec un curseur ou en saisissant une valeur, y compris négative. Idem pour les nombres des options de l'appareil.",
    exp_f_list_columns: "Liste d'appareils sur plusieurs colonnes",
    exp_f_list_columns_desc: "Affiche la liste d'appareils sur plusieurs colonnes sur les grands écrans. Le nombre se règle dans l'éditeur de la carte (Automatique ou 1 à 4) ; l'entrée de la barre latérale utilise Automatique.",
    ex_num_set: "Appliquer",
    ex_num_invalid: "Valeur non valide",
    exposes_hint_numeric: "Les valeurs numériques se modifient directement : saisir une valeur puis « Appliquer » ou Entrée. La valeur agit immédiatement sur l'appareil.",
  },
  es: {
    st_mains: "Red eléctrica",
    st_battery_powered: "Batería",
    tab_statistics: "Estadísticas",
    st_hint: "Evaluación de los dispositivos conocidos actualmente y del último mapa de red leído.",
    st_overview: "Resumen",
    st_avail_hint: "Zigbee2MQTT no informa de la disponibilidad de estos dispositivos. Activa `availability: true` en Zigbee2MQTT para ver En línea y Sin conexión.",
    st_kinds: "Tipos de dispositivo",
    st_weakest: "Señal más débil",
    st_b_full: "Llena",
    st_b_ok: "Correcta",
    st_b_low: "Baja",
    st_b_crit: "Crítica",
    st_lowest: "Niveles de batería más bajos",
    st_activity: "Actividad",
    st_seen_hour: "Última hora",
    st_seen_day: "Últimas 24 horas",
    st_seen_older: "Más de 24 horas",
    st_chatty: "Más mensajes (desde el inicio)",
    st_chatty_none: "Aún no se han contado mensajes. El recuento empieza al activar la función y se reinicia con cada reinicio.",
    st_models: "Modelos más frecuentes",
    st_links: "Enlaces",
    st_avg_link: "Señal media de los enlaces",
    st_depth: "Routers por nivel",
    st_depth_n: "Nivel {n}",
    fb_given: "Comentario enviado",
    fb_sent_question: "¿Has enviado el informe?",
    fb_sent_yes: "Sí, enviado",
    fb_sent_no: "No",
    st_busiest: "Más dispositivos finales por router",
    st_no_network: "El mapa de red aún no se ha leído. Léelo en la pestaña «Red».",
    st_fw_none: "Sin compatibilidad con OTA",
    st_vendors_n: "{n} fabricantes",
    img_title: "Imagen",
    img_upload: "Subir",
    img_camera: "Hacer foto",
    img_remove: "Quitar imagen",
    img_hint: "La imagen se reduce antes de guardarla (máximo 640 píxeles) y sustituye a la imagen predeterminada en la lista y la ventana.",
    img_saved: "Imagen guardada",
    img_removed: "Imagen quitada",
    img_error: "No se pudo procesar la imagen.",
    img_camera_denied: "Sin acceso a la cámara. Permítelo en el navegador o elige «Subir».",
    img_capture: "Capturar",
    exp_f_device_images: "Imágenes de dispositivo propias",
    exp_f_device_images_desc: "En la ventana de un dispositivo, en «Imagen», puedes subir una imagen propia o hacerla con la cámara. Se reduce antes de subirla y sustituye a la imagen predeterminada en la tarjeta.",
    exp_f_statistics_tab: "Pestaña Estadísticas",
    exp_f_statistics_tab_desc: "Muestra la pestaña «Estadísticas» con evaluaciones de dispositivos, señal, baterías, actividad y red.",
    net_parent_reported: "Padre (informado): {name}",
    net_parent_estimated: "Sin padre informado, estimado por el mejor enlace: {name}",
    net_parent_path: "El camino más favorable sería a través de {name}",
    connecting: "Conectando …",
    error_generic: "La acción ha fallado.",
    tab_devices: "Dispositivos", tab_battery: "Batería", tab_updates: "Actualizaciones",
    tab_groups: "Grupos", tab_bindings: "Bindings", tab_bridge: "Ajustes",
    exp_f_network_parents: "Árbol de red según los nodos padre notificados",
    exp_f_external_broker: "Broker MQTT externo",
    exp_f_notification_center: "Conexión con Notification Center",
    exp_f_category_toggles: "Mostrar u ocultar categorías en los ajustes",
    exp_g_devices: "Dispositivos",
    exp_g_views: "Vistas",
    exp_g_background: "Segundo plano",
    cat_card_title: "Categorías",
    cat_card_hint: "Solo se aplica en este navegador. Para todos, ajusta categorías y apariencia en el editor de la tarjeta.",
    cols_user: "Columnas de la lista de dispositivos", cols_card: "Como en el editor de la tarjeta", cols_one: "1 (varias columnas desactivado)", cols_auto: "Automático",
    chip_devices: "Dispositivos", chip_offline: "Sin conexión", chip_low_battery: "Batería baja", chip_updates: "Actualizaciones",
    search: "Buscar nombre, modelo o dirección IEEE", sort: "Orden",
    sort_name_asc: "Nombre A–Z", sort_name_desc: "Nombre Z–A", sort_battery_asc: "Batería (la más baja primero)",
    sort_lqi_asc: "Señal (la más débil primero)", sort_last_seen_desc: "Última actividad (la más reciente primero)",
    sort_last_seen_asc: "Última actividad (la más antigua primero)", sort_ota: "Estado de actualización",
    no_data: "Todavía no hay datos de Zigbee2MQTT. ¿Está en marcha el bridge?", no_results: "Sin resultados.",
    show_more: "Mostrar {n} más",
    status_online: "En línea (según Zigbee2MQTT)", status_offline: "Sin conexión (según Zigbee2MQTT)", status_seen: "Probablemente en línea – última actividad {t}. La disponibilidad de Z2M no está activada.", status_stale: "Sin noticias desde hace tiempo – última actividad {t}. La disponibilidad de Z2M no está activada.", status_unknown: "Estado desconocido – aún no se ha recibido ningún mensaje.",
    offline: "sin conexión", online: "en línea", unknown: "desconocido", inactive: "inactivo", interviewing: "Interview", disabled: "desactivado",
    never: "nunca", yes: "sí", no: "no", close: "Cerrar", save: "Guardar", add: "Añadir", cancel: "Cancelar",
    confirm: "¿Seguro?", loading: "Cargando …", details: "Detalles", remove: "Eliminar dispositivo", rename: "Renombrar",
    group: "Grupo",
    // Banner
    bridge_error: "Sin conexión con la integración", bridge_offline: "Bridge de Zigbee2MQTT sin conexión",
    bridge_offline_hint: "El bridge no responde. Los valores mostrados proceden de la caché.",
    bridge_incompatible: "Versión de Zigbee2MQTT no compatible",
    bridge_incompatible_hint: "Se ha detectado la versión {v}; se necesita Zigbee2MQTT 2.x.",
    pairing_active: "Emparejamiento activo", pairing_start: "Iniciar emparejamiento", pairing_stop: "Detener emparejamiento", until: "hasta las {time}",
    restart_required: "Reinicio necesario", restart_required_hint: "Zigbee2MQTT indica opciones modificadas que requieren un reinicio.",
    job_check: "Comprobando firmware", job_update: "Instalando actualizaciones de firmware",
    // Actualizaciones
    check_all: "Buscar actualizaciones de todos", checking: "Comprobación iniciada …", update_all: "Instalar {n} actualizaciones una tras otra",
    update_all_hint: "Las actualizaciones se instalan una tras otra, nunca en paralelo. Los dispositivos deben seguir alimentados y al alcance.",
    install: "Instalar", check: "Buscar actualización", update_now: "Instalar actualización",
    ota_available: "Actualización disponible", ota_updating: "Actualizando", ota_scheduled: "Programada", ota_idle: "Al día",
    ota_unknown: "Sin comprobar", ota_unsupported: "Este dispositivo no admite actualizaciones OTA.",
    update_confirm: "Durante la actualización, el dispositivo debe seguir alimentado y al alcance.",
    update_found: "Actualización disponible", no_update: "No hay actualización disponible", done_update: "Actualización completada",
    // Grupos
    group_name: "Nombre del grupo nuevo", group_create: "Crear grupo", group_delete: "Eliminar grupo", group_empty: "Este grupo aún no tiene miembros.",
    group_add_member: "Añadir dispositivo", remove_member: "Quitar del grupo", no_groups: "No hay grupos.",
    group_broadcast_hint: "Los grupos envían los comandos como difusión a todos los miembros a la vez.", done_group: "Grupo actualizado",
    no_groups_device: "No pertenece a ningún grupo.",
    // Bindings
    no_bindings: "No hay bindings.", no_bindings_device: "No hay bindings configurados.",
    bindings_hint: "Los bindings conectan dispositivos directamente (p. ej. interruptor → lámpara) y funcionan también sin Home Assistant.",
    bind: "Vincular", unbind: "Desvincular", bind_target: "Destino (dispositivo o grupo)", pick_target: "Elige un destino.",
    bind_hint: "Sin selección se vinculan todos los clusters compatibles. Despierta antes los dispositivos de batería pulsando un botón.",
    done_bound: "Vinculado", done_unbound: "Vínculo eliminado",
    // Bridge
    sec_app: "Versión de la aplicación", f_integration_version: "Integración", f_card_version: "Tarjeta", f_latest_version: "Última versión",
    app_up_to_date: "Al día", app_update_available: "Actualización disponible: {v}", app_check_failed: "No se pudo comprobar (GitHub no accesible)", app_not_checked: "aún sin comprobar",
    f_checked: "Última comprobación", app_check_now: "Comprobar ahora", app_checking: "Buscando una versión nueva …", app_release: "Ver versión",
    app_update_hint: "Actualiza mediante HACS (integración) y reinicia Home Assistant. Después recarga el navegador (Ctrl+F5).",
    app_mismatch: "La tarjeta ({card}) y la integración ({integration}) tienen versiones distintas. Vacía la caché del navegador (Ctrl+F5) o recarga la aplicación.",
    sec_status: "Estado", sec_pairing: "Emparejamiento", sec_options: "Opciones del bridge", sec_maintenance: "Mantenimiento", sec_events: "Eventos",
    f_status: "Estado", f_version: "Versión de Zigbee2MQTT", f_coordinator: "Coordinador", f_base_topic: "Base topic", f_pairing: "Emparejamiento",
    pairing_hint: "El modo de emparejamiento permanece activo 254 segundos como máximo.",
    opt_log_level: "Nivel de registro", opt_last_seen: "Formato de «última actividad»",
    options_hint: "Los cambios se envían de inmediato a Zigbee2MQTT. Algunas opciones requieren un reinicio.",
    done_bridge_option: "Opción guardada", restart: "Reiniciar bridge",
    restart_hint: "Reinicia solo Zigbee2MQTT. Durante ese tiempo la red Zigbee no está accesible brevemente.", done_restart: "Reinicio solicitado",
    read_only_hint: "La tarjeta es de solo lectura.", no_events: "No hay eventos desde el inicio.",
    ev_device_joined: "Se ha unido a la red", ev_device_leave: "Ha salido de la red", ev_device_interview: "Interview", ev_device_announce: "Se anuncia",
    ev_offline: "Sin conexión", ev_online: "De nuevo en línea", ev_battery_low: "Batería baja", ev_update_available: "Actualización disponible",
    // Ventana emergente
    sec_info: "Información", sec_device_options: "Opciones del dispositivo", sec_firmware: "Firmware", sec_remove: "Eliminar dispositivo",
    new_name: "Nombre nuevo", rename_entities_hint: "Al renombrar también se actualizan {n} entidades en Home Assistant:",
    done_renamed: "Renombrado", done_options: "Opciones guardadas", no_options: "Este dispositivo no tiene opciones configurables.",
    options_device_hint: "Zigbee2MQTT guarda estas opciones en su configuración.", no_changes: "Sin cambios.",
    remove_hint: "Quita el dispositivo de la red Zigbee. Después hay que emparejarlo de nuevo.",
    force_remove: "Forzar (aunque el dispositivo no responda)", done_removed: "Dispositivo eliminado",
    f_vendor: "Fabricante", f_model: "Modelo", f_description: "Descripción del producto", f_type: "Tipo", f_ieee: "Dirección IEEE", f_nwk: "Dirección de red",
    f_power: "Alimentación", f_firmware: "Build del firmware", f_lqi: "Calidad de señal", f_battery: "Batería", f_voltage: "Tensión",
    f_available: "Accesible", f_last_seen: "Última actividad",
    flt_missing: "Falta en Zigbee2MQTT", chip_missing: "Ausentes", status_missing: "Falta en Zigbee2MQTT (último dispositivo conocido)", missing_badge: "ausente", missing_hint: "Estos dispositivos eran conocidos, pero ahora faltan en la lista de dispositivos de Zigbee2MQTT. Desaparecen de aquí solos en cuanto vuelven.", missing_popup_hint: "Este dispositivo ya no está en la lista de dispositivos de Zigbee2MQTT. Se muestran los últimos datos conocidos. Si vuelve, la marca desaparece sola; con «Olvidar» lo quitas de esta lista.", forget: "Olvidar", forget_all: "Olvidar todos los ausentes", f_missing_since: "Ausente desde", network: "Red", network_open: "Abrir el mapa de red de Zigbee2MQTT", open_entity: "Abrir la entidad en Home Assistant", open_device: "Abrir el dispositivo en Home Assistant", ev_device_missing: "Falta en Zigbee2MQTT", ev_device_back: "De nuevo en la lista",
    network_tab_hint: "Abre el mapa de red de Zigbee2MQTT (topología) en Home Assistant o en una pestaña nueva.", network_no_url: "Aún no se conoce la dirección del mapa de red. Indícala en Ajustes → Dispositivos y servicios → Zigbee2MQTT Manager → Configurar como «Dirección del mapa de red» (p. ej. http://192.168.1.10:8080/#/network o /a0d7b954_zigbee2mqtt), o define `network_url` en la tarjeta.",
    net_intro: "Estructura de la red Zigbee, leída de las tablas de vecinos de los routers. Cada router cuelga del padre que él mismo informa. Si no informa de ninguno, se usa como aproximación su mejor enlace con el coordinador (fuerte, pocos saltos).", net_refresh: "Releer la red", net_refresh_hint: "Zigbee2MQTT consulta cada dispositivo uno por uno. Según la red tarda varios minutos y carga la red Zigbee. Léela solo cuando la necesites.", net_loading: "Leyendo la red (iniciado {t}) …",
    net_updated: "Estado: {t}", net_none: "La red aún no se ha leído. Inicia la consulta con «Releer la red».", net_error_failed: "Zigbee2MQTT no entregó el mapa de red.", net_error_timeout: "Zigbee2MQTT no respondió a tiempo (cancelado tras 10 minutos).",
    net_summary: "{routers} routers · {clients} dispositivos finales · {links} enlaces", net_coordinator: "Coordinador", net_router: "Router", net_cloud: "{n} dispositivos finales",
    net_links_routers: "Enlaces con routers", net_end_devices: "Dispositivos finales", net_rel_parent: "Padre", net_rel_child: "Hijo",
    net_rel_sibling: "Vecino", net_orphan: "No se conoce enlace con el coordinador", net_unassigned: "Sin enlace conocido", net_unassigned_hint: "Estos dispositivos finales no aparecen en ninguna tabla de vecinos (p. ej. fuera de alcance, nuevos o activos solo un momento).",
    net_open_tip: "Abrir {name}", net_show_tip: "Mostrar dispositivos finales de {name}", net_no_links: "Sin enlaces conocidos", net_refresh_done: "Mapa de red actualizado",
    net_lqi: "Señal", ev_network_map: "Mapa de red leído", sec_monitor: "Supervisión", ignore_offline: "Ignorar estado sin conexión",
    ignore_offline_hint: "El dispositivo no cuenta como sin conexión: sin avería, sin eventos, sin aviso al Notification Center. Útil p. ej. para lámparas tras un interruptor de pared.", ignored_badge: "Sin conexión ignorado", status_ignored: "Sin conexión, ignorado", flt_ignored: "Sin conexión ignorado",
    net_map_label: "Mapa de red Zigbee", net_native: "Abrir la interfaz de Zigbee2MQTT",
    net_zoom_label: "Zoom del mapa de red", net_zoom_out: "Alejar", net_zoom_in: "Acercar", net_zoom_fit: "Ajustar", net_zoom_reset: "Restablecer al 100 %", net_zoom_hint: "Zoom: control deslizante o botones; en el móvil, pellizca con dos dedos; en el ordenador, Ctrl + rueda del ratón. Mantén pulsado el botón del ratón y arrastra para mover el mapa en cualquier dirección.",
    status_lost: "Sin conexión – último mensaje {t} (límite: {d} días), probablemente ya no está en la red.", lost_badge: "perdido", avail_silent: "no (sin mensajes desde hace días)", flt_lost: "Perdido (mucho tiempo sin mensajes)",
    avail_activity: "sí (mensaje reciente, a pesar de figurar sin conexión)",
    type_Router: "Router", type_EndDevice: "Dispositivo final",
    // Funciones expose (ventana)
    sec_exposes: "Funciones (expose)", no_exposes: "Este dispositivo no informa de ninguna función.",
    exposes_hint: "Todas las funciones que Zigbee2MQTT expone para este dispositivo, con el último valor conocido. Solo visualización.",
    exposes_filter: "Filtrar funciones …", exposes_none_match: "Sin resultados.",
    ex_no_value: "aún sin valor", ex_read: "Lectura", ex_write: "Escritura", ex_get: "Consulta",
    ex_config: "Configuración", ex_diagnostic: "Diagnóstico", ex_on: "activado", ex_off: "desactivado",
    ex_range: "Rango", ex_values: "Valores", ex_endpoint: "Endpoint",
    ex_g_light: "Luz", ex_g_switch: "Interruptor", ex_g_fan: "Ventilador", ex_g_cover: "Persiana", ex_g_lock: "Cerradura", ex_g_climate: "Clima",
    // Varias instancias
    instance: "Instancia (clave)",
    // Agrupar y filtrar (desde 1.1.0)
    group_by: "Agrupar", group_none: "Sin agrupar", group_vendor: "Fabricante", group_class: "Clase de dispositivo", group_unknown: "Desconocido",
    chip_disabled: "Desactivados", sec_comment: "Descripción", comment_ph: "Descripción del dispositivo (p. ej. ubicación, fecha del cambio de pilas)", comment_hint: "Zigbee2MQTT guarda el texto en el campo «Descripción» (ajuste del dispositivo «description», máximo 500 caracteres). Déjalo vacío para quitarlo.", done_comment: "Descripción guardada",
    flt_disabled: "Desactivado", flt_stale: "Sin noticias desde hace tiempo", chip_stale: "Silencioso", stale_badge: "silencioso", status_disabled: "Desactivado en Zigbee2MQTT", group_area: "Área", group_no_area: "Sin área", f_area: "Área", f_ha_device: "Dispositivo HA", f_comment: "Descripción", status_silent: "En línea según Zigbee2MQTT, pero sin noticias desde hace tiempo – última actividad {t}.",
    expand_all: "Desplegar todo", collapse_all: "Plegar todo",
    filters: "Filtros", filter_active: "{n} activos", filter_reset: "Restablecer todos los filtros", filter_remove: "Quitar filtro",
    flt_all: "Todos", flt_status: "Estado", flt_online: "En línea", flt_offline: "Sin conexión",
    flt_power: "Alimentación", flt_battery_only: "Solo dispositivos de batería", flt_mains_only: "Solo alimentados por red", flt_battery_low: "Batería baja",
    flt_signal: "Señal", flt_sig_good: "Buena (desde 100)", flt_sig_mid: "Media (50–99)", flt_sig_weak: "Débil (menos de 50)",
    flt_role: "Rol de red", flt_firmware: "Firmware", flt_fw_available: "Actualización disponible",
    flt_seen: "Última actividad", flt_seen_24h: "Hace más de 24 horas", flt_seen_7d: "Hace más de 7 días",
    flt_membership: "Grupos Zigbee", flt_no_group: "En ningún grupo", flt_vendor: "Fabricante", flt_class: "Clase de dispositivo",
    flt_hint: "Varios filtros se aplican a la vez (Y). Sin la disponibilidad de Z2M activada, «en línea/sin conexión» se deduce de «última actividad», igual que el punto de estado. Los filtros se aplican a Dispositivos, Batería y Actualizaciones.",
    cls_light: "Lámparas", cls_switch: "Enchufes e interruptores", cls_climate: "Calefacción y clima", cls_cover: "Persianas y toldos", cls_lock: "Cerraduras",
    cls_fan: "Ventiladores", cls_remote: "Botones y mandos", cls_sensor: "Sensores", cls_other: "Otros",
    // Interruptores en las funciones, copiar entidades (desde 1.1.0)
    ex_set_on: "Encender", ex_set_off: "Apagar",
    exposes_hint_switch: "Todas las funciones que Zigbee2MQTT expone para este dispositivo, con el último valor conocido. Los interruptores se pueden conmutar directamente y actúan al instante sobre el dispositivo.",
    sec_entities: "Entidades (para automatizaciones)", entities_hint: "Nombres de entidades de Home Assistant. Con el icono copias un nombre al portapapeles, por ejemplo para automatizaciones o scripts.",
    no_entities: "No se han encontrado entidades de Home Assistant (¿está activo el descubrimiento MQTT?).",
    copy: "Copiar al portapapeles", copy_all: "Copiar todo", copy_entities: "Copiar nombres de entidades",
    copied: "Copiado: {v}", copied_n: "{n} entidades copiadas",
    copy_failed: "No se pudo copiar. El navegador solo permite el portapapeles mediante HTTPS.", copy_manual: "Selecciona para copiar (Ctrl+C):",
    // Notification Center (desde 1.2.0)
    nc_title: "Notification Center", nc_detected: "detectado", nc_not_installed: "no instalado",
    nc_master: "Enviar notificaciones", nc_types: "Tipos de notificación",
    nc_hint: "El Notification Center recoge las notificaciones y las distribuye. Aquí eliges qué comunica este gestor. La lista está ordenada por urgencia, primero las críticas.",
    nc_missing_hint: "El Notification Center no está instalado. Los interruptores surten efecto en cuanto se instale; sin él no ocurre nada.",
    nc_saved: "Guardado",
    nc_sev_critical: "Crítica", nc_sev_warning: "Aviso", nc_sev_info: "Info", nc_sev_ok: "OK",
    z2m_update_available: "Actualización disponible: {v}", z2m_update_hint: "Actualiza Zigbee2MQTT manualmente en su servidor o en el contenedor Docker, no a través de HACS.", z2m_check_now: "Comprobar ahora", z2m_check_failed: "Comprobación no posible", z2m_release: "Ver versión",
    // Experimentell (seit 1.4.0)
    exp_title: "Experimental",
    exp_badge: "Experimental",
    exp_hint: "Estas funciones no están probadas y están desactivadas por defecto. Activa solo lo que quieras probar; se agradecen los comentarios.",
    exp_f_expose_numeric_edit: "Editar valores numéricos",
    exp_f_expose_numeric_edit_desc: "Las funciones numéricas con escritura (p. ej. brillo o desfase) se pueden cambiar en la ventana, en «Funciones», con un deslizador o escribiendo un valor, también negativo. Lo mismo vale para los números de las opciones del dispositivo.",
    exp_f_list_columns: "Lista de dispositivos en varias columnas",
    exp_f_list_columns_desc: "Muestra la lista de dispositivos en varias columnas en pantallas anchas. El número se ajusta en el editor de la tarjeta (Automático o de 1 a 4); la entrada de la barra lateral usa Automático.",
    ex_num_set: "Aplicar",
    ex_num_invalid: "Valor no válido",
    exposes_hint_numeric: "Los valores numéricos se cambian directamente: introduce un valor y pulsa «Aplicar» o Intro. El valor actúa al instante en el dispositivo.",
  },
  // Română
  ro: {
    st_mains: "Alimentare de la rețea",
    st_battery_powered: "Pe baterie",
    tab_statistics: "Statistici",
    st_hint: "Evaluarea dispozitivelor cunoscute în prezent și a ultimei hărți de rețea citite.",
    st_overview: "Prezentare generală",
    st_avail_hint: "Zigbee2MQTT nu raportează disponibilitatea acestor dispozitive. Activează `availability: true` în Zigbee2MQTT pentru a vedea Online și Offline.",
    st_kinds: "Tipuri de dispozitive",
    st_weakest: "Cel mai slab semnal",
    st_b_full: "Plină",
    st_b_ok: "În regulă",
    st_b_low: "Scăzută",
    st_b_crit: "Critică",
    st_lowest: "Cele mai scăzute niveluri ale bateriei",
    st_activity: "Activitate",
    st_seen_hour: "Ultima oră",
    st_seen_day: "Ultimele 24 de ore",
    st_seen_older: "Mai vechi de 24 de ore",
    st_chatty: "Cele mai multe mesaje (de la pornire)",
    st_chatty_none: "Încă nu s-au numărat mesaje. Numărarea începe când se activează funcția și pornește de la zero la fiecare repornire.",
    st_models: "Cele mai frecvente modele",
    st_links: "Legături",
    st_avg_link: "Semnal mediu al legăturilor",
    st_depth: "Routere pe nivel",
    st_depth_n: "Nivel {n}",
    fb_given: "Feedback trimis",
    fb_sent_question: "Ai trimis raportul?",
    fb_sent_yes: "Da, trimis",
    fb_sent_no: "Nu",
    st_busiest: "Cele mai multe dispozitive finale per router",
    st_no_network: "Harta rețelei nu a fost citită încă. Citește-o în fila „Rețea”.",
    st_fw_none: "Fără suport OTA",
    st_vendors_n: "{n} producători",
    img_title: "Imagine",
    img_upload: "Încarcă",
    img_camera: "Fă o fotografie",
    img_remove: "Elimină imaginea",
    img_hint: "Imaginea este micșorată înainte de salvare (cel mult 640 de pixeli) și înlocuiește imaginea implicită din listă și din fereastră.",
    img_saved: "Imagine salvată",
    img_removed: "Imagine eliminată",
    img_error: "Imaginea nu a putut fi procesată.",
    img_camera_denied: "Fără acces la cameră. Permite-l în browser sau alege „Încarcă”.",
    img_capture: "Capturează",
    exp_f_device_images: "Imagini proprii pentru dispozitive",
    exp_f_device_images_desc: "În fereastra unui dispozitiv, la „Imagine”, poți încărca o imagine proprie sau o poți face cu camera. Este micșorată înainte de încărcare și înlocuiește imaginea implicită din card.",
    exp_f_statistics_tab: "Fila Statistici",
    exp_f_statistics_tab_desc: "Afișează fila „Statistici” cu evaluări despre dispozitive, semnal, baterii, activitate și rețea.",
    net_parent_reported: "Părinte (raportat): {name}",
    net_parent_estimated: "Niciun părinte raportat, estimat după cea mai bună legătură: {name}",
    net_parent_path: "Calea cea mai avantajoasă ar trece prin {name}",
    net_zoom_label: "Zoomul hărții rețelei", net_zoom_out: "Micșorează", net_zoom_in: "Mărește", net_zoom_fit: "Potrivește", net_zoom_reset: "Resetează la 100 %", net_zoom_hint: "Zoom: cursor sau butoane; pe telefon ciupește cu două degete, pe desktop Ctrl + rotița mouse-ului. Ține apăsat butonul mouse-ului și trage pentru a muta harta în orice direcție.",
    status_lost: "Offline – ultimul mesaj {t} (limită: {d} zile), probabil nu mai este în rețea.", lost_badge: "pierdut", avail_silent: "nu (niciun mesaj de zile)", flt_lost: "Pierdut (mult timp fără mesaje)",
    connecting: "Conectare …",
    error_generic: "Acțiunea a eșuat.",
    tab_devices: "Dispozitive", tab_battery: "Baterie", tab_updates: "Actualizări",
    tab_groups: "Grupuri", tab_bindings: "Legături", tab_bridge: "Setări",
    exp_f_network_parents: "Arbore de rețea după nodurile părinte raportate",
    exp_f_external_broker: "Broker MQTT extern",
    exp_f_notification_center: "Conexiunea cu Notification Center",
    exp_f_category_toggles: "Afișarea sau ascunderea categoriilor din setări",
    exp_g_devices: "Dispozitive",
    exp_g_views: "Vizualizări",
    exp_g_background: "Fundal",
    cat_card_title: "Categorii",
    cat_card_hint: "Se aplică doar în acest browser. Pentru toți, setează categoriile și aspectul în editorul cardului.",
    cols_user: "Coloanele listei de dispozitive", cols_card: "Ca în editorul cardului", cols_one: "1 (mai multe coloane oprit)", cols_auto: "Automat",
    chip_devices: "Dispozitive", chip_offline: "Offline", chip_low_battery: "Baterie slabă", chip_updates: "Actualizări",
    search: "Caută după nume, model sau IEEE", sort: "Sortare",
    sort_name_asc: "Nume A–Z", sort_name_desc: "Nume Z–A", sort_battery_asc: "Baterie (cea mai slabă întâi)",
    sort_lqi_asc: "Semnal (cel mai slab întâi)", sort_last_seen_desc: "Văzut ultima dată (cel mai recent întâi)",
    sort_last_seen_asc: "Văzut ultima dată (cel mai vechi întâi)", sort_ota: "Stare actualizare",
    no_data: "Încă nu există date de la Zigbee2MQTT. Rulează bridge-ul?", no_results: "Niciun rezultat.",
    show_more: "Arată încă {n}",
    status_online: "Online (conform Zigbee2MQTT)", status_offline: "Offline (conform Zigbee2MQTT)", status_seen: "Probabil online – văzut ultima dată {t}. Disponibilitatea Z2M nu este activată.", status_stale: "Fără semnal de mult timp – văzut ultima dată {t}. Disponibilitatea Z2M nu este activată.", status_unknown: "Stare necunoscută – niciun mesaj primit încă.",
    offline: "offline", online: "online", unknown: "necunoscut", inactive: "inactiv", interviewing: "Interogare", disabled: "dezactivat",
    never: "niciodată", yes: "da", no: "nu", close: "Închide", save: "Salvează", add: "Adaugă", cancel: "Anulează",
    confirm: "Sigur?", loading: "Se încarcă …", details: "Detalii", remove: "Elimină dispozitivul", rename: "Redenumește",
    group: "Grup",
    bridge_error: "Nicio conexiune cu integrarea", bridge_offline: "Bridge Zigbee2MQTT offline",
    bridge_offline_hint: "Bridge-ul nu răspunde. Valorile afișate provin din cache.",
    bridge_incompatible: "Versiune Zigbee2MQTT neacceptată",
    bridge_incompatible_hint: "Versiune detectată {v} – este necesar Zigbee2MQTT 2.x.",
    pairing_active: "Asociere activă", pairing_start: "Pornește asocierea", pairing_stop: "Oprește asocierea", until: "până la {time}",
    restart_required: "Repornire necesară", restart_required_hint: "Zigbee2MQTT raportează opțiuni modificate care necesită repornire.",
    job_check: "Verificare firmware în curs", job_update: "Se instalează actualizările de firmware",
    check_all: "Verifică toate pentru actualizări", checking: "Verificare pornită …", update_all: "Instalează {n} actualizări pe rând",
    update_all_hint: "Actualizările se instalează una după alta, niciodată în paralel. Dispozitivele trebuie să rămână alimentate și în raza de acoperire.",
    install: "Instalează", check: "Verifică actualizare", update_now: "Instalează actualizarea",
    ota_available: "Actualizare disponibilă", ota_updating: "Se actualizează", ota_scheduled: "Programată", ota_idle: "La zi",
    ota_unknown: "Neverificat", ota_unsupported: "Acest dispozitiv nu acceptă actualizări OTA.",
    update_confirm: "În timpul actualizării, dispozitivul trebuie să rămână alimentat și în raza de acoperire.",
    update_found: "Actualizare disponibilă", no_update: "Nicio actualizare disponibilă", done_update: "Actualizare finalizată",
    group_name: "Numele grupului nou", group_create: "Creează grup", group_delete: "Șterge grupul", group_empty: "Acest grup nu are încă membri.",
    group_add_member: "Adaugă dispozitiv", remove_member: "Elimină din grup", no_groups: "Niciun grup încă.",
    group_broadcast_hint: "Grupurile trimit comenzile simultan, ca broadcast, către toți membrii.", done_group: "Grup actualizat",
    no_groups_device: "Nu face parte din niciun grup.",
    no_bindings: "Nicio legătură.", no_bindings_device: "Nicio legătură configurată.",
    bindings_hint: "Legăturile conectează dispozitivele direct (ex. întrerupător → lumină) și funcționează chiar și fără Home Assistant.",
    bind: "Leagă", unbind: "Dezleagă", bind_target: "Țintă (dispozitiv sau grup)", pick_target: "Alege o țintă.",
    bind_hint: "Fără selecție se leagă toate clusterele compatibile. Trezește întâi dispozitivele pe baterie apăsând un buton.",
    done_bound: "Legat", done_unbound: "Legătură eliminată",
    sec_app: "Versiune aplicație", f_integration_version: "Integrare", f_card_version: "Card", f_latest_version: "Ultima versiune",
    app_up_to_date: "La zi", app_update_available: "Actualizare disponibilă: {v}", app_check_failed: "Verificare eșuată (GitHub inaccesibil)", app_not_checked: "neverificat încă",
    f_checked: "Ultima verificare", app_check_now: "Verifică acum", app_checking: "Se caută o versiune nouă …", app_release: "Vezi versiunea",
    app_update_hint: "Actualizează prin HACS (integrarea) și repornește Home Assistant. Apoi reîncarcă browserul (Ctrl+F5).",
    app_mismatch: "Cardul ({card}) și integrarea ({integration}) au versiuni diferite. Golește cache-ul browserului (Ctrl+F5) sau reîncarcă aplicația.",
    sec_status: "Stare", sec_pairing: "Asociere", sec_options: "Opțiuni bridge", sec_maintenance: "Întreținere", sec_events: "Evenimente",
    f_status: "Stare", f_version: "Versiune Zigbee2MQTT", f_coordinator: "Coordonator", f_base_topic: "Topic de bază", f_pairing: "Asociere",
    pairing_hint: "Modul de asociere rămâne activ cel mult 254 de secunde.",
    opt_log_level: "Nivel jurnal", opt_last_seen: "Format „văzut ultima dată”",
    options_hint: "Modificările sunt trimise imediat către Zigbee2MQTT. Unele opțiuni necesită repornire.",
    done_bridge_option: "Opțiune salvată", restart: "Repornește bridge-ul",
    restart_hint: "Repornește doar Zigbee2MQTT. Rețeaua Zigbee este scurt timp inaccesibilă.", done_restart: "Repornire solicitată",
    read_only_hint: "Acest card este doar pentru citire.", no_events: "Niciun eveniment de la pornire.",
    ev_device_joined: "S-a alăturat", ev_device_leave: "A părăsit rețeaua", ev_device_interview: "Interogare", ev_device_announce: "S-a anunțat",
    ev_offline: "Offline", ev_online: "Din nou online", ev_battery_low: "Baterie slabă", ev_update_available: "Actualizare disponibilă",
    sec_info: "Informații", sec_device_options: "Opțiuni dispozitiv", sec_firmware: "Firmware", sec_remove: "Elimină dispozitivul",
    new_name: "Nume nou", rename_entities_hint: "Redenumirea actualizează și {n} entități în Home Assistant:",
    done_renamed: "Redenumit", done_options: "Opțiuni salvate", no_options: "Acest dispozitiv nu are opțiuni configurabile.",
    options_device_hint: "Zigbee2MQTT salvează aceste opțiuni în configurația sa.", no_changes: "Nicio modificare.",
    remove_hint: "Elimină dispozitivul din rețeaua Zigbee. Va trebui asociat din nou după aceea.",
    force_remove: "Forțat (chiar dacă dispozitivul nu răspunde)", done_removed: "Dispozitiv eliminat",
    f_vendor: "Producător", f_model: "Model", f_description: "Descrierea produsului", f_type: "Tip", f_ieee: "Adresă IEEE", f_nwk: "Adresă de rețea",
    f_power: "Alimentare", f_firmware: "Build firmware", f_lqi: "Calitate legătură", f_battery: "Baterie", f_voltage: "Tensiune",
    f_available: "Accesibil", f_last_seen: "Văzut ultima dată",
    flt_missing: "Lipsă din Zigbee2MQTT", chip_missing: "Lipsă", status_missing: "Lipsă din Zigbee2MQTT (ultimul dispozitiv cunoscut)", missing_badge: "lipsă", missing_hint: "Aceste dispozitive erau cunoscute, dar lipsesc acum din lista de dispozitive Zigbee2MQTT. Dispar singure de aici când revin.", missing_popup_hint: "Acest dispozitiv nu mai este în lista de dispozitive Zigbee2MQTT. Se afișează ultimele date cunoscute. Dacă revine, marcajul dispare singur; folosește „Uită” pentru a-l elimina din această listă.", forget: "Uită", forget_all: "Uită toate lipsă", f_missing_since: "Lipsă din", network: "Rețea", network_open: "Deschide harta rețelei Zigbee2MQTT", open_entity: "Deschide entitatea în Home Assistant", open_device: "Deschide dispozitivul în Home Assistant", ev_device_missing: "Lipsă din Zigbee2MQTT", ev_device_back: "Din nou în lista de dispozitive",
    network_tab_hint: "Deschide harta rețelei Zigbee2MQTT (topologia) în Home Assistant sau într-un tab nou.", network_no_url: "Adresa hărții rețelei nu este încă cunoscută. Introdu-o la Setări → Dispozitive și servicii → Zigbee2MQTT Manager → Configurează, ca „Adresă hartă rețea” (ex. http://192.168.1.10:8080/#/network sau /a0d7b954_zigbee2mqtt), sau setează `network_url` în card.",
    avail_activity: "da (mesaj primit recent, deși raportat offline)",
    type_Router: "Router", type_EndDevice: "Dispozitiv final",
    sec_exposes: "Funcții (exposes)", no_exposes: "Acest dispozitiv nu raportează funcții.",
    exposes_hint: "Toate funcțiile expuse de Zigbee2MQTT pentru acest dispozitiv, cu ultima valoare cunoscută. Doar afișare.",
    exposes_filter: "Filtrează funcțiile …", exposes_none_match: "Niciun rezultat.",
    ex_no_value: "nicio valoare încă", ex_read: "Citire", ex_write: "Scriere", ex_get: "Interogare",
    ex_config: "Configurare", ex_diagnostic: "Diagnostic", ex_on: "pornit", ex_off: "oprit",
    ex_range: "Interval", ex_values: "Valori", ex_endpoint: "Endpoint",
    ex_g_light: "Lumină", ex_g_switch: "Întrerupător", ex_g_fan: "Ventilator", ex_g_cover: "Jaluzea", ex_g_lock: "Încuietoare", ex_g_climate: "Climatizare",
    instance: "Instanță (stick)",
    group_by: "Grupează după", group_none: "Fără grupare", group_vendor: "Producător", group_class: "Clasă dispozitiv", group_unknown: "Necunoscut",
    chip_disabled: "Dezactivate", sec_comment: "Descriere", comment_ph: "Descrierea dispozitivului (ex. locație, data schimbării bateriei)", comment_hint: "Zigbee2MQTT salvează textul în câmpul „Descriere” (setarea „description” a dispozitivului, max. 500 de caractere). Lasă gol pentru a-l șterge.", done_comment: "Descriere salvată",
    flt_disabled: "Dezactivate", flt_stale: "Fără semnal de mult", chip_stale: "Tăcute", stale_badge: "tăcut", status_disabled: "Dezactivat în Zigbee2MQTT", group_area: "Zonă", group_no_area: "Fără zonă", f_area: "Zonă", f_ha_device: "Dispozitiv HA", f_comment: "Descriere", status_silent: "Online conform Zigbee2MQTT, dar fără semnal de mult timp – văzut ultima dată {t}.",
    expand_all: "Extinde tot", collapse_all: "Restrânge tot",
    filters: "Filtre", filter_active: "{n} active", filter_reset: "Resetează toate filtrele", filter_remove: "Elimină filtrul",
    flt_all: "Toate", flt_status: "Stare", flt_online: "Online", flt_offline: "Offline",
    flt_power: "Alimentare", flt_battery_only: "Doar pe baterie", flt_mains_only: "Doar de la rețea", flt_battery_low: "Baterie slabă",
    flt_signal: "Semnal", flt_sig_good: "Bun (100+)", flt_sig_mid: "Mediu (50–99)", flt_sig_weak: "Slab (sub 50)",
    flt_role: "Rol în rețea", flt_firmware: "Firmware", flt_fw_available: "Actualizare disponibilă",
    flt_seen: "Văzut ultima dată", flt_seen_24h: "Acum mai mult de 24 de ore", flt_seen_7d: "Acum mai mult de 7 zile",
    flt_membership: "Grupuri Zigbee", flt_no_group: "În niciun grup", flt_vendor: "Producător", flt_class: "Clasă dispozitiv",
    flt_hint: "Mai multe filtre se aplică împreună (ȘI). Fără disponibilitatea Z2M activată, online/offline se deduce din „văzut ultima dată”, ca punctul de stare. Filtrele se aplică la Dispozitive, Baterie și Actualizări.",
    cls_light: "Lumini", cls_switch: "Prize și întrerupătoare", cls_climate: "Încălzire și climatizare", cls_cover: "Jaluzele și rulouri", cls_lock: "Încuietori",
    cls_fan: "Ventilatoare", cls_remote: "Butoane și telecomenzi", cls_sensor: "Senzori", cls_other: "Altele",
    ex_set_on: "Pornit", ex_set_off: "Oprit",
    exposes_hint_switch: "Toate funcțiile expuse de Zigbee2MQTT pentru acest dispozitiv, cu ultima valoare cunoscută. Comutatoarele pot fi acționate direct și au efect imediat pe dispozitiv.",
    sec_entities: "Entități (pentru automatizări)", entities_hint: "Numele entităților din Home Assistant. Folosește iconița pentru a copia un nume în clipboard, de exemplu pentru automatizări sau scripturi.",
    no_entities: "Nu s-au găsit entități Home Assistant (este activat MQTT discovery?).",
    copy: "Copiază în clipboard", copy_all: "Copiază tot", copy_entities: "Copiază numele entităților",
    copied: "Copiat: {v}", copied_n: "{n} entități copiate",
    copy_failed: "Copierea a eșuat. Browserul permite accesul la clipboard doar prin HTTPS.", copy_manual: "Selectează pentru a copia (Ctrl+C):",
    nc_title: "Centru de notificări", nc_detected: "detectat", nc_not_installed: "neinstalat",
    nc_master: "Trimite notificări", nc_types: "Tipuri de notificări",
    nc_hint: "Centrul de notificări colectează notificările și le transmite mai departe. Aici decizi ce raportează acest manager. Lista este sortată după urgență, cele critice întâi.",
    nc_missing_hint: "Centrul de notificări nu este instalat. Comutatoarele vor avea efect după instalare; fără el nu se întâmplă nimic.",
    nc_saved: "Salvat",
    nc_sev_critical: "Critic", nc_sev_warning: "Avertizare", nc_sev_info: "Info", nc_sev_ok: "OK",
    z2m_update_available: "Actualizare disponibilă: {v}",
    z2m_update_hint: "Actualizează Zigbee2MQTT manual pe serverul său sau în containerul Docker, nu prin HACS.",
    z2m_check_now: "Verifică acum", z2m_check_failed: "Verificare imposibilă", z2m_release: "Vezi versiunea",
    net_intro: "Structura rețelei Zigbee, citită din tabelele de vecini ale routerelor. Fiecare router este atașat părintelui pe care îl raportează chiar el. Dacă nu raportează niciunul, se folosește ca aproximare cea mai bună legătură a sa spre coordonator (puternică, puține salturi).",
    net_refresh: "Recitește rețeaua",
    net_refresh_hint: "Pentru asta, Zigbee2MQTT interoghează fiecare dispozitiv pe rând. În funcție de rețea durează câteva minute și încarcă rețeaua Zigbee. Citește-o doar când ai nevoie.",
    net_loading: "Se citește rețeaua (pornit la {t}) …", net_updated: "Stare la {t}",
    net_none: "Rețeaua nu a fost citită încă. Pornește interogarea cu „Recitește rețeaua”.",
    net_error_failed: "Zigbee2MQTT nu a livrat harta rețelei.",
    net_error_timeout: "Zigbee2MQTT nu a răspuns la timp (întrerupt după 10 minute).",
    net_summary: "{routers} routere · {clients} dispozitive finale · {links} legături",
    net_coordinator: "Coordonator", net_router: "Router", net_cloud: "{n} dispozitive finale",
    net_links_routers: "Legături către routere", net_end_devices: "Dispozitive finale",
    net_rel_parent: "Părinte", net_rel_child: "Copil", net_rel_sibling: "Vecin",
    net_orphan: "Nicio conexiune cunoscută cu coordonatorul", net_unassigned: "Nicio conexiune cunoscută",
    net_unassigned_hint: "Aceste dispozitive finale nu apar în nicio tabelă de vecini (ex. momentan în afara razei, noi sau active doar scurt timp).",
    net_open_tip: "Deschide {name}", net_show_tip: "Arată dispozitivele finale ale {name}", net_no_links: "Nicio legătură cunoscută",
    net_refresh_done: "Harta rețelei actualizată", net_lqi: "Semnal", ev_network_map: "Harta rețelei citită",
    sec_monitor: "Monitorizare", ignore_offline: "Ignoră starea offline",
    ignore_offline_hint: "Dispozitivul nu este considerat offline: fără stare de problemă, fără evenimente, fără mesaj în Centrul de notificări. Util de ex. pentru lămpi alimentate printr-un întrerupător de perete.",
    ignored_badge: "Offline ignorat", status_ignored: "Offline, ignorat", flt_ignored: "Offline ignorat",
    net_map_label: "Harta rețelei Zigbee", net_native: "Deschide interfața Zigbee2MQTT",
    // Experimentell (seit 1.4.0)
    exp_title: "Experimental",
    exp_badge: "Experimental",
    exp_hint: "Aceste funcții nu sunt testate și sunt dezactivate implicit. Activează doar ce vrei să încerci; feedback-ul este binevenit.",
    exp_f_expose_numeric_edit: "Editare valori numerice",
    exp_f_expose_numeric_edit_desc: "Funcțiile numerice cu drept de scriere (de ex. luminozitatea sau decalajul) pot fi modificate în fereastră, la „Funcții”, cu un glisor sau tastând o valoare, inclusiv negativă. Același lucru se aplică numerelor din opțiunile dispozitivului.",
    exp_f_list_columns: "Listă de dispozitive pe mai multe coloane",
    exp_f_list_columns_desc: "Afișează lista de dispozitive pe mai multe coloane pe ecrane late. Numărul se setează în editorul cardului (Automat sau 1–4); intrarea din bara laterală folosește Automat.",
    ex_num_set: "Setează",
    ex_num_invalid: "Valoare nevalidă",
    exposes_hint_numeric: "Valorile numerice se modifică direct: introdu o valoare și apasă „Setează” sau Enter. Valoarea are efect imediat pe dispozitiv.",
  },
  it: {
    st_mains: "Alimentazione di rete",
    st_battery_powered: "A batteria",
    tab_statistics: "Statistiche",
    st_hint: "Valutazione dei dispositivi attualmente noti e dell'ultima mappa di rete letta.",
    st_overview: "Panoramica",
    st_avail_hint: "Zigbee2MQTT non segnala la disponibilità di questi dispositivi. Attiva `availability: true` in Zigbee2MQTT per vedere Online e Offline.",
    st_kinds: "Tipi di dispositivo",
    st_weakest: "Segnale più debole",
    st_b_full: "Piena",
    st_b_ok: "Buona",
    st_b_low: "Bassa",
    st_b_crit: "Critica",
    st_lowest: "Livelli di batteria più bassi",
    st_activity: "Attività",
    st_seen_hour: "Ultima ora",
    st_seen_day: "Ultime 24 ore",
    st_seen_older: "Più di 24 ore fa",
    st_chatty: "Più messaggi (dall'avvio)",
    st_chatty_none: "Nessun messaggio ancora conteggiato. Il conteggio inizia all'attivazione della funzione e riparte a ogni riavvio.",
    st_models: "Modelli più frequenti",
    st_links: "Collegamenti",
    st_avg_link: "Segnale medio dei collegamenti",
    st_depth: "Router per livello",
    st_depth_n: "Livello {n}",
    fb_given: "Riscontro inviato",
    fb_sent_question: "Hai inviato la segnalazione?",
    fb_sent_yes: "Sì, inviata",
    fb_sent_no: "No",
    st_busiest: "Più dispositivi finali per router",
    st_no_network: "La mappa di rete non è ancora stata letta. Leggila nella scheda «Rete».",
    st_fw_none: "Senza supporto OTA",
    st_vendors_n: "{n} produttori",
    img_title: "Immagine",
    img_upload: "Carica",
    img_camera: "Scatta una foto",
    img_remove: "Rimuovi immagine",
    img_hint: "L'immagine viene ridotta prima del salvataggio (al massimo 640 pixel) e sostituisce l'immagine predefinita nell'elenco e nella finestra.",
    img_saved: "Immagine salvata",
    img_removed: "Immagine rimossa",
    img_error: "Impossibile elaborare l'immagine.",
    img_camera_denied: "Nessun accesso alla fotocamera. Consentilo nel browser o scegli «Carica».",
    img_capture: "Scatta",
    exp_f_device_images: "Immagini dei dispositivi personalizzate",
    exp_f_device_images_desc: "Nella finestra di un dispositivo, sotto «Immagine», puoi caricare un'immagine tua o scattarla con la fotocamera. Viene ridotta prima del caricamento e sostituisce l'immagine predefinita nella scheda.",
    exp_f_statistics_tab: "Scheda Statistiche",
    exp_f_statistics_tab_desc: "Mostra la scheda «Statistiche» con valutazioni su dispositivi, segnale, batterie, attività e rete.",
    net_parent_reported: "Genitore (segnalato): {name}",
    net_parent_estimated: "Nessun genitore segnalato, stimato dal collegamento migliore: {name}",
    net_parent_path: "Il percorso più favorevole passerebbe da {name}",
    connecting: "Connessione …",
    error_generic: "Azione non riuscita.",
    tab_devices: "Dispositivi", tab_battery: "Batteria", tab_updates: "Aggiornamenti",
    tab_groups: "Gruppi", tab_bindings: "Associazioni", tab_bridge: "Impostazioni",
    exp_f_network_parents: "Albero di rete in base ai nodi padre segnalati",
    exp_f_external_broker: "Broker MQTT esterno",
    exp_f_notification_center: "Collegamento al Notification Center",
    exp_f_category_toggles: "Mostrare o nascondere le categorie nelle impostazioni",
    exp_g_devices: "Dispositivi",
    exp_g_views: "Viste",
    exp_g_background: "In background",
    cat_card_title: "Categorie",
    cat_card_hint: "Vale solo in questo browser. Per tutti, imposta categorie e aspetto nell'editor della scheda.",
    cols_user: "Colonne dell'elenco dispositivi", cols_card: "Come nell'editor della scheda", cols_one: "1 (più colonne disattivato)", cols_auto: "Automatico",
    chip_devices: "Dispositivi", chip_offline: "Offline", chip_low_battery: "Batteria scarica", chip_updates: "Aggiornamenti",
    search: "Cerca nome, modello o IEEE", sort: "Ordina",
    sort_name_asc: "Nome A–Z", sort_name_desc: "Nome Z–A", sort_battery_asc: "Batteria (prima la più bassa)",
    sort_lqi_asc: "Segnale (prima il più debole)", sort_last_seen_desc: "Ultimo contatto (prima il più recente)",
    sort_last_seen_asc: "Ultimo contatto (prima il meno recente)", sort_ota: "Stato aggiornamento",
    no_data: "Ancora nessun dato da Zigbee2MQTT. Il bridge è in funzione?", no_results: "Nessun risultato.",
    show_more: "Mostra altri {n}",
    status_online: "Online (secondo Zigbee2MQTT)", status_offline: "Offline (secondo Zigbee2MQTT)", status_seen: "Probabilmente online – ultimo contatto {t}. La disponibilità (availability) di Z2M non è attiva.", status_stale: "Nessun segnale da molto tempo – ultimo contatto {t}. La disponibilità (availability) di Z2M non è attiva.", status_unknown: "Stato sconosciuto – nessun messaggio ricevuto finora.",
    offline: "offline", online: "online", unknown: "sconosciuto", inactive: "inattivo", interviewing: "Interrogazione in corso", disabled: "disattivato",
    never: "mai", yes: "sì", no: "no", close: "Chiudi", save: "Salva", add: "Aggiungi", cancel: "Annulla",
    confirm: "Sicuro?", loading: "Caricamento …", details: "Dettagli", remove: "Rimuovi dispositivo", rename: "Rinomina",
    group: "Gruppo",
    bridge_error: "Nessuna connessione con l'integrazione", bridge_offline: "Bridge Zigbee2MQTT offline",
    bridge_offline_hint: "Il bridge non risponde. I valori mostrati provengono dalla cache.",
    bridge_incompatible: "Versione di Zigbee2MQTT non supportata",
    bridge_incompatible_hint: "Versione rilevata {v} – serve Zigbee2MQTT 2.x.",
    pairing_active: "Abbinamento attivo", pairing_start: "Avvia abbinamento", pairing_stop: "Interrompi abbinamento", until: "fino alle {time}",
    restart_required: "Riavvio necessario", restart_required_hint: "Zigbee2MQTT segnala opzioni modificate che richiedono un riavvio.",
    job_check: "Verifica firmware in corso", job_update: "Installazione degli aggiornamenti firmware in corso",
    check_all: "Cerca aggiornamenti per tutti", checking: "Verifica avviata …", update_all: "Installa {n} aggiornamenti uno alla volta",
    update_all_hint: "Gli aggiornamenti vengono installati uno dopo l'altro, mai in parallelo. I dispositivi devono restare alimentati e nel raggio di copertura.",
    install: "Installa", check: "Cerca aggiornamento", update_now: "Installa aggiornamento",
    ota_available: "Aggiornamento disponibile", ota_updating: "Aggiornamento in corso", ota_scheduled: "Pianificato", ota_idle: "Aggiornato",
    ota_unknown: "Non verificato", ota_unsupported: "Questo dispositivo non supporta gli aggiornamenti OTA.",
    update_confirm: "Durante l'aggiornamento il dispositivo deve restare alimentato e nel raggio di copertura.",
    update_found: "Aggiornamento disponibile", no_update: "Nessun aggiornamento disponibile", done_update: "Aggiornamento completato",
    group_name: "Nome del nuovo gruppo", group_create: "Crea gruppo", group_delete: "Elimina gruppo", group_empty: "Questo gruppo non ha ancora membri.",
    group_add_member: "Aggiungi dispositivo", remove_member: "Rimuovi dal gruppo", no_groups: "Ancora nessun gruppo.",
    group_broadcast_hint: "I gruppi inviano i comandi in broadcast a tutti i membri contemporaneamente.", done_group: "Gruppo aggiornato",
    no_groups_device: "Non fa parte di nessun gruppo.",
    no_bindings: "Nessuna associazione.", no_bindings_device: "Nessuna associazione configurata.",
    bindings_hint: "Le associazioni (binding) collegano i dispositivi direttamente (ad es. interruttore → luce) e funzionano anche senza Home Assistant.",
    bind: "Associa", unbind: "Dissocia", bind_target: "Destinazione (dispositivo o gruppo)", pick_target: "Scegli una destinazione.",
    bind_hint: "Senza selezione vengono associati tutti i cluster compatibili. Prima risveglia i dispositivi a batteria premendo un tasto.",
    done_bound: "Associato", done_unbound: "Associazione rimossa",
    sec_app: "Versione dell'app", f_integration_version: "Integrazione", f_card_version: "Scheda", f_latest_version: "Ultima versione",
    app_up_to_date: "Aggiornata", app_update_available: "Aggiornamento disponibile: {v}", app_check_failed: "Verifica non riuscita (GitHub non raggiungibile)", app_not_checked: "non ancora verificata",
    f_checked: "Ultima verifica", app_check_now: "Verifica ora", app_checking: "Ricerca di una nuova versione …", app_release: "Vedi release",
    app_update_hint: "Aggiorna tramite HACS (integrazione) e riavvia Home Assistant. Poi ricarica il browser (Ctrl+F5).",
    z2m_update_available: "Aggiornamento disponibile: {v}", z2m_update_hint: "Aggiorna Zigbee2MQTT manualmente sul suo server o nel container Docker, non tramite HACS.",
    z2m_check_now: "Verifica ora", z2m_check_failed: "Verifica non possibile", z2m_release: "Vedi release",
    app_mismatch: "La scheda ({card}) e l'integrazione ({integration}) hanno versioni diverse. Svuota la cache del browser (Ctrl+F5) o ricarica l'app.",
    sec_status: "Stato", sec_pairing: "Abbinamento", sec_options: "Opzioni del bridge", sec_maintenance: "Manutenzione", sec_events: "Eventi",
    f_status: "Stato", f_version: "Versione di Zigbee2MQTT", f_coordinator: "Coordinatore", f_base_topic: "Topic di base", f_pairing: "Abbinamento",
    pairing_hint: "La modalità di abbinamento resta attiva al massimo 254 secondi.",
    opt_log_level: "Livello di log", opt_last_seen: "Formato di “Ultimo contatto”",
    options_hint: "Le modifiche vengono inviate subito a Zigbee2MQTT. Alcune opzioni richiedono un riavvio.",
    done_bridge_option: "Opzione salvata", restart: "Riavvia bridge",
    restart_hint: "Riavvia solo Zigbee2MQTT. La rete Zigbee resta irraggiungibile per qualche istante.", done_restart: "Riavvio richiesto",
    read_only_hint: "Questa scheda è in sola lettura.", no_events: "Nessun evento dall'avvio.",
    ev_device_joined: "Entrato nella rete", ev_device_leave: "Uscito dalla rete", ev_device_interview: "Interrogazione", ev_device_announce: "Annunciato",
    ev_offline: "Offline", ev_online: "Di nuovo online", ev_battery_low: "Batteria scarica", ev_update_available: "Aggiornamento disponibile",
    sec_info: "Informazioni", sec_device_options: "Opzioni del dispositivo", sec_firmware: "Firmware", sec_remove: "Rimuovi dispositivo",
    new_name: "Nuovo nome", rename_entities_hint: "La rinomina aggiorna anche {n} entità in Home Assistant:",
    done_renamed: "Rinominato", done_options: "Opzioni salvate", no_options: "Questo dispositivo non ha opzioni configurabili.",
    options_device_hint: "Zigbee2MQTT salva queste opzioni nella sua configurazione.", no_changes: "Nessuna modifica.",
    remove_hint: "Rimuove il dispositivo dalla rete Zigbee. Dopo andrà abbinato di nuovo.",
    force_remove: "Forza (anche se il dispositivo non risponde)", done_removed: "Dispositivo rimosso",
    f_vendor: "Produttore", f_model: "Modello", f_description: "Descrizione del prodotto", f_type: "Tipo", f_ieee: "Indirizzo IEEE", f_nwk: "Indirizzo di rete",
    f_power: "Alimentazione", f_firmware: "Build del firmware", f_lqi: "Qualità del collegamento", f_battery: "Batteria", f_voltage: "Tensione",
    f_available: "Raggiungibile", f_last_seen: "Ultimo contatto",
    flt_missing: "Mancante in Zigbee2MQTT", chip_missing: "Mancanti", status_missing: "Mancante in Zigbee2MQTT (ultimo dispositivo noto)", missing_badge: "mancante", missing_hint: "Questi dispositivi erano noti ma ora mancano dall'elenco dei dispositivi di Zigbee2MQTT. Spariscono da qui da soli quando ritornano.", missing_popup_hint: "Questo dispositivo non è più nell'elenco dei dispositivi di Zigbee2MQTT. Sono mostrati gli ultimi dati noti. Se ritorna, il contrassegno sparisce da solo; con “Dimentica” lo togli da questo elenco.", forget: "Dimentica", forget_all: "Dimentica tutti i mancanti", f_missing_since: "Scomparso", network: "Rete", network_open: "Apri la mappa di rete di Zigbee2MQTT", open_entity: "Apri l'entità in Home Assistant", open_device: "Apri il dispositivo in Home Assistant", ev_device_missing: "Mancante in Zigbee2MQTT", ev_device_back: "Di nuovo nell'elenco dei dispositivi",
    network_tab_hint: "Apre la mappa di rete (topologia) di Zigbee2MQTT in Home Assistant o in una nuova scheda del browser.", network_no_url: "Nessun indirizzo noto per la mappa di rete. Inseriscilo in Impostazioni → Dispositivi e servizi → Zigbee2MQTT Manager → Configura come “Indirizzo della mappa di rete” (ad es. http://192.168.1.10:8080/#/network o /a0d7b954_zigbee2mqtt), oppure imposta `network_url` nella scheda.",
    net_intro: "Struttura della rete Zigbee, ricavata dalle tabelle dei vicini dei router. Ogni router è agganciato al genitore che segnala lui stesso. Se non ne segnala nessuno, come approssimazione vale il suo collegamento migliore verso il coordinatore (forte, pochi salti).", net_refresh: "Rileggi la rete", net_refresh_hint: "Per farlo Zigbee2MQTT interroga i dispositivi uno per uno. A seconda della rete richiede diversi minuti e carica la rete Zigbee. Rileggila solo quando serve.", net_loading: "Lettura della rete (avviata {t}) …",
    net_updated: "Aggiornata {t}", net_none: "La rete non è ancora stata letta. Avvia la lettura con “Rileggi la rete”.", net_error_failed: "Zigbee2MQTT non ha fornito la mappa di rete.", net_error_timeout: "Zigbee2MQTT non ha risposto in tempo (interrotto dopo 10 minuti).",
    net_summary: "{routers} router · {clients} dispositivi finali · {links} collegamenti", net_coordinator: "Coordinatore", net_router: "Router", net_cloud: "{n} dispositivi finali",
    net_links_routers: "Collegamenti ai router", net_end_devices: "Dispositivi finali", net_rel_parent: "Genitore", net_rel_child: "Figlio",
    net_rel_sibling: "Vicino", net_orphan: "Nessun collegamento noto con il coordinatore", net_unassigned: "Nessun collegamento noto", net_unassigned_hint: "Questi dispositivi finali non compaiono in nessuna tabella dei vicini (ad es. ora fuori portata, nuovi o attivi solo per poco).",
    net_open_tip: "Apri {name}", net_show_tip: "Mostra i dispositivi finali di {name}", net_no_links: "Nessun collegamento noto", net_refresh_done: "Mappa di rete aggiornata",
    net_lqi: "Segnale", ev_network_map: "Mappa di rete letta", sec_monitor: "Monitoraggio", ignore_offline: "Ignora lo stato offline",
    ignore_offline_hint: "Il dispositivo non conta come offline: nessuno stato di problema, nessun evento, nessun messaggio al Notification Center. Utile ad es. per lampade dietro un interruttore a muro.", ignored_badge: "Offline ignorato", status_ignored: "Offline, ignorato", flt_ignored: "Offline ignorato",
    net_map_label: "Mappa della rete Zigbee", net_native: "Apri l'interfaccia di Zigbee2MQTT",
    net_zoom_label: "Zoom della mappa di rete", net_zoom_out: "Riduci", net_zoom_in: "Ingrandisci", net_zoom_fit: "Adatta", net_zoom_reset: "Ripristina al 100 %", net_zoom_hint: "Zoom: cursore o pulsanti; sul telefono pizzica con due dita, sul computer Ctrl + rotellina del mouse. Tieni premuto il tasto del mouse e trascina per spostare la mappa in ogni direzione.",
    status_lost: "Offline – ultimo messaggio {t} (limite: {d} giorni), probabilmente non è più nella rete.", lost_badge: "perso", avail_silent: "no (nessun messaggio da giorni)", flt_lost: "Persi (nessun messaggio da molto tempo)",
    avail_activity: "sì (messaggio ricevuto di recente, nonostante la segnalazione offline)",
    type_Router: "Router", type_EndDevice: "Dispositivo finale",
    sec_exposes: "Funzioni (exposes)", no_exposes: "Questo dispositivo non segnala alcuna funzione.",
    exposes_hint: "Tutte le funzioni che Zigbee2MQTT espone per questo dispositivo, con l'ultimo valore noto. Solo visualizzazione.",
    exposes_filter: "Filtra le funzioni …", exposes_none_match: "Nessun risultato.",
    ex_no_value: "ancora nessun valore", ex_read: "Lettura", ex_write: "Scrittura", ex_get: "Interrogazione",
    ex_config: "Configurazione", ex_diagnostic: "Diagnostica", ex_on: "acceso", ex_off: "spento",
    ex_range: "Intervallo", ex_values: "Valori", ex_endpoint: "Endpoint",
    ex_g_light: "Luce", ex_g_switch: "Interruttore", ex_g_fan: "Ventilatore", ex_g_cover: "Tapparella", ex_g_lock: "Serratura", ex_g_climate: "Clima",
    instance: "Istanza (chiavetta)",
    // Grouping and filters (since 1.1.0)
    group_by: "Raggruppa per", group_none: "Nessun raggruppamento", group_vendor: "Produttore", group_class: "Classe del dispositivo", group_unknown: "Sconosciuto",
    chip_disabled: "Disattivati", sec_comment: "Descrizione", comment_ph: "Descrizione del dispositivo (ad es. posizione, data del cambio batteria)", comment_hint: "Zigbee2MQTT salva il testo nel campo “Descrizione”, cioè nell'impostazione del dispositivo “description” (al massimo 500 caratteri). Lascialo vuoto per eliminarlo.", done_comment: "Descrizione salvata",
    flt_disabled: "Disattivati", flt_stale: "Nessun segnale da molto", chip_stale: "Silenziosi", stale_badge: "silenzioso", status_disabled: "Disattivato in Zigbee2MQTT", group_area: "Area", group_no_area: "Nessuna area", f_area: "Area", f_ha_device: "Dispositivo HA", f_comment: "Descrizione", status_silent: "Online secondo Zigbee2MQTT, ma nessun segnale da molto tempo – ultimo contatto {t}.",
    expand_all: "Espandi tutto", collapse_all: "Comprimi tutto",
    filters: "Filtri", filter_active: "{n} attivi", filter_reset: "Azzera tutti i filtri", filter_remove: "Rimuovi filtro",
    flt_all: "Tutti", flt_status: "Stato", flt_online: "Online", flt_offline: "Offline",
    flt_power: "Alimentazione", flt_battery_only: "Solo dispositivi a batteria", flt_mains_only: "Solo alimentati da rete", flt_battery_low: "Batteria scarica",
    flt_signal: "Segnale", flt_sig_good: "Buono (100+)", flt_sig_mid: "Medio (50–99)", flt_sig_weak: "Debole (sotto 50)",
    flt_role: "Ruolo nella rete", flt_firmware: "Firmware", flt_fw_available: "Aggiornamento disponibile",
    flt_seen: "Ultimo contatto", flt_seen_24h: "Più di 24 ore fa", flt_seen_7d: "Più di 7 giorni fa",
    flt_membership: "Gruppi Zigbee", flt_no_group: "In nessun gruppo", flt_vendor: "Produttore", flt_class: "Classe del dispositivo",
    flt_hint: "Più filtri valgono insieme (E). Se la disponibilità (availability) di Z2M non è attiva, online/offline si ricava da “Ultimo contatto”, come il pallino di stato. I filtri valgono per Dispositivi, Batteria e Aggiornamenti.",
    cls_light: "Luci", cls_switch: "Prese e interruttori", cls_climate: "Riscaldamento e clima", cls_cover: "Tapparelle e tende", cls_lock: "Serrature",
    cls_fan: "Ventilatori", cls_remote: "Pulsanti e telecomandi", cls_sensor: "Sensori", cls_other: "Altro",
    // Switches in the features, copy entities (since 1.1.0)
    ex_set_on: "Acceso", ex_set_off: "Spento",
    exposes_hint_switch: "Tutte le funzioni che Zigbee2MQTT espone per questo dispositivo, con l'ultimo valore noto. Gli interruttori si possono azionare direttamente e agiscono subito sul dispositivo.",
    sec_entities: "Entità (per le automazioni)", entities_hint: "Nomi delle entità in Home Assistant. Con l'icona copi un nome negli appunti, ad esempio per automazioni o script.",
    no_entities: "Nessuna entità di Home Assistant trovata (la discovery MQTT è attiva?).",
    copy: "Copia negli appunti", copy_all: "Copia tutto", copy_entities: "Copia i nomi delle entità",
    copied: "Copiato: {v}", copied_n: "{n} entità copiate",
    copy_failed: "Copia non riuscita. Il browser consente l'accesso agli appunti solo tramite HTTPS.", copy_manual: "Seleziona per copiare (Ctrl+C):",
    // Notification Center (since 1.2.0)
    nc_title: "Notification Center", nc_detected: "rilevato", nc_not_installed: "non installato",
    nc_master: "Invia notifiche", nc_types: "Tipi di notifica",
    nc_hint: "Il Notification Center raccoglie le notifiche e le inoltra. Qui decidi cosa segnala questo manager. L'elenco è ordinato per urgenza, prima quelle critiche.",
    nc_missing_hint: "Il Notification Center non è installato. Gli interruttori hanno effetto quando viene installato; senza non succede nulla.",
    nc_saved: "Salvato",
    nc_sev_critical: "Critico", nc_sev_warning: "Avviso", nc_sev_info: "Info", nc_sev_ok: "OK",
    // Experimentell (seit 1.4.0)
    exp_title: "Sperimentale",
    exp_badge: "Sperimentale",
    exp_hint: "Queste funzioni non sono verificate e sono disattivate per impostazione predefinita. Attiva solo ciò che vuoi provare; i feedback sono benvenuti.",
    exp_f_expose_numeric_edit: "Modifica valori numerici",
    exp_f_expose_numeric_edit_desc: "Le funzioni numeriche scrivibili (ad es. luminosità o offset) si possono modificare nella finestra, sotto «Funzioni», con un cursore o digitando un valore, anche negativo. Lo stesso vale per i numeri nelle opzioni del dispositivo.",
    exp_f_list_columns: "Elenco dispositivi su più colonne",
    exp_f_list_columns_desc: "Mostra l'elenco dei dispositivi su più colonne sugli schermi larghi. Il numero si imposta nell'editor della scheda (Automatico o da 1 a 4); la voce nella barra laterale usa Automatico.",
    ex_num_set: "Imposta",
    ex_num_invalid: "Valore non valido",
    exposes_hint_numeric: "I valori numerici si modificano direttamente: inserisci un valore e premi «Imposta» o Invio. Il valore agisce subito sul dispositivo.",
  },
  // Српски (ћирилица)
  sr: {
    st_mains: "Напајање из мреже",
    st_battery_powered: "Напајање батеријом",
    tab_statistics: "Статистика",
    st_hint: "Анализа тренутно познатих уређаја и последње прочитане мреже.",
    st_overview: "Преглед",
    st_avail_hint: "Zigbee2MQTT не пријављује доступност ових уређаја. Укључи `availability: true` у Zigbee2MQTT да би се приказали Онлајн и Офлајн.",
    st_kinds: "Врсте уређаја",
    st_weakest: "Најслабији сигнал",
    st_b_full: "Пуна",
    st_b_ok: "У реду",
    st_b_low: "Ниска",
    st_b_crit: "Критична",
    st_lowest: "Најнижи нивои батерије",
    st_activity: "Активност",
    st_seen_hour: "Последњи сат",
    st_seen_day: "Последња 24 сата",
    st_seen_older: "Старије од 24 сата",
    st_chatty: "Највише порука (од покретања)",
    st_chatty_none: "Још нема пребројаних порука. Бројање почиње укључивањем функције и креће испочетка при сваком поновном покретању.",
    st_models: "Најчешћи модели",
    st_links: "Везе",
    st_avg_link: "Просечан сигнал веза",
    st_depth: "Рутери по нивоу",
    st_depth_n: "Ниво {n}",
    fb_given: "Повратна информација послата",
    fb_sent_question: "Да ли сте послали пријаву?",
    fb_sent_yes: "Да, послата",
    fb_sent_no: "Не",
    st_busiest: "Највише крајњих уређаја по рутеру",
    st_no_network: "Мрежна мапа још није прочитана. Прочитај је у картици „Мрежа”.",
    st_fw_none: "Без OTA подршке",
    st_vendors_n: "{n} произвођача",
    img_title: "Слика",
    img_upload: "Отпреми",
    img_camera: "Сликај",
    img_remove: "Уклони слику",
    img_hint: "Слика се пре чувања смањује (највише 640 пиксела) и замењује подразумевану слику у листи и прозору.",
    img_saved: "Слика је сачувана",
    img_removed: "Слика је уклоњена",
    img_error: "Слика није могла да се обради.",
    img_camera_denied: "Нема приступа камери. Дозволи је у прегледачу или изабери „Отпреми”.",
    img_capture: "Сними",
    exp_f_device_images: "Сопствене слике уређаја",
    exp_f_device_images_desc: "У прозору уређаја, под „Слика”, можеш отпремити сопствену слику или је снимити камером. Смањује се пре отпремања и у картици замењује подразумевану слику.",
    exp_f_statistics_tab: "Картица Статистика",
    exp_f_statistics_tab_desc: "Приказује картицу „Статистика” са анализама уређаја, сигнала, батерија, активности и мреже.",
    net_parent_reported: "Родитељ (пријављен): {name}",
    net_parent_estimated: "Родитељ није пријављен, процена према најбољој вези: {name}",
    net_parent_path: "Најповољнија путања би ишла преко {name}",
    connecting: "Повезивање …",
    error_generic: "Акција није успела.",
    tab_devices: "Уређаји", tab_battery: "Батерија", tab_updates: "Ажурирања",
    tab_groups: "Групе", tab_bindings: "Повезивања", tab_bridge: "Подешавања",
    exp_f_network_parents: "Стабло мреже по пријављеним родитељским чворовима",
    exp_f_external_broker: "Спољни MQTT брокер",
    exp_f_notification_center: "Веза са Notification Center",
    exp_f_category_toggles: "Приказ и сакривање категорија у подешавањима",
    exp_g_devices: "Уређаји",
    exp_g_views: "Прикази",
    exp_g_background: "У позадини",
    cat_card_title: "Категорије",
    cat_card_hint: "Важи само у овом прегледачу. За све, категорије и изглед подесите у едитору картице.",
    cols_user: "Колоне листе уређаја", cols_card: "Као у едитору картице", cols_one: "1 (више колона искључено)", cols_auto: "Аутоматски",
    chip_devices: "Уређаји", chip_offline: "Ван мреже", chip_low_battery: "Слаба батерија", chip_updates: "Ажурирања",
    search: "Претражи по називу, моделу или IEEE адреси", sort: "Сортирање",
    sort_name_asc: "Назив А–Ш", sort_name_desc: "Назив Ш–А", sort_battery_asc: "Батерија (прво најнижа)",
    sort_lqi_asc: "Сигнал (прво најслабији)", sort_last_seen_desc: "Последњи пут виђен (прво најновије)",
    sort_last_seen_asc: "Последњи пут виђен (прво најстарије)", sort_ota: "Статус ажурирања",
    no_data: "Још увек нема података са „Zigbee2MQTT”. Да ли мост ради?", no_results: "Нема резултата.",
    show_more: "Прикажи још {n}",
    status_online: "На мрежи (према „Zigbee2MQTT”)", status_offline: "Ван мреже (према „Zigbee2MQTT”)", status_seen: "Вероватно на мрежи – последњи пут виђен {t}. Z2M доступност није активна.", status_stale: "Дуго без сигнала – последњи пут виђен {t}. Z2M доступност није активна.", status_unknown: "Статус непознат – још увек нема примљених порука.",
    offline: "ван мреже", online: "на мрежи", unknown: "непознато", inactive: "неактивно", interviewing: "Интервју", disabled: "онемогућено",
    never: "никада", yes: "да", no: "не", close: "Затвори", save: "Сачувај", add: "Додај", cancel: "Откажи",
    confirm: "Да ли сте сигурни?", loading: "Учитавање …", details: "Детаљи", remove: "Уклони уређај", rename: "Преименуј",
    group: "Група",

    bridge_error: "Нема везе са интеграцијом", bridge_offline: "„Zigbee2MQTT” мост је ван мреже",
    bridge_offline_hint: "Мост не одговара. Приказане вредности су из кеш меморије.",
    bridge_incompatible: "Верзија „Zigbee2MQTT” није подржана",
    bridge_incompatible_hint: "Детектована верзија {v} – потребна је „Zigbee2MQTT” 2.x.",
    pairing_active: "Упаривање је активно", pairing_start: "Покрени упаривање", pairing_stop: "Заустави упаривање", until: "до {time}",
    restart_required: "Потребно је поновно покретање", restart_required_hint: "„Zigbee2MQTT” јавља да постоје измењене опције које захтевају поновно покретање.",
    job_check: "Провера фирмвера је у току", job_update: "Инсталација ажурирања фирмвера је у току",

    check_all: "Провери ажурирања за све", checking: "Провера је покренута …", update_all: "Инсталирај {n} ажурирања узастопно",
    update_all_hint: "Ажурирања се инсталирају једно за другим, никада паралелно. Уређаји би требало да имају напајање и да остану у домету.",
    install: "Инсталирај", check: "Провери има ли ажурирања", update_now: "Инсталирај ажурирање",
    ota_available: "Ажурирање је доступно", ota_updating: "Ажурирање је у току", ota_scheduled: "Заказано", ota_idle: "Ажурно",
    ota_unknown: "Није проверено", ota_unsupported: "Овај уређај не подржава OTA ажурирања.",
    update_confirm: "Током ажурирања уређај мора имати напајање и остати у домету.",
    update_found: "Ажурирање је доступно", no_update: "Нема доступних ажурирања", done_update: "Ажурирање је завршено",

    group_name: "Назив нове групе", group_create: "Креирај групу", group_delete: "Обриши групу", group_empty: "Ова група још увек нема чланова.",
    group_add_member: "Додај уређај", remove_member: "Уклони из групе", no_groups: "Нема креираних група.",
    group_broadcast_hint: "Групе шаљу команде као „broadcast” свим члановима истовремено.", done_group: "Група је ажурирана",
    no_groups_device: "Није члан ниједне групе.",
    //
    no_bindings: "Нема активних повезивања.", no_bindings_device: "Нема подешених повезивања.",
    bindings_hint: "Повезивања директно повезују уређаје (нпр. прекидач → лампа) и функционишу чак и без „Home Assistant”-а.",
    bind: "Повежи", unbind: "Раскини везу", bind_target: "Циљ (уређај или група)", pick_target: "Изаберите циљ.",
    bind_hint: "Ако ништа није изабрано, сви одговарајући кластери ће бити повезани. Претходно пробудите уређаје на батерије притиском на дугме.",
    done_bound: "Повезано", done_unbound: "Веза је раскинута",

    sec_app: "Верзија апликације", f_integration_version: "Интеграција", f_card_version: "Картица", f_latest_version: "Најновија верзија",
    app_up_to_date: "Ажурно", app_update_available: "Доступно ажурирање: {v}", app_check_failed: "Провера није могућа („GitHub” је недоступан)", app_not_checked: "још није проверено",
    f_checked: "Последњи пут проверено", app_check_now: "Провери сада", app_checking: "Проверавам да ли има нове верзије …", app_release: "Погледај издање",
    app_update_hint: "Ажурирајте преко HACS-а (интеграција) и поново покрените „Home Assistant”. Након тога освежите прегледач (Ctrl+F5).",
    z2m_update_available: "Доступно ажурирање: {v}", z2m_update_hint: "Ажурирање се врши ручно на „Zigbee2MQTT” серверу, односно у Докер контејнеру, а не преко HACS-а.",
    z2m_check_now: "Провери сада", z2m_check_failed: "Провера није могућа", z2m_release: "Погледај издање",
    app_mismatch: "Картица ({card}) и интеграција ({integration}) имају различите верзије. Испразните кеш прегледача (Ctrl+F5) или поново учитајте апликацију.",
    sec_status: "Статус", sec_pairing: "Упаривање", sec_options: "Опције моста", sec_maintenance: "Одржавање", sec_events: "Догађаји",
    f_status: "Статус", f_version: "Верзија „Zigbee2MQTT”", f_coordinator: "Координатор", f_base_topic: "Base-Topic", f_pairing: "Упаривање",
    pairing_hint: "Режим упаривања остаје активан највише 254 секунде.",
    opt_log_level: "Ниво логовање (Log-Level)", opt_last_seen: "Формат за „Последњи пут виђен”",
    options_hint: "Измене се одмах шаљу у „Zigbee2MQTT”. Неке опције захтевају поновно покретање.",
    done_bridge_option: "Опција је сачувана", restart: "Поново покрени мост",
    restart_hint: "Поново покреће само „Zigbee2MQTT”. За то време „Zigbee” мрежа ће кратко бити недоступна.", done_restart: "Затражено поновно покретање",
    read_only_hint: "Картица је заштићена од уписа (само за читање).", no_events: "Нема догађаја од покретања.",
    ev_device_joined: "Придружен", ev_device_leave: "Напустио мрежу", ev_device_interview: "Интервју", ev_device_announce: "Најављује се",
    ev_offline: "Ван мреже", ev_online: "Поново на мрежи", ev_battery_low: "Слаба батерија", ev_update_available: "Ажурирање је доступно",
    //
    sec_info: "Информације", sec_device_options: "Опције уређаја", sec_firmware: "Фирмвер", sec_remove: "Уклони уређај",
    new_name: "Нови назив", rename_entities_hint: "Приликом преименовања биће прилагођено и {n} ентитета у „Home Assistant”-у:",
    done_renamed: "Преименовано", done_options: "Опције су сачуване", no_options: "Овај уређај нема опција које се могу подесити.",
    options_device_hint: "„Zigbee2MQTT” чува опције у својој конфигурацији.", no_changes: "Нема измена.",
    remove_hint: "Уклања уређај из Жигби мреже. Након тога се мора поново упарити.",
    force_remove: "Присилно уклони (чак и ако уређај не одговара)", done_removed: "Уређај је уклоњен",
    f_vendor: "Произвођач", f_model: "Модел", f_description: "Опис производа", f_type: "Тип", f_ieee: "IEEE адреса", f_nwk: "Мрежна адреса",
    f_power: "Напајање", f_firmware: "Верзија фирмвера", f_lqi: "Квалитет сигнала", f_battery: "Батерија", f_voltage: "Напон",
    f_available: "Доступан", f_last_seen: "Последњи пут виђен",
    flt_missing: "Недостаје у „Zigbee2MQTT”-у", chip_missing: "Недостаје", status_missing: "Недостаје у „Zigbee2MQTT”-у (последњи познати уређај)", missing_badge: "недостаје", missing_hint: "Ови уређаји су били познати, али тренутно недостају на листи уређаја у „Zigbee2MQTT”-у. Нестаће сами чим се врате.", missing_popup_hint: "Овај уређај се више не налази на листи уређаја у „Zigbee2MQTT”-у. Приказани су последњи познати подаци. Ако се врати, ознака ће сама нестати; опцијом „Заборави” уклањате га са ове листе.", forget: "Заборави", forget_all: "Заборави све који недостају", f_missing_since: "Недостаје од", network: "Мрежа", network_open: "Отвори „Zigbee2MQTT” мрежну мапу", open_entity: "Отвори ентитет у „Home Assistant”-у", open_device: "Отвори уређај у „Home Assistant”-у", ev_device_missing: "Недостаје у „Zigbee2MQTT”-у", ev_device_back: "Поново на листи уређаја",
    network_tab_hint: "Отвара „Zigbee2MQTT” мрежну мапу (топологију) у „Home Assistant”-у или у новој картици.", network_no_url: "Адреса мрежне мапе још увек није позната. Унесите је под Подешавања → Уређаји и услуге → Zigbee2MQTT Manager → Конфигуриши као „Адреса мрежне мапе” (нпр. http://192.168.1.10:8080/#/network или /a0d7b954_zigbee2mqtt), или је поставите у картици као `network_url`.",
    net_intro: "Приказ структуре Жигби мреже на основу табела суседства рутера. Сваки рутер је повезан са родитељем који сам пријављује. Ако не пријављује ниједног, као апроксимација служи његова најбоља веза са координатором (јак сигнал, мало скокова).", net_refresh: "Поново учитај мрежу", net_refresh_hint: "„Zigbee2MQTT” због овога шаље упит сваком уређају појединачно. То може потрајати неколико минута у зависности од величине мреже и оптерећује Жигби мрежу. Освежавајте је само када вам је заиста потребно.", net_loading: "Мрежа се учитава (покренуто у {t}) …",
    net_updated: "Стање: {t}", net_none: "Мрежа још увек није учитана. Покрените упит кликом на „Поново учитај мрежу”.", net_error_failed: "„Zigbee2MQTT” није доставио податке за мрежну мапу.", net_error_timeout: "„Zigbee2MQTT” није одговорио на време (прекинуто након 10 минута).",
    net_summary: "{routers} рутера · {clients} крајњих уређаја · {links} веза", net_coordinator: "Координатор", net_router: "Рутер", net_cloud: "{n} крајњих уређаја",
    net_links_routers: "Везе са рутерима", net_end_devices: "Крајњи уређаји", net_rel_parent: "Надређени чвор (Parent)", net_rel_child: "Подређени чвор (Child)",
    net_rel_sibling: "Сусед", net_orphan: "Нема познате везе са координатором", net_unassigned: "Без познате везе", net_unassigned_hint: "Ови крајњи уређаји се не налазе ни у једној табели суседства (нпр. тренутно су ван домета, нови су или су били активни само накратко).",
    net_open_tip: "Отвори {name}", net_show_tip: "Прикажи крајње уређаје за {name}", net_no_links: "Нема познатих веза", net_refresh_done: "Мрежна мапа је ажурирана",
    net_lqi: "Сигнал", ev_network_map: "Мрежна мапа је учитана", sec_monitor: "Надзор", ignore_offline: "Игнориши офлајн статус",
    ignore_offline_hint: "Уређај се неће сматрати офлајн: нема приказа сметњи, нема догађаја и нема слања обавештења у центар за обавештења. Корисно нпр. за сијалице иза зидног прекидача.", ignored_badge: "Офлајн игнорисан", status_ignored: "Ван мреже, игнорише се", flt_ignored: "Офлајн игнорисан",
    net_map_label: "Жигби мрежна мапа", net_native: "Отвори „Zigbee2MQTT” интерфејс",
    net_zoom_label: "Зум мрежне мапе", net_zoom_out: "Умањи", net_zoom_in: "Увећај", net_zoom_fit: "Прилагоди величини", net_zoom_reset: "Врати на 100 %", net_zoom_hint: "Зум: користите клизач или дугмад; на паметном телефону раширите/спојите са два прста, а на рачунару Ctrl + точкић миша. Држите леви клик миша да бисте померали мапу у свим правцима.",
    status_lost: "Ван мреже – последња порука примљена {t} (граница: {d} дана), вероватно више није у мрежи.", lost_badge: "изгубљен", avail_silent: "не (данима нема порука)", flt_lost: "Изгубљен (дуго нема порука)",
    avail_activity: "да (недавно је примљена порука, упркос офлајн статусу)",
    type_Router: "Рутер", type_EndDevice: "Крајњи уређај",
    //
    sec_exposes: "Функције (Expose)", no_exposes: "Овај уређај не пријављује никакве функције.",
    exposes_hint: "Све функције које „Zigbee2MQTT” обезбеђује за овај уређај, са последњом познатом вредношћу. Само за приказ.",
    exposes_filter: "Филтрирај функције …", exposes_none_match: "Нема резултата.",
    ex_no_value: "још нема вредности", ex_read: "Читање", ex_write: "Писање", ex_get: "Упит",
    ex_config: "Конфигурација", ex_diagnostic: "Дијагностика", ex_on: "укључено", ex_off: "искључено",
    ex_range: "Опсег", ex_values: "Вредности", ex_endpoint: "Крајња тачка (Endpoint)",
    ex_g_light: "Светло", ex_g_switch: "Прекидач", ex_g_fan: "Вентилатор", ex_g_cover: "Ролетна", ex_g_lock: "Брава", ex_g_climate: "Клима",
    //
    instance: "Инстанца (Стик)",
    //
    group_by: "Груписање", group_none: "Без груписања", group_vendor: "Произвођач", group_class: "Класа уређаја", group_unknown: "Непознато",
    chip_disabled: "Онемогућено", sec_comment: "Опис", comment_ph: "Опис уређаја (нпр. локација, датум замене батерије)", comment_hint: "„Zigbee2MQTT” чува овај текст у пољу „Опис” (подешавање уређаја „description”, највише 500 знакова). Оставите празно да бисте га уклонили.", done_comment: "Опис је сачуван",
    flt_disabled: "Онемогућено", flt_stale: "Дуго без сигнала", chip_stale: "Дуго неактиван", stale_badge: "дуго неактиван", status_disabled: "Онемогућено у „Zigbee2MQTT”-у", group_area: "Просторија", group_no_area: "Без просторије", f_area: "Просторија", f_ha_device: "HA уређај", f_comment: "Опис", status_silent: "На мрежи према „Zigbee2MQTT”-у, али дуго нема сигнала – последњи пут виђен {t}.",
    expand_all: "Расклопи све", collapse_all: "Склопи све",
    filters: "Филтери", filter_active: "{n} активан", filter_reset: "Ресетуј све филтере", filter_remove: "Уклони филтер",
    flt_all: "Сви", flt_status: "Статус", flt_online: "На мрежи", flt_offline: "Ван мреже",
    flt_power: "Напајање", flt_battery_only: "Само уређаји на батерије", flt_mains_only: "Само уређаји на мрежном напајању", flt_battery_low: "Слаба батерија",
    flt_signal: "Сигнал", flt_sig_good: "Добар (од 100)", flt_sig_mid: "Средњи (50–99)", flt_sig_weak: "Слаб (испод 50)",
    flt_role: "Улога у мрежи", flt_firmware: "Фирмвер", flt_fw_available: "Ажурирање је доступно",
    flt_seen: "Последњи пут виђен", flt_seen_24h: "Пре више од 24 сата", flt_seen_7d: "Пре више од 7 дана",
    flt_membership: "Жигби групе", flt_no_group: "Ни у једној групи", flt_vendor: "Произвођач", flt_class: "Класа уређаја",
    flt_hint: "Више филтера се примењује истовремено (И). Ако „Z2M” доступност није активна, статус „На мрежи/Ван мреже” се изводи из времена „последњи пут виђен”, баш као и код статусне тачке. Филтери се примењују на уређаје, батерије и ажурирања.",
    cls_light: "Светиљке", cls_switch: "Утичнице и прекидачи", cls_climate: "Грејање и клима", cls_cover: "Ролетне и жалузине", cls_lock: "Браве",
    cls_fan: "Вентилатори", cls_remote: "Тастери и даљински управљачи", cls_sensor: "Сензори", cls_other: "Остало",

    ex_set_on: "Укључи", ex_set_off: "Искључи",
    exposes_hint_switch: "Све функције које „Zigbee2MQTT” обезбеђује за овај уређај, са последњом познатом вредношћу. Прекидачи се могу директно пребацивати и одмах делују на уређају.",
    sec_entities: "Ентитети (за аутоматизације)", entities_hint: "Називи ентитета из „Home Assistant”-а. Кликните на симбол да бисте копирали назив у привремену меморију, на пример за аутоматизације или скрипте.",
    no_entities: "Нису пронађени ентитети из „Home Assistant”-а (да ли је „MQTT” детекција активна?).",
    copy: "Копирај у привремену меморију", copy_all: "Копирај све", copy_entities: "Копирај називе ентитета",
    copied: "Копирано: {v}", copied_n: "Копирано ентитета: {n}",
    copy_failed: "Копирање није могуће. Прегледач дозвољава приступ привременој меморији само преко HTTPS протокола.", copy_manual: "Означите за копирање (Ctrl+C):",
    //
    nc_title: "Центар за обавештења (Notification Center)", nc_detected: "детектовано", nc_not_installed: "није инсталирано",
    nc_master: "Шаљи обавештења", nc_types: "Врсте обавештења",
    nc_hint: "Центар за обавештења сакупља поруке и прослеђује их даље. Овде одређујете шта ће овај менаџер пријављивати. Листа је сортирана према хитности, при чему су критичне ставке на врху.",
    nc_missing_hint: "Центар за обавештења није инсталиран. Прекидачи ће имати ефекта чим се инсталира; без њега се ништа не дешава.",
    nc_saved: "Сачувано",
    nc_sev_critical: "Критично", nc_sev_warning: "Упозорење", nc_sev_info: "Инфо", nc_sev_ok: "У реду",

    exp_title: "Експериментално",
    exp_badge: "Експериментално",
    exp_hint: "Ове функције нису тестиране и подразумевано су искључене. Укључите само оно што желите да тестирате; повратне информације су добродошле.",
    exp_f_expose_numeric_edit: "Измена нумеричких вредности",
    exp_f_expose_numeric_edit_desc: "Нумеричке функције са правом писања (нпр. осветљеност или помак) могу се мењати у прозору под „Функције” клизачем или уписом вредности, укључујући негативне. Исто важи за бројеве у опцијама уређаја.",
    exp_f_list_columns: "Листа уређаја у више колона",
    exp_f_list_columns_desc: "Приказује листу уређаја у више колона на широким екранима. Број колона можете подесити у едитору картице (Аутоматски или од 1 до 4); у бочној траци се примењује опција Аутоматски.",
    ex_num_set: "Постави",
    ex_num_invalid: "Неважећа вредност",
    exposes_hint_numeric: "Нумеричке вредности можете мењати директно: унесите вредност, притисните „Постави” или Enter. Вредност одмах делује на уређају.",
  },
  // Srpski (latinica)
  "sr-Latn": {
    st_mains: "Napajanje iz mreže",
    st_battery_powered: "Napajanje baterijom",
    tab_statistics: "Statistika",
    st_hint: "Analiza trenutno poznatih uređaja i poslednje pročitane mreže.",
    st_overview: "Pregled",
    st_avail_hint: "Zigbee2MQTT ne prijavljuje dostupnost ovih uređaja. Uključi `availability: true` u Zigbee2MQTT da bi se prikazali Onlajn i Oflajn.",
    st_kinds: "Vrste uređaja",
    st_weakest: "Najslabiji signal",
    st_b_full: "Puna",
    st_b_ok: "U redu",
    st_b_low: "Niska",
    st_b_crit: "Kritična",
    st_lowest: "Najniži nivoi baterije",
    st_activity: "Aktivnost",
    st_seen_hour: "Poslednji sat",
    st_seen_day: "Poslednja 24 sata",
    st_seen_older: "Starije od 24 sata",
    st_chatty: "Najviše poruka (od pokretanja)",
    st_chatty_none: "Još nema prebrojanih poruka. Brojanje počinje uključivanjem funkcije i kreće ispočetka pri svakom ponovnom pokretanju.",
    st_models: "Najčešći modeli",
    st_links: "Veze",
    st_avg_link: "Prosečan signal veza",
    st_depth: "Ruteri po nivou",
    st_depth_n: "Nivo {n}",
    fb_given: "Povratna informacija poslata",
    fb_sent_question: "Da li ste poslali prijavu?",
    fb_sent_yes: "Da, poslata",
    fb_sent_no: "Ne",
    st_busiest: "Najviše krajnjih uređaja po ruteru",
    st_no_network: "Mrežna mapa još nije pročitana. Pročitaj je u kartici „Mreža”.",
    st_fw_none: "Bez OTA podrške",
    st_vendors_n: "{n} proizvođača",
    img_title: "Slika",
    img_upload: "Otpremi",
    img_camera: "Slikaj",
    img_remove: "Ukloni sliku",
    img_hint: "Slika se pre čuvanja smanjuje (najviše 640 piksela) i zamenjuje podrazumevanu sliku u listi i prozoru.",
    img_saved: "Slika je sačuvana",
    img_removed: "Slika je uklonjena",
    img_error: "Slika nije mogla da se obradi.",
    img_camera_denied: "Nema pristupa kameri. Dozvoli je u pregledaču ili izaberi „Otpremi”.",
    img_capture: "Snimi",
    exp_f_device_images: "Sopstvene slike uređaja",
    exp_f_device_images_desc: "U prozoru uređaja, pod „Slika”, možeš otpremiti sopstvenu sliku ili je snimiti kamerom. Smanjuje se pre otpremanja i u kartici zamenjuje podrazumevanu sliku.",
    exp_f_statistics_tab: "Kartica Statistika",
    exp_f_statistics_tab_desc: "Prikazuje karticu „Statistika” sa analizama uređaja, signala, baterija, aktivnosti i mreže.",
    net_parent_reported: "Roditelj (prijavljen): {name}",
    net_parent_estimated: "Roditelj nije prijavljen, procena prema najboljoj vezi: {name}",
    net_parent_path: "Najpovoljnija putanja bi išla preko {name}",
    connecting: "Povezivanje …",
    error_generic: "Akcija nije uspela.",
    tab_devices: "Uređaji", tab_battery: "Baterija", tab_updates: "Ažuriranja",
    tab_groups: "Grupe", tab_bindings: "Povezivanja", tab_bridge: "Podešavanja",
    exp_f_network_parents: "Stablo mreže po prijavljenim roditeljskim čvorovima",
    exp_f_external_broker: "Spoljni MQTT broker",
    exp_f_notification_center: "Veza sa Notification Center",
    exp_f_category_toggles: "Prikaz i sakrivanje kategorija u podešavanjima",
    exp_g_devices: "Uređaji",
    exp_g_views: "Prikazi",
    exp_g_background: "U pozadini",
    cat_card_title: "Kategorije",
    cat_card_hint: "Važi samo u ovom pregledaču. Za sve, kategorije i izgled podesite u editoru kartice.",
    cols_user: "Kolone liste uređaja", cols_card: "Kao u editoru kartice", cols_one: "1 (više kolona isključeno)", cols_auto: "Automatski",
    chip_devices: "Uređaji", chip_offline: "Van mreže", chip_low_battery: "Slaba baterija", chip_updates: "Ažuriranja",
    search: "Pretraži po nazivu, modelu ili IEEE adresi", sort: "Sortiranje",
    sort_name_asc: "Naziv A–Ž", sort_name_desc: "Naziv Ž–A", sort_battery_asc: "Baterija (prvo najniža)",
    sort_lqi_asc: "Signal (prvo najslabiji)", sort_last_seen_desc: "Poslednji put viđen (prvo najnovije)",
    sort_last_seen_asc: "Poslednji put viđen (prvo najstarije)", sort_ota: "Status ažuriranja",
    no_data: "Još uvek nema podataka sa „Zigbee2MQTT”. Da li most radi?", no_results: "Nema rezultata.",
    show_more: "Prikaži još {n}",
    status_online: "Na mreži (prema „Zigbee2MQTT”)", status_offline: "Van mreže (prema „Zigbee2MQTT”)", status_seen: "Verovatno na mreži – poslednji put viđen {t}. Z2M dostupnost nije aktivna.", status_stale: "Dugo bez signala – poslednji put viđen {t}. Z2M dostupnost nije aktivna.", status_unknown: "Status nepoznat – još uvek nema primljenih poruka.",
    offline: "van mreže", online: "na mreži", unknown: "nepoznato", inactive: "neaktivno", interviewing: "Intervju", disabled: "onemogućeno",
    never: "nikada", yes: "da", no: "ne", close: "Zatvori", save: "Sačuvaj", add: "Dodaj", cancel: "Otkaži",
    confirm: "Da li ste sigurni?", loading: "Učitavanje …", details: "Detalji", remove: "Ukloni uređaj", rename: "Preimenuj",
    group: "Grupa",

    bridge_error: "Nema veze sa integracijom", bridge_offline: "„Zigbee2MQTT” most je van mreže",
    bridge_offline_hint: "Most ne odgovara. Prikazane vrednosti su iz keš memorije.",
    bridge_incompatible: "Verzija „Zigbee2MQTT” nije podržana",
    bridge_incompatible_hint: "Detektovana verzija {v} – potrebna je „Zigbee2MQTT” 2.x.",
    pairing_active: "Uparivanje je aktivno", pairing_start: "Pokreni uparivanje", pairing_stop: "Zaustavi uparivanje", until: "do {time}",
    restart_required: "Potrebno je ponovno pokretanje", restart_required_hint: "„Zigbee2MQTT” javlja da postoje izmenjene opcije koje zahtevaju ponovno pokretanje.",
    job_check: "Provera firmvera je u toku", job_update: "Instalacija ažuriranja firmvera je u toku",
    // Updates
    check_all: "Proveri ažuriranja za sve", checking: "Provera je pokrenuta …", update_all: "Instaliraj {n} ažuriranja uzastopno",
    update_all_hint: "Ažuriranja se instaliraju jedno za drugim, nikada paralelno. Uređaji bi trebalo da imaju napajanje i da ostanu u dometu.",
    install: "Instaliraj", check: "Proveri ima li ažuriranja", update_now: "Instaliraj ažuriranje",
    ota_available: "Ažuriranje je dostupno", ota_updating: "Ažuriranje je u toku", ota_scheduled: "Zakazano", ota_idle: "Ažurno",
    ota_unknown: "Nije provereno", ota_unsupported: "Ovaj uređaj ne podržava OTA ažuriranja.",
    update_confirm: "Tokom ažuriranja uređaj mora imati napajanje i ostati u dometu.",
    update_found: "Ažuriranje je dostupno", no_update: "Nema dostupnih ažuriranja", done_update: "Ažuriranje je završeno",

    group_name: "Naziv nove grupe", group_create: "Kreiraj grupu", group_delete: "Obriši grupu", group_empty: "Ova grupa još uvek nema članova.",
    group_add_member: "Dodaj uređaj", remove_member: "Ukloni iz grupe", no_groups: "Nema kreiranih grupa.",
    group_broadcast_hint: "Grupe šalju komande kao „broadcast” svim članovima istovremeno.", done_group: "Grupa je ažurirana",
    no_groups_device: "Nije član nijedne grupe.",

    no_bindings: "Nema aktivnih povezivanja.", no_bindings_device: "Nema podešenih povezivanja.",
    bindings_hint: "Povezivanja direktno povezuju uređaje (npr. prekidač → lampa) i funkcionišu čak i bez „Home Assistant”-a.",
    bind: "Poveži", unbind: "Raskini vezu", bind_target: "Cilj (uređaj ili grupa)", pick_target: "Izaberite cilj.",
    bind_hint: "Ako ništa nije izabrano, svi odgovarajući klasteri će biti povezani. Prethodno probudite uređaje na baterije pritiskom na dugme.",
    done_bound: "Povezano", done_unbound: "Veza je rasknuta",
    //
    sec_app: "Verzija aplikacije", f_integration_version: "Integracija", f_card_version: "Kartica", f_latest_version: "Najnovija verzija",
    app_up_to_date: "Ažurno", app_update_available: "Dostupno ažuriranje: {v}", app_check_failed: "Provera nije moguća („GitHub” je nedostupan)", app_not_checked: "još nije provereno",
    f_checked: "Poslednji put provereno", app_check_now: "Proveri sada", app_checking: "Proveravam da li ima nove verzije …", app_release: "Pogledaj izdanje",
    app_update_hint: "Ažurirajte preko HACS-a (integracija) i ponovo pokrenite „Home Assistant”. Nakon toga osvežite pregledač (Ctrl+F5).",
    z2m_update_available: "Dostupno ažuriranje: {v}", z2m_update_hint: "Ažuriranje se vrši ručno na „Zigbee2MQTT” serveru, odnosno u Docker kontejneru, a ne preko HACS-a.",
    z2m_check_now: "Proveri sada", z2m_check_failed: "Provera nije moguća", z2m_release: "Pogledaj izdanje",
    app_mismatch: "Kartica ({card}) i integracija ({integration}) imaju različite verzije. Ispraznite keš pregledača (Ctrl+F5) ili ponovo učitajte aplikaciju.",
    sec_status: "Status", sec_pairing: "Uparivanje", sec_options: "Opcije mosta", sec_maintenance: "Održavanje", sec_events: "Događaji",
    f_status: "Status", f_version: "Verzija „Zigbee2MQTT”", f_coordinator: "Koordinator", f_base_topic: "Base-Topic", f_pairing: "Uparivanje",
    pairing_hint: "Režim uparivanja ostaje aktivan najviše 254 sekunde.",
    opt_log_level: "Nivo logovanje (Log-Level)", opt_last_seen: "Format za „Poslednji put viđen”",
    options_hint: "Izmene se odmah šalju u „Zigbee2MQTT”. Neke opcije zahtevaju ponovno pokretanje.",
    done_bridge_option: "Opcija je sačuvana", restart: "Ponovo pokreni most",
    restart_hint: "Ponovo pokreće samo „Zigbee2MQTT”. Za to vreme „Zigbee” mreža će kratko biti nedostupna.", done_restart: "Zatraženo ponovno pokretanje",
    read_only_hint: "Kartica je zaštićena od upisa (samo za čitanje).", no_events: "Nema događaja od pokretanja.",
    ev_device_joined: "Pridružen", ev_device_leave: "Napustio mrežu", ev_device_interview: "Intervju", ev_device_announce: "Najavljuje se",
    ev_offline: "Van mreže", ev_online: "Ponovo na mreži", ev_battery_low: "Slaba baterija", ev_update_available: "Ažuriranje je dostupno",
    //
    sec_info: "Informacije", sec_device_options: "Opcije uređaja", sec_firmware: "Firmver", sec_remove: "Ukloni uređaj",
    new_name: "Novi naziv", rename_entities_hint: "Prilikom preimenovanja biće prilagođeno i {n} entiteta u „Home Assistant”-u:",
    done_renamed: "Preimenovano", done_options: "Opcije su sačuvane", no_options: "Ovaj uređaj nema opcija koje se mogu podesiti.",
    options_device_hint: "„Zigbee2MQTT” čuva opcije u svojoj konfiguraciji.", no_changes: "Nema izmena.",
    remove_hint: "Uklanja uređaj iz Žigbi mreže. Nakon toga se mora ponovo upariti.",
    force_remove: "Prisilno ukloni (čak i ako uređaj ne odgovara)", done_removed: "Uređaj je uklonjen",
    f_vendor: "Proizvođač", f_model: "Model", f_description: "Opis proizvoda", f_type: "Tip", f_ieee: "IEEE adresa", f_nwk: "Mrežna adresa",
    f_power: "Napajanje", f_firmware: "Verzija firmvera", f_lqi: "Kvalitet signala", f_battery: "Baterija", f_voltage: "Napon",
    f_available: "Dostupan", f_last_seen: "Poslednji put viđen",
    flt_missing: "Nedostaje u „Zigbee2MQTT”-u", chip_missing: "Nedostaje", status_missing: "Nedostaje u „Zigbee2MQTT”-u (poslednji poznati uređaj)", missing_badge: "nedostaje", missing_hint: "Ovi uređaji su bili poznati, ali trenutno nedostaju na listi uređaja u „Zigbee2MQTT”-u. Nestaće sami čim se vrate.", missing_popup_hint: "Ovaj uređaj se više ne nalazi na listi uređaja u „Zigbee2MQTT”-u. Prikazani su poslednji poznati podaci. Ako se vrati, oznaka će sama nestati; opcijom „Zaboravi” uklanjate ga sa ove liste.", forget: "Zaboravi", forget_all: "Zaboravi sve koji nedostaju", f_missing_since: "Nedostaje od", network: "Mreža", network_open: "Otvori „Zigbee2MQTT” mrežnu mapu", open_entity: "Otvori entitet u „Home Assistant”-u", open_device: "Otvori uređaj u „Home Assistant”-u", ev_device_missing: "Nedostaje u „Zigbee2MQTT”-u", ev_device_back: "Ponovo na listi uređaja",
    network_tab_hint: "Otvara „Zigbee2MQTT” mrežnu mapu (topologiju) u „Home Assistant”-u ili u novoj kartici.", network_no_url: "Adresa mrežne mape još uvek nije poznata. Unesite je pod Podešavanja → Uređaji i usluge → Zigbee2MQTT Manager → Konfiguriši kao „Adresa mrežne mape” (npr. http://192.168.1.10:8080/#/network ili /a0d7b954_zigbee2mqtt), ili je postavite u kartici kao `network_url`.",
    net_intro: "Prikaz strukture Žigbi mreže na osnovu tabela susedstva rutera. Svaki ruter je povezan sa roditeljem koji sam prijavljuje. Ako ne prijavljuje nijednog, kao aproksimacija služi njegova najbolja veza sa koordinatorom (jak signal, malo skokova).", net_refresh: "Ponovo učitaj mrežu", net_refresh_hint: "„Zigbee2MQTT” zbog ovoga šalje upit svakom uređaju pojedinačno. To može potrajati nekoliko minuta u zavisnosti od veličine mreže i opterećuje Žigbi mrežu. Osvežavajte je samo kada vam je zaista potrebno.", net_loading: "Mreža se učitava (pokrenuto u {t}) …",
    net_updated: "Stanje: {t}", net_none: "Mreža još uvek nije učitana. Pokrenite upit klikom na „Ponovo učitaj mrežu”.", net_error_failed: "„Zigbee2MQTT” nije dostavio podatke za mrežnu mapu.", net_error_timeout: "„Zigbee2MQTT” nije odgovorio na vreme (prekinuto nakon 10 minuta).",
    net_summary: "{routers} rutera · {clients} krajnjih uređaja · {links} veza", net_coordinator: "Koordinator", net_router: "Ruter", net_cloud: "{n} krajnjih uređaja",
    net_links_routers: "Veze sa ruterima", net_end_devices: "Krajnji uređaji", net_rel_parent: "Nadređeni čvor (Parent)", net_rel_child: "Podređeni čvor (Child)",
    net_rel_sibling: "Sused", net_orphan: "Nema poznate veze sa koordinatorom", net_unassigned: "Bez poznate veze", net_unassigned_hint: "Ovi krajnji uređaji se ne nalaze ni u jednoj tabeli susedstva (npr. trenutno su van dometa, novi su ili su bili aktivni samo nakratko).",
    net_open_tip: "Otvori {name}", net_show_tip: "Prikaži krajnje uređaje za {name}", net_no_links: "Nema poznatih veza", net_refresh_done: "Mrežna mapa je ažurirana",
    net_lqi: "Signal", ev_network_map: "Mrežna mapa je učitana", sec_monitor: "Nadzor", ignore_offline: "Ignoriši oflajn status",
    ignore_offline_hint: "Uređaj se neće smatrati oflajn: nema prikaza smetnji, nema događaja i nema slanja obaveštenja u centar za obaveštenja. Korisno npr. za sijalice iza zidnog prekidača.", ignored_badge: "Oflajn ignorisan", status_ignored: "Van mreže, ignoriše se", flt_ignored: "Oflajn ignorisan",
    net_map_label: "Žigbi mrežna mapa", net_native: "Otvori „Zigbee2MQTT” interfejs",
    net_zoom_label: "Zum mrežne mape", net_zoom_out: "Umanji", net_zoom_in: "Uvećaj", net_zoom_fit: "Prilagodi veličini", net_zoom_reset: "Vrati na 100 %", net_zoom_hint: "Zum: koristite klizač ili dugmad; na pametnom telefonu raširite/spojite sa dva prsta, a na računaru Ctrl + točkić miša. Držite levi klik miša da biste pomerali mapu u svim pravcima.",
    status_lost: "Van mreže – poslednja poruka primljena {t} (granica: {d} dana), verovatno više nije u mreži.", lost_badge: "izgubljen", avail_silent: "ne (danima nema poruka)", flt_lost: "Izgubljen (dugo nema poruka)",
    avail_activity: "da (nedavno je primljena poruka, uprkos oflajn statusu)",
    type_Router: "Ruter", type_EndDevice: "Krajnji uređaj",
    //
    sec_exposes: "Funkcije (Expose)", no_exposes: "Ovaj uređaj ne prijavljuje nikakve funkcije.",
    exposes_hint: "Sve funkcije koje „Zigbee2MQTT” obezbeđuje za ovaj uređaj, sa poslednjom poznatom vrednošću. Samo za prikaz.",
    exposes_filter: "Filtriraj funkcije …", exposes_none_match: "Nema rezultata.",
    ex_no_value: "još nema vrednosti", ex_read: "Čitanje", ex_write: "Pisanje", ex_get: "Upit",
    ex_config: "Konfiguracija", ex_diagnostic: "Dijagnostika", ex_on: "uključeno", ex_off: "isključeno",
    ex_range: "Opseg", ex_values: "Vrednosti", ex_endpoint: "Krajnja tačka (Endpoint)",
    ex_g_light: "Svetlo", ex_g_switch: "Prekidač", ex_g_fan: "Ventilator", ex_g_cover: "Roletna", ex_g_lock: "Brava", ex_g_climate: "Klima",

    instance: "Instanca (Stik)",
    //
    group_by: "Grupisnje", group_none: "Bez grupisanja", group_vendor: "Proizvođač", group_class: "Klasa uređaja", group_unknown: "Nepoznato",
    chip_disabled: "Onemogućeno", sec_comment: "Opis", comment_ph: "Opis uređaja (npr. lokacija, datum zamene baterije)", comment_hint: "„Zigbee2MQTT” čuva ovaj tekst u polju „Opis” (podešavanje uređaja „description”, najviše 500 znakova). Ostavite prazno da biste ga uklonili.", done_comment: "Opis je sačuvan",
    flt_disabled: "Onemogućeno", flt_stale: "Dugo bez signala", chip_stale: "Dugo neaktivan", stale_badge: "dugo neaktivan", status_disabled: "Onemogućeno u „Zigbee2MQTT”-u", group_area: "Prostorija", group_no_area: "Bez prostorije", f_area: "Prostorija", f_ha_device: "HA uređaj", f_comment: "Opis", status_silent: "Na mreži prema „Zigbee2MQTT”-u, ali dugo nema signala – poslednji put viđen {t}.",
    expand_all: "Rasklopi sve", collapse_all: "Sklopi sve",
    filters: "Filteri", filter_active: "{n} aktivan", filter_reset: "Resetuj sve filtere", filter_remove: "Ukloni filter",
    flt_all: "Svi", flt_status: "Status", flt_online: "Na mreži", flt_offline: "Van mreže",
    flt_power: "Napajanje", flt_battery_only: "Samo uređaji na baterije", flt_mains_only: "Samo uređaji na mrežnom napajanju", flt_battery_low: "Slaba baterija",
    flt_signal: "Signal", flt_sig_good: "Dobar (od 100)", flt_sig_mid: "Srednji (50–99)", flt_sig_weak: "Slab (ispod 50)",
    flt_role: "Uloga u mreži", flt_firmware: "Firmver", flt_fw_available: "Ažuriranje je dostupno",
    flt_seen: "Poslednji put viđen", flt_seen_24h: "Pre više od 24 sata", flt_seen_7d: "Pre više od 7 dana",
    flt_membership: "Zigbee grupe", flt_no_group: "Ni u jednoj grupi", flt_vendor: "Proizvođač", flt_class: "Klasa uređaja",
    flt_hint: "Više filtera se primenjuje istovremeno (I). Ako „Z2M” dostupnost nije aktivna, status „Na mreži/Van mreže” se izvodi iz vremena „poslednji put viđen”, baš kao i kod statusne tačke. Filteri se primenjuju na uređaje, baterije i ažuriranja.",
    cls_light: "Svetiljke", cls_switch: "Utičnice i prekidači", cls_climate: "Grejanje i klima", cls_cover: "Roletne i žaluzine", cls_lock: "Brave",
    cls_fan: "Ventilatori", cls_remote: "Tasteri i daljinski upravljači", cls_sensor: "Senzori", cls_other: "Ostalo",
    //
    ex_set_on: "Uključi", ex_set_off: "Isključi",
    exposes_hint_switch: "Sve funkcije koje „Zigbee2MQTT” obezbeđuje za ovaj uređaj, sa poslednjom poznatom vrednošću. Prekidači se mogu direktno prebacivati i odmah deluju na uređaju.",
    sec_entities: "Entiteti (za automatizacije)", entities_hint: "Nazivi entiteta iz „Home Assistant”-a. Kliknite na simbol da biste kopirali naziv u privremenu memoriju, na primer za automatizacije ili skripte.",
    no_entities: "Nisu pronađeni entiteti iz „Home Assistant”-a (da li je „MQTT” detekcija aktivna?).",
    copy: "Kopiraj u privremenu memoriju", copy_all: "Kopiraj sve", copy_entities: "Kopiraj nazive entiteta",
    copied: "Kopirano: {v}", copied_n: "Kopirano entiteta: {n}",
    copy_failed: "Kopiranje nije moguće. Pregledač dozvoljava pristup privremenoj memoriji samo preko HTTPS protokola.", copy_manual: "Označite za kopiranje (Ctrl+C):",
    //
    nc_title: "Centar za obaveštenja (Notification Center)", nc_detected: "detektovano", nc_not_installed: "nije instalirano",
    nc_master: "Šalji obaveštenja", nc_types: "Vrste obaveštenja",
    nc_hint: "Centar za obaveštenja sakuplja poruke i prosleđuje ih dalje. Ovde određujete šta će ovaj menadžer prijavljivati. Lista je sortirana prema hitnosti, pri čemu su kritične stavke na vrhu.",
    nc_missing_hint: "Centar za obaveštenja nije instaliran. Prekidači će imati efekta čim se instalira; bez njega se ništa ne dešava.",
    nc_saved: "Sačuvano",
    nc_sev_critical: "Kritično", nc_sev_warning: "Upozorenje", nc_sev_info: "Info", nc_sev_ok: "U redu",
    //
    exp_title: "Eksperimentalno",
    exp_badge: "Eksperimentalno",
    exp_hint: "Ove funkcije nisu testirane i podrazumevano su isključene. Uključite samo ono što želite da testirate; povratne informacije su dobrodošle.",
    exp_f_expose_numeric_edit: "Izmena numeričkih vrednosti",
    exp_f_expose_numeric_edit_desc: "Numeričke funkcije sa pravom pisanja (npr. osvetljenost ili pomak) mogu se menjati u prozoru pod „Funkcije” klizačem ili upisom vrednosti, uključujući negativne. Isto važi za brojeve u opcijama uređaja.",
    exp_f_list_columns: "Lista uređaja u više kolona",
    exp_f_list_columns_desc: "Prikazuje listu uređaja u više kolona na širokim ekranima. Broj kolona možete podesiti u editoru kartice (Automatski ili od 1 do 4); u bočnoj traci se primenjuje opcija Automatski.",
    ex_num_set: "Postavi",
    ex_num_invalid: "Nevažeća vrednost",
    exposes_hint_numeric: "Numeričke vrednosti možete menjati direktno: unesite vrednost, pritisnite „Postavi” ili Enter. Vrednost odmah deluje na uređaju.",
  },
};

// --- Styles -----------------------------------------------------------------

const BASE_CARD_STYLES = `
  ha-card { overflow: hidden; }
  /* container-type: die Tab-Leiste reagiert auf die Breite DIESER Karte statt
     auf das Browserfenster (siehe TABS_CONTAINER_QUERY_STYLES). */
  .zmm-head { display: flex; align-items: center; gap: 12px; padding: 24px 16px 8px; color: var(--ha-card-header-color, var(--primary-text-color)); font-family: var(--ha-card-header-font-family, inherit); font-size: var(--ha-card-header-font-size, 24px); font-weight: var(--ha-card-header-font-weight, 400); line-height: 32px; letter-spacing: -0.012em; }
  .zmm-head .title-icon { width: 32px; height: 32px; object-fit: contain; border-radius: 6px; flex-shrink: 0; }
  .zmm-head-text { min-width: 0; overflow-wrap: anywhere; }
  .card-content { padding: 8px 16px 16px; container-type: inline-size; container-name: zmm; }
  .empty { padding: 24px 0; text-align: center; color: var(--secondary-text-color, #727272); }
  .hint { font-size: 0.82em; color: var(--secondary-text-color, #727272); margin: 4px 0; }
  .hint.warn { color: var(--zmm-color-warning); }
  .hint.err { color: var(--zmm-color-error); }
  .muted { color: var(--secondary-text-color, #727272); }
  button { font: inherit; color: inherit; cursor: pointer; }
  button:focus-visible, input:focus-visible, select:focus-visible, summary:focus-visible,
  .row.clickable:focus-visible { outline: 2px solid var(--zmm-color-tab-active); outline-offset: 1px; }

  /* Schaltflächen */
  .btn {
    display: inline-flex; align-items: center; gap: 6px;
    border: 1px solid var(--divider-color, #e0e0e0); border-radius: 6px;
    padding: 6px 10px; background: none; color: var(--primary-text-color, #212121);
    font: inherit; font-size: 0.85em; cursor: pointer; --mdc-icon-size: 18px;
  }
  .btn:hover:not([disabled]) { background: var(--secondary-background-color, rgba(0,0,0,0.04)); }
  .btn[disabled] { opacity: 0.45; cursor: default; }
  .btn.primary { background: var(--zmm-color-tab-active); border-color: var(--zmm-color-tab-active); color: var(--text-primary-color, #fff); }
  .btn.primary:hover:not([disabled]) { filter: brightness(1.08); background: var(--zmm-color-tab-active); }
  .btn.danger { color: var(--zmm-color-error); border-color: var(--zmm-color-error); }
  .btn.small { padding: 3px 8px; font-size: 0.78em; --mdc-icon-size: 16px; }
  .btn.icon { padding: 4px; border: none; --mdc-icon-size: 20px; color: var(--secondary-text-color, #727272); }
  .toolbar { display: flex; flex-wrap: wrap; gap: 8px; align-items: center; margin: 4px 0 8px; }
  .toolbar .spacer { flex: 1 1 auto; }

  /* Live-Banner (Pairing, Firmware-Auftrag, Bridge offline) */
  .live-banner {
    display: flex; align-items: center; gap: 12px; padding: 10px 12px; margin-bottom: 12px;
    border-radius: 8px; background: var(--zmm-color-live-banner); color: var(--text-primary-color, #fff);
  }
  .live-banner.error { background: var(--zmm-color-error); }
  .live-banner.warn { background: var(--zmm-color-warning); }
  .live-banner ha-icon { --mdc-icon-size: 28px; flex-shrink: 0; }
  .live-banner-text { display: flex; flex-direction: column; min-width: 0; flex: 1 1 auto; }
  .live-state { font-weight: 600; }
  .live-detail { font-size: 0.9em; opacity: 0.9; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
  .live-banner .btn { color: inherit; border-color: rgba(255,255,255,0.6); }
  .live-banner .btn:hover:not([disabled]) { background: rgba(255,255,255,0.18); }

  /* Kategorie-Leiste */
  .tabs { display: flex; gap: 4px; margin-bottom: 8px; border-bottom: 1px solid var(--divider-color, #e0e0e0); overflow-x: auto; }
  .tab {
    display: flex; align-items: center; gap: 6px; flex: 1 1 auto; min-width: 0; justify-content: center;
    background: none; border: none; border-bottom: 2px solid transparent; padding: 8px 6px;
    cursor: pointer; color: var(--secondary-text-color, #727272); font: inherit; white-space: nowrap;
  }
  .tab ha-icon { --mdc-icon-size: 20px; flex-shrink: 0; }
  .tab.active { color: var(--zmm-color-tab-active); border-bottom-color: var(--zmm-color-tab-active); font-weight: 600; }
  .tab span { font-size: 0.8em; overflow: hidden; text-overflow: ellipsis; }
  .tab .count {
    font-size: 0.7em; min-width: 16px; padding: 0 5px; border-radius: 8px; text-align: center;
    background: var(--zmm-color-error); color: var(--text-primary-color, #fff); font-weight: 600;
  }
  .tab .count.info { background: var(--zmm-color-info); }
  .tab .count.warn { background: var(--zmm-color-warning); }

  /* Statistik-Chips + Filter-/Sortierleiste */
  .chips { display: flex; flex-wrap: wrap; gap: 6px; padding: 2px 0 8px; }
  .chip {
    display: inline-flex; align-items: baseline; gap: 6px; border: 1px solid var(--divider-color, #e0e0e0);
    background: none; border-radius: 12px; padding: 3px 10px; font-size: 0.8em; color: var(--secondary-text-color, #727272);
  }
  .chip b { font-size: 1.15em; font-weight: 600; color: var(--c, var(--primary-text-color, #212121)); }
  .chip.on { background: var(--secondary-background-color, rgba(0,0,0,0.04)); border-color: var(--c, var(--zmm-color-tab-active)); }
  .filter-bar {
    display: flex; flex-wrap: wrap; column-gap: 16px; row-gap: 6px; align-items: center;
    padding: 4px 0 10px; margin-bottom: 4px; border-bottom: 1px solid var(--divider-color, #e0e0e0);
  }
  .filter-bar-field { display: flex; align-items: center; gap: 6px; font-size: 0.8em; color: var(--secondary-text-color, #727272); }
  .filter-bar-field select, .filter-bar-field input[type="search"], .field input, .field select, .field textarea.comment-edit {
    font: inherit; font-size: 1em; color: var(--primary-text-color, #212121);
    background: var(--card-background-color, #fff); border: 1px solid var(--divider-color, #e0e0e0);
    border-radius: 6px; padding: 5px 8px; box-sizing: border-box;
  }
  .filter-bar-field select { max-width: 170px; }
  .filter-bar-field.grow { flex: 1 1 160px; }
  .filter-bar-field.grow input { flex: 1 1 auto; min-width: 0; }

  /* Filter-Bereich, aktive Filter und Gruppen (seit 1.1.0) */
  .flt-grid { display: grid; grid-template-columns: repeat(auto-fill, minmax(150px, 1fr)); gap: 8px 12px; padding-top: 4px; }
  .flt-field { display: flex; flex-direction: column; gap: 2px; font-size: 0.8em; color: var(--secondary-text-color, #727272); }
  .flt-field select {
    font: inherit; font-size: 1em; color: var(--primary-text-color, #212121); width: 100%;
    background: var(--card-background-color, #fff); border: 1px solid var(--divider-color, #e0e0e0);
    border-radius: 6px; padding: 5px 8px; box-sizing: border-box;
  }
  .group-list { display: flex; flex-direction: column; gap: 8px; }
  .group-list .settings-accordion-body { padding-top: 0; }
  .filters-wrap { margin-bottom: 8px; }
  .fchips { padding: 0 0 8px; }
  .fchips .chip { cursor: pointer; align-items: center; gap: 4px; --mdc-icon-size: 14px; }

  /* Zeilenliste */
  .rows { display: flex; flex-direction: column; }
  /* Mehrspaltige Geräteliste (experimentell, seit 1.4.0): schmale Karten und Handys bleiben einspaltig */
  .rows.cols { display: grid; grid-template-columns: minmax(0, 1fr); column-gap: 24px; }
  .rows.cols > .row { min-width: 0; }
  @container zmm (min-width: 640px) {
    .rows.cols-auto { grid-template-columns: repeat(auto-fill, minmax(340px, 1fr)); }
    .rows.cols-2, .rows.cols-3, .rows.cols-4 { grid-template-columns: repeat(2, minmax(0, 1fr)); }
  }
  @container zmm (min-width: 960px) {
    .rows.cols-3 { grid-template-columns: repeat(3, minmax(0, 1fr)); }
    .rows.cols-4 { grid-template-columns: repeat(4, minmax(0, 1fr)); }
  }
  /* Zahlenfeld einer schreibbaren Funktion (experimentell, seit 1.4.0) */
  .ex-num { display: inline-flex; align-items: center; gap: 6px; }
  .ex-num input {
    width: 6.5em; min-width: 0; padding: 4px 6px; border: 1px solid var(--divider-color, #e0e0e0); border-radius: 6px; box-sizing: border-box;
    font: inherit; text-align: right; color: var(--primary-text-color, #212121); background: var(--card-background-color, #fff);
  }
  .ex-num input:invalid { border-color: var(--zmm-color-error); }
  .ex-num .ex-unit { color: var(--secondary-text-color, #727272); font-size: 0.85em; }
  /* Zahlenfeld mit Regler (seit 1.5.0): der Regler steht in einer eigenen Zeile über Feld, Einheit und "Setzen" */
  .num-ctl { display: flex; flex-wrap: wrap; align-items: center; justify-content: flex-end; gap: 6px 8px; min-width: 0; }
  .num-ctl input[type=range], .field .num-ctl input[type=range] {
    flex: 1 1 100%; width: 100%; min-width: 120px; padding: 0; border: 0; background: none; margin: 0;
    accent-color: var(--zmm-color-tab-active);
  }
  .field .num-ctl input[type=number] { flex: 0 0 auto; width: 7em; text-align: right; }
  .ex-num { max-width: 100%; }
  .ex-num .num-ctl { width: 100%; }
  /* Eigenes Gerätebild (seit 1.5.0) */
  .img-edit { display: flex; align-items: center; gap: 12px; flex-wrap: wrap; }
  .img-preview { width: 72px; height: 72px; object-fit: contain; border-radius: 8px; border: 1px solid var(--divider-color, #e0e0e0); flex-shrink: 0; box-sizing: border-box; }
  .img-preview.ph { display: flex; align-items: center; justify-content: center; color: var(--secondary-text-color, #727272); }
  .img-actions { display: flex; flex-wrap: wrap; gap: 6px; }
  .img-actions .btn ha-icon { --mdc-icon-size: 16px; margin-right: 4px; }
  .cam-overlay { position: fixed; inset: 0; z-index: 10000; display: flex; flex-direction: column; align-items: center; justify-content: center; gap: 12px; background: rgba(0, 0, 0, 0.88); padding: 12px; box-sizing: border-box; }
  .cam-video { max-width: 100%; max-height: 75vh; border-radius: 8px; background: #000; }
  .cam-bar { display: flex; gap: 10px; }
  /* Statistik (seit 1.5.0) */
  .st-tiles { display: grid; grid-template-columns: repeat(auto-fill, minmax(96px, 1fr)); gap: 8px; margin-bottom: 8px; }
  .st-tile { display: flex; flex-direction: column; gap: 2px; padding: 8px 10px; border: 1px solid var(--divider-color, #e0e0e0); border-radius: 8px; min-width: 0; }
  .st-tile b { font-size: 1.35em; font-weight: 600; }
  .st-tile span { font-size: 0.78em; color: var(--secondary-text-color, #727272); overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
  .st-row { display: grid; grid-template-columns: minmax(70px, 40%) 1fr 3em; align-items: center; gap: 8px; padding: 3px 0; font-size: 0.9em; }
  .st-label { overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
  .st-bar { height: 8px; border-radius: 4px; background: var(--secondary-background-color, rgba(0, 0, 0, 0.08)); overflow: hidden; }
  .st-bar > span { display: block; height: 100%; border-radius: 4px; background: var(--c, var(--zmm-color-tab-active)); }
  .st-n { text-align: right; font-weight: 500; }
  .row { display: flex; align-items: center; gap: 12px; padding: 8px 0; border-bottom: 1px solid var(--divider-color, #e0e0e0); }
  .row:last-child { border-bottom: none; }
  .row.clickable { cursor: pointer; }
  .row.clickable:hover { background: var(--secondary-background-color, rgba(0,0,0,0.04)); }
  .row-icon { flex-shrink: 0; color: var(--zmm-color-row-icon); --mdc-icon-size: 22px; position: relative; display: inline-flex; }
  .row-icon .dot {
    position: absolute; right: -3px; bottom: -3px; width: 10px; height: 10px; border-radius: 50%;
    border: 2px solid var(--card-background-color, #fff); background: var(--disabled-text-color, #9e9e9e);
    box-sizing: content-box;
  }
  .row-icon .dot.on { background: var(--zmm-color-success); }
  .row-icon .dot.off { background: var(--zmm-color-error); }
  /* Ohne Z2M-Verfügbarkeit: aus "zuletzt gesehen" abgeleitet (Tooltip erklärt es) */
  .row-icon .dot.seen { background: var(--zmm-color-success); opacity: 0.6; }
  .row-icon .dot.stale { background: var(--zmm-color-warning); }
  .row-icon .dot.missing { background: var(--zmm-color-warning); }
  .row-icon .dot.ignored { background: transparent; border: 2px solid var(--secondary-text-color, #727272); box-sizing: border-box; }
  /* Aus Zigbee2MQTT verschwundene Geräte: ausgegraut, aber weiter anklickbar */
  .row.missing .row-icon, .row.missing .row-main, .row.missing .row-extra { opacity: 0.55; }
  .row.missing .row-icon .dev-img { filter: grayscale(1); }
  .row.missing .row-name { font-style: italic; }
  .ent-link { display: inline-flex; align-items: center; gap: 4px; color: var(--primary-color, #03a9f4); text-decoration: none; cursor: pointer; }
  .ent-link:hover code { text-decoration: underline; }
  .ent-link ha-icon { --mdc-icon-size: 14px; flex-shrink: 0; }
  .row-icon.has-image { width: 40px; height: 40px; align-items: center; justify-content: center; }
  ha-icon[hidden] { display: none; }
  .row-icon .dev-img { width: 40px; height: 40px; object-fit: contain; border-radius: 6px; }
  .popup-head .dev-img { width: 32px; height: 32px; object-fit: contain; border-radius: 6px; flex-shrink: 0; }
  .row-main { flex: 1 1 auto; min-width: 0; }
  .row-primary { display: flex; align-items: center; gap: 6px; }
  .row-name { font-weight: 500; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
  .row-secondary { display: flex; gap: 8px; font-size: 0.85em; color: var(--secondary-text-color, #727272); overflow: hidden; white-space: nowrap; }
  .row-secondary span { overflow: hidden; text-overflow: ellipsis; }
  .row-secondary.row-comment { white-space: normal; }
  .row-secondary.row-comment span { overflow: visible; text-overflow: clip; overflow-wrap: anywhere; font-style: italic; }
  .popup-desc { display: flex; gap: 8px; align-items: flex-start; padding: 8px 10px; border-left: 3px solid var(--zmm-color-tab-active); border-radius: 6px; background: var(--secondary-background-color, rgba(127, 127, 127, 0.1)); }
  .popup-desc ha-icon { --mdc-icon-size: 20px; flex-shrink: 0; color: var(--zmm-color-tab-active); }
  .popup-desc-label { font-size: 0.8em; color: var(--secondary-text-color, #727272); }
  .popup-desc-text { white-space: pre-wrap; overflow-wrap: anywhere; }
  .row-extra { flex-shrink: 0; display: flex; flex-direction: column; align-items: flex-end; gap: 2px; font-size: 0.8em; color: var(--secondary-text-color, #727272); text-align: right; }
  .badge {
    font-size: 0.7em; padding: 0 6px; border-radius: 8px; white-space: nowrap;
    border: 1px solid var(--c, var(--divider-color, #e0e0e0)); color: var(--c, var(--secondary-text-color, #727272));
  }
  .pill {
    display: inline-block; padding: 1px 9px; border-radius: 10px; font-size: 0.85em; white-space: nowrap;
    border: 1px solid var(--c, var(--divider-color, #e0e0e0)); color: var(--c, var(--secondary-text-color, #727272));
  }
  .bar { display: inline-block; width: 56px; height: 8px; border-radius: 4px; background: var(--divider-color, #e0e0e0); vertical-align: middle; margin-right: 6px; overflow: hidden; }
  .bar > span { display: block; height: 100%; border-radius: 4px; }
  .more { display: flex; justify-content: center; padding: 8px 0 0; }

  /* Einstellungen-/Bridge-Ansicht und Akkordeons (wie bei fritzbox-anrufe) */
  .settings-view { display: flex; flex-direction: column; gap: 10px; }
  .settings-accordion { border: 1px solid var(--divider-color, #e0e0e0); border-radius: 8px; overflow: hidden; }
  .settings-accordion-summary {
    display: flex; align-items: center; gap: 8px; padding: 10px 12px; cursor: pointer;
    font-weight: 600; list-style: none; user-select: none; --mdc-icon-size: 20px;
  }
  .settings-accordion-summary > ha-icon:first-child { color: var(--secondary-text-color, #727272); }
  .settings-accordion-summary::-webkit-details-marker { display: none; }
  .settings-accordion-summary::marker { display: none; }
  .settings-accordion-summary .grow { flex: 1 1 auto; min-width: 0; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
  .settings-accordion-summary .meta { font-weight: 400; font-size: 0.85em; color: var(--secondary-text-color, #727272); }
  .settings-accordion-summary::after {
    content: ""; margin-left: auto; width: 8px; height: 8px; flex-shrink: 0;
    border-right: 2px solid var(--secondary-text-color, #727272); border-bottom: 2px solid var(--secondary-text-color, #727272);
    transform: rotate(45deg); transition: transform 0.15s ease;
  }
  .settings-accordion-summary:has(.meta)::after { margin-left: 4px; }
  .settings-accordion[open] > .settings-accordion-summary::after { transform: rotate(-135deg); }
  .settings-accordion-body { padding: 0 12px 10px; }
  .settings-accordion.update { border-color: var(--zmm-color-warning); }
  .settings-accordion.update > .settings-accordion-summary { color: var(--zmm-color-warning); }
  a.btn { text-decoration: none; display: inline-flex; align-items: center; }
  .settings-accordion.danger { border-color: var(--zmm-color-error); }
  .settings-accordion.danger > .settings-accordion-summary { color: var(--zmm-color-error); }

  .settings-line {
    display: flex; justify-content: space-between; align-items: center; gap: 12px; padding: 7px 0;
    border-bottom: 1px solid var(--divider-color, #e0e0e0);
  }
  .settings-line:last-child { border-bottom: none; }
  .settings-label { color: var(--secondary-text-color, #727272); }
  /* Netzwerk: Zeichnung (SVG) und Verbindungslisten */
  .nm-wrap { overflow-x: auto; padding: 0 2px; margin: 4px 0; touch-action: pan-x pan-y; }
  @media (hover: hover) and (pointer: fine) {
    .nm-wrap { overflow: auto; max-height: min(78vh, 760px); cursor: grab; user-select: none; -webkit-user-select: none; }
    .nm-wrap.nm-dragging, .nm-wrap.nm-dragging * { cursor: grabbing !important; }
  }
  .nm-zoom { display: flex; flex-wrap: wrap; align-items: center; gap: 6px; margin: 4px 0 2px; }
  .nm-zoom input[type=range] { flex: 1 1 120px; min-width: 90px; max-width: 320px; accent-color: var(--zmm-color-tab-active); }
  .nm-zoomval { min-width: 3.2em; text-align: center; font-variant-numeric: tabular-nums; }
  .nm-zoomhint { margin: 0 0 4px; font-size: 0.85em; }
  .nm-svg { height: auto; display: block; margin: 0; max-width: none; }
  .nm-node rect { fill: var(--card-background-color, #fff); stroke: var(--zmm-color-tab-active); stroke-width: 1.5; }
  .nm-node.coord rect { stroke-width: 2.5; }
  .nm-node.cl rect { stroke: var(--divider-color, #999); stroke-dasharray: 4 3; }
  .nm-node.off rect { stroke: var(--zmm-color-error); }
  .nm-node.link { cursor: pointer; }
  .nm-node.link:hover rect, .nm-node.link:focus-visible rect { stroke-width: 3; }
  .nm-node.link:focus-visible { outline: none; }
  .nm-node ha-icon { --mdc-icon-size: 24px; width: 24px; height: 24px; color: var(--zmm-color-tab-active); }
  .nm-node.cl ha-icon { --mdc-icon-size: 18px; width: 18px; height: 18px; color: var(--secondary-text-color, #727272); }
  .nm-node.off ha-icon { color: var(--zmm-color-error); }
  .nm-t { font-size: 13px; font-weight: 600; fill: var(--primary-text-color, #222); }
  .nm-s { font-size: 11px; fill: var(--secondary-text-color, #727272); }
  .nm-lbl { font-size: 10px; fill: var(--secondary-text-color, #727272); }
  .nm-edge { fill: none; stroke: var(--zmm-color-tab-active); stroke-width: 2; }
  .nm-edge.nm-dash { stroke: var(--divider-color, #999); stroke-dasharray: 4 3; stroke-width: 1.5; }
  .nm-edge.nm-orphan { stroke: var(--zmm-color-warning); stroke-dasharray: 6 4; }
  .nm-sub { font-weight: 600; font-size: 0.9em; margin: 8px 0 2px; }
  .nm-row { display: flex; align-items: center; gap: 8px; padding: 6px 2px; border-bottom: 1px solid var(--divider-color, #e0e0e0); cursor: pointer; }
  .nm-row.plain { cursor: default; }
  .nm-row:last-child { border-bottom: none; }
  .nm-row .nm-name { flex: 1; min-width: 0; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
  .nm-row .nm-dot { position: relative; width: 14px; height: 14px; flex: none; }
  .nm-row .nm-dot .dot { position: static; }
  .nm-row ha-icon { --mdc-icon-size: 18px; color: var(--secondary-text-color, #727272); }
  .nm-rel { white-space: nowrap; }
  /* Expose-Funktionen im Geräte-Popup */
  .ex-list { display: flex; flex-direction: column; }
  .ex-group { font-size: 0.8em; font-weight: 600; color: var(--secondary-text-color, #727272); padding: 10px 0 2px; }
  .ex-group:first-child { padding-top: 2px; }
  .ex-row { padding: 6px 0; border-bottom: 1px solid var(--divider-color, #e0e0e0); }
  .ex-row[hidden], .ex-group[hidden] { display: none; }
  .ex-top { display: flex; justify-content: space-between; align-items: baseline; gap: 12px; }
  .ex-top.ex-top-num { flex-direction: column; align-items: stretch; gap: 4px; }
  .ex-label { font-weight: 500; }
  .ex-prop { font-size: 0.78em; margin-left: 6px; color: var(--secondary-text-color, #727272); word-break: break-all; }
  .ex-value { font-weight: 500; text-align: right; word-break: break-word; }
  .ex-meta { display: flex; flex-wrap: wrap; align-items: center; gap: 3px 6px; margin-top: 3px; font-size: 0.75em; color: var(--secondary-text-color, #727272); }
  .ex-meta .pill { font-size: 0.95em; padding: 0 7px; }
  .ex-desc { font-size: 0.75em; color: var(--secondary-text-color, #727272); margin-top: 2px; }
  /* Schalter in den Funktionen (seit 1.1.0) */
  .ex-sw { display: inline-flex; align-items: center; gap: 8px; }
  .ex-set { display: inline-flex; gap: 6px; }
  .sw {
    position: relative; width: 38px; height: 20px; border-radius: 10px; border: none; padding: 0; cursor: pointer;
    background: var(--disabled-text-color, #9e9e9e); transition: background 0.15s ease; flex-shrink: 0;
  }
  .sw .knob {
    position: absolute; top: 2px; left: 2px; width: 16px; height: 16px; border-radius: 50%;
    background: var(--card-background-color, #fff); transition: transform 0.15s ease; box-shadow: 0 1px 2px rgba(0, 0, 0, 0.3);
  }
  .sw.on { background: var(--zmm-color-success); }
  .sw.on .knob { transform: translateX(18px); }
  .sw[disabled] { opacity: 0.5; cursor: default; }
  .sw:focus-visible { outline: 2px solid var(--zmm-color-tab-active); outline-offset: 2px; }
  .nc-types { margin-top: 10px; }
  .nc-types.dim { opacity: 0.55; }
  .nc-label { display: inline-flex; align-items: center; gap: 8px; flex-wrap: wrap; }
  .nc-label ha-icon { --mdc-icon-size: 18px; }
  .sw-label { min-width: 2.2em; text-align: left; font-weight: 500; }
  /* Entitäten kopieren */
  .ent-list { max-height: 260px; overflow-y: auto; }
  .ent { display: flex; flex-direction: column; min-width: 0; }
  .ent code { font-size: 0.9em; word-break: break-all; }
  .ent .muted { font-size: 0.78em; }
  .manual-copy {
    width: 100%; box-sizing: border-box; font: inherit; font-size: 0.85em; color: var(--primary-text-color, #212121);
    background: var(--card-background-color, #fff); border: 1px solid var(--divider-color, #e0e0e0); border-radius: 6px; padding: 6px 8px;
  }
  /* Umschalter bei mehreren Zigbee2MQTT-Instanzen */
  .instance-bar { display: flex; align-items: center; gap: 8px; padding: 0 0 8px; font-size: 0.85em; color: var(--secondary-text-color, #727272); }
  .instance-bar ha-icon { --mdc-icon-size: 20px; }
  .instance-bar select {
    flex: 1 1 auto; min-width: 0; font: inherit; font-size: 1em; color: var(--primary-text-color, #212121);
    background: var(--card-background-color, #fff); border: 1px solid var(--divider-color, #e0e0e0);
    border-radius: 6px; padding: 5px 8px; box-sizing: border-box;
  }
  .settings-value { font-weight: 500; text-align: right; word-break: break-word; }
  .field { display: flex; flex-direction: column; gap: 4px; padding: 6px 0; }
  .field label { font-size: 0.85em; color: var(--primary-text-color, #212121); }
  .field .help { font-size: 0.75em; color: var(--secondary-text-color, #727272); }
  .field.inline { flex-direction: row; align-items: center; gap: 8px; }
  .field-row { display: flex; gap: 8px; align-items: center; }
  .field-row input { flex: 1 1 auto; min-width: 0; }
  .field textarea.comment-edit { width: 100%; resize: vertical; min-height: 3.2em; }
  .clusters { display: flex; flex-wrap: wrap; gap: 4px 12px; padding: 4px 0; font-size: 0.85em; }
  .clusters label { display: inline-flex; align-items: center; gap: 4px; }
  .timeline { display: flex; flex-direction: column; max-height: 320px; overflow-y: auto; }
  .timeline-item { display: flex; gap: 10px; padding: 5px 0; border-bottom: 1px solid var(--divider-color, #e0e0e0); font-size: 0.9em; align-items: center; --mdc-icon-size: 18px; }
  .timeline-item:last-child { border-bottom: none; }
  .timeline-item .when { margin-left: auto; color: var(--secondary-text-color, #727272); font-size: 0.85em; white-space: nowrap; }

  /* Detail-Popup */
  .popup-backdrop {
    position: fixed; inset: 0; z-index: 20; display: flex; align-items: center; justify-content: center;
    padding: 16px; background: rgba(0, 0, 0, 0.45);
  }
  .popup-backdrop[hidden] { display: none; }
  .popup {
    background: var(--card-background-color, var(--ha-card-background, #fff)); color: var(--primary-text-color, #212121);
    border-radius: var(--ha-card-border-radius, 12px); box-shadow: 0 8px 32px rgba(0, 0, 0, 0.3);
    width: min(440px, 100%); max-height: 86vh; overflow-y: auto;
  }
  .popup-head { display: flex; align-items: center; gap: 8px; padding: 12px 14px; border-bottom: 1px solid var(--divider-color, #e0e0e0); position: sticky; top: 0; background: inherit; z-index: 1; }
  .popup-title { flex: 1; font-weight: 600; min-width: 0; overflow: hidden; text-overflow: ellipsis; }
  .popup-close { border: none; background: transparent; cursor: pointer; color: var(--secondary-text-color, #727272); padding: 2px; display: inline-flex; }
  .popup-close:hover { color: var(--primary-text-color, #212121); }
  .popup-body { padding: 10px 14px 14px; display: flex; flex-direction: column; gap: 8px; }

  /* Hinweis-Toast */
  .toast {
    position: fixed; left: 50%; bottom: 24px; transform: translate(-50%, 16px); opacity: 0; pointer-events: none; z-index: 30;
    padding: 10px 18px; border-radius: 8px; background: var(--primary-text-color, #212121); color: var(--card-background-color, #fff);
    font-size: 0.88em; max-width: 90vw; transition: opacity 0.2s, transform 0.2s;
  }
  .toast.show { opacity: 1; transform: translate(-50%, 0); }
  .toast.error { background: var(--zmm-color-error); color: #fff; }
  @media (prefers-reduced-motion: reduce) { .toast, .settings-accordion-summary::after, .sw, .sw .knob { transition: none; } }
`;

// Unterhalb ~480 px Kartenbreite wird auf reine Icons umgeschaltet (Tooltip via
// title="..."), statt Beschriftungen mitten im Wort abzuschneiden.
const TABS_CONTAINER_QUERY_STYLES = `
  @container zmm (max-width: 480px) {
    .tab span.lbl { display: none; }
    .tab ha-icon { --mdc-icon-size: 22px; }
    .row-extra .optional { display: none; }
  }
`;

// --- Hilfsfunktionen --------------------------------------------------------

function batteryIcon(b) {
  if (b === null || b === undefined) return "mdi:battery-unknown";
  if (b >= 95) return "mdi:battery";
  if (b < 5) return "mdi:battery-alert-variant-outline";
  return `mdi:battery-${Math.max(10, Math.round(b / 10) * 10)}`;
}

function clamp(n, lo, hi) {
  return Math.max(lo, Math.min(hi, n));
}

// --- Karte ------------------------------------------------------------------

// ------------------------------------------------------------------ DOM-Abgleich
// Tastatur-Eingabefelder (Home-Assistant-Kurzbefehle dürfen dort nicht ausgelöst werden)
function isTypingTarget(el) {
  if (!el || el.nodeType !== 1) return false;
  const tag = el.tagName;
  if (tag === "TEXTAREA" || tag === "SELECT") return true;
  if (el.isContentEditable) return true;
  if (tag === "INPUT") {
    const type = (el.getAttribute("type") || "text").toLowerCase();
    return !["checkbox", "radio", "button", "submit", "reset", "range", "color", "image", "file"].includes(type);
  }
  return false;
}

// Schlüssel für Elemente, die beim Abgleich ihren Platz wechseln dürfen (Zeilen, Akkordeons)
function morphKey(node) {
  if (node.nodeType !== 1) return null;
  const d = node.dataset;
  if (!d) return null;
  if (node.tagName === "DETAILS" && d.k) return `d:${d.k}`;
  if (d.act === "open" && d.ieee) return `r:${d.ieee}`;
  return null;
}

function morphAttrs(oldEl, newEl) {
  for (const a of Array.from(oldEl.attributes)) {
    if (!newEl.hasAttribute(a.name)) oldEl.removeAttribute(a.name);
  }
  for (const a of Array.from(newEl.attributes)) {
    if (oldEl.getAttribute(a.name) !== a.value) oldEl.setAttribute(a.name, a.value);
  }
}

function morphNode(oldN, newN, active) {
  if (oldN.nodeType !== 1) {
    if (oldN.nodeValue !== newN.nodeValue) oldN.nodeValue = newN.nodeValue;
    return;
  }
  // Badges und Rückmeldebereich werden nachträglich eingesetzt: ihren Inhalt nicht abgleichen
  const slot = (n) => n.dataset?.msw || (n.dataset?.mswSettings !== undefined ? "settings" : "");
  if (slot(oldN) !== slot(newN)) oldN.textContent = "";
  morphAttrs(oldN, newN);
  if (slot(newN)) return;
  const tag = oldN.tagName;
  if (tag === "TEXTAREA") {
    if (oldN !== active && oldN.value !== newN.value) oldN.value = newN.value;
    return;
  }
  morphChildren(oldN, newN, active);
  if (tag === "INPUT") {
    if (oldN !== active) {
      if (oldN.type === "checkbox" || oldN.type === "radio") {
        if (oldN.checked !== newN.checked) oldN.checked = newN.checked;
      } else if (oldN.value !== newN.value) {
        oldN.value = newN.value;
      }
    }
  } else if (tag === "SELECT" && oldN !== active) {
    if (oldN.value !== newN.value) oldN.value = newN.value;
  }
}

function morphChildren(oldP, newP, active) {
  const keyed = new Map();
  for (const k of Array.from(oldP.childNodes)) {
    const key = morphKey(k);
    if (key) keyed.set(key, keyed.has(key) ? null : k);
  }
  const kept = new Set();
  let ref = oldP.firstChild;
  for (const w of Array.from(newP.childNodes)) {
    const key = morphKey(w);
    let o = null;
    if (key) {
      o = keyed.get(key) || null;
      if (o) keyed.set(key, null);
    } else {
      let c = ref;
      while (c && (kept.has(c) || morphKey(c))) c = c.nextSibling;
      if (c && c.nodeType === w.nodeType && c.nodeName === w.nodeName) o = c;
    }
    if (o) {
      kept.add(o);
      if (o === ref) ref = ref.nextSibling;
      else oldP.insertBefore(o, ref);
      morphNode(o, w, active);
    } else {
      kept.add(w);
      oldP.insertBefore(w, ref);
    }
  }
  for (const k of Array.from(oldP.childNodes)) {
    if (!kept.has(k)) oldP.removeChild(k);
  }
}

// Setzt `html` als Inhalt von `target`, ändert aber nur, was sich unterscheidet.
function morphInto(target, html, active) {
  const tpl = document.createElement("template");
  tpl.innerHTML = html;
  morphChildren(target, tpl.content, active);
}

class Zigbee2MqttManagerCard extends HTMLElement {
  constructor() {
    super();
    this.attachShadow({ mode: "open" });
    this._hass = null;
    this._config = null;
    this._data = null;
    this._error = null;
    this._unsub = null;
    this._subscribing = false;
    // Reiner UI-Laufzeitstatus (geht bei Config-Änderung/Reload verloren)
    this._tab = "devices";
    this._filter = "all";
    this._sort = {};
    this._flt = {};
    this._groupBy = null;
    this._groupKeys = [];
    this._pending = new Set();
    this._manualCopy = null;
    this._expanded = false;
    this._selected = null;
    this._drafts = {};
    this._open = {};
    this._details = {};
    this._confirming = null;
    this._lastSig = null;
    this._popupSig = null;
    this._built = false;
  }

  // ----------------------------------------------------------------- Lebenszyklus
  setConfig(config) {
    if (!config) throw new Error("zigbee2mqtt-manager-card: Konfiguration fehlt.");
    this._config = withDefaults(config);
    const visible = this._visibleTabs();
    this._tab = visible.includes(this._config.default_tab) ? this._config.default_tab : visible[0] || "devices";
    this._filter = "all";
    this._sort = {};
    this._flt = {};
    this._groupBy = null;
    this._expanded = false;
    if (!this._built) this._build();
    // Wurde die Karte (z. B. im Editor) an eine andere Instanz gebunden: neu verbinden
    if (this._unsub && this._subKey !== JSON.stringify(this._targetParams())) this._resubscribe();
    this._lastSig = null;
    this._render();
  }

  set hass(hass) {
    const first = !this._hass;
    this._hass = hass;
    if (first) {
      this._subscribe();
      this._loadFeedback();
      this._lastSig = null;
      this._render();
    }
  }

  get hass() {
    return this._hass;
  }

  connectedCallback() {
    if (this._hass && !this._unsub) this._subscribe();
  }

  disconnectedCallback() {
    if (this._camClose) this._camClose();
    if (this._unsub) {
      this._unsub();
      this._unsub = null;
    }
    clearTimeout(this._toastTimer);
    clearTimeout(this._confirmTimer);
    clearTimeout(this._exTimer);
    this._exTimer = null;
    clearTimeout(this._renderTimer);
    this._renderTimer = null;
  }

  getCardSize() {
    return 8;
  }

  static getConfigElement() {
    return document.createElement("zigbee2mqtt-manager-card-editor");
  }

  static getStubConfig() {
    return { ...CONFIG_DEFAULTS };
  }

  // ----------------------------------------------------------------- Texte
  get _lang() {
    const raw = String(this._hass?.language || "en");
    // Serbisch (lateinisch): Home Assistant meldet "sr-Latn"; eigener Textblock statt Rückfall auf Kyrillisch
    if (/^sr[-_]latn/i.test(raw)) return "sr-Latn";
    return raw.slice(0, 2);
  }

  _t(key, vars) {
    const table = I18N[this._lang] || I18N.en;
    let text = table[key] ?? I18N.en[key] ?? key;
    if (vars) for (const [k, v] of Object.entries(vars)) text = text.replace(`{${k}}`, v);
    return text;
  }

  // ----------------------------------------------------------------- Verbindung
  // Instanz, auf die sich alle Befehle der Karte beziehen
  _targetParams() {
    const c = this._config || {};
    if (c.entry_id) return { entry_id: c.entry_id };
    if (c.base_topic) return { base_topic: c.base_topic };
    if (this._instance) return { entry_id: this._instance };
    return {};
  }

  _fixedInstance() {
    return Boolean(this._config?.entry_id || this._config?.base_topic);
  }

  // Bei mehreren Instanzen ohne feste Bindung: Liste holen und eine vorauswählen
  async _ensureInstances() {
    if (this._instancesLoaded || this._fixedInstance() || !this._hass) return;
    this._instancesLoaded = true;
    try {
      const list = await this._hass.callWS({ type: "zigbee2mqtt_manager/instances" });
      const loaded = (Array.isArray(list) ? list : []).filter((i) => i.loaded);
      this._instances = loaded;
      if (loaded.length > 1) {
        let stored = null;
        try {
          stored = window.localStorage.getItem("zigbee2mqtt_manager_instance");
        } catch (_e) {
          /* Speicher nicht verfügbar */
        }
        this._instance = loaded.some((i) => i.entry_id === stored) ? stored : loaded[0].entry_id;
      }
    } catch (_e) {
      /* ohne Liste verhält sich die Karte wie bisher (erste Instanz) */
    }
  }

  _resubscribe() {
    this._gen = (this._gen || 0) + 1;
    this._thumbs = {};
    this._thumbRev = undefined;
    if (this._unsub) {
      this._unsub();
      this._unsub = null;
    }
    this._subscribe();
  }

  _switchInstance(entryId) {
    if (!entryId || entryId === this._instance) return;
    this._instance = entryId;
    try {
      window.localStorage.setItem("zigbee2mqtt_manager_instance", entryId);
    } catch (_e) {
      /* Speicher nicht verfügbar */
    }
    this._data = null;
    this._error = null;
    this._details = {};
    this._drafts = {};
    this._selected = null;
    this._confirming = null;
    this._expanded = false;
    this._filter = "all";
    this._popupSig = null;
    const backdrop = this.shadowRoot?.getElementById("backdrop");
    if (backdrop) backdrop.hidden = true;
    this._resubscribe();
    this._refresh();
  }

  async _subscribe() {
    if (this._subscribing || this._unsub || !this._hass) return;
    this._subscribing = true;
    const gen = (this._gen = this._gen || 0);
    try {
      await this._ensureInstances();
      const params = this._targetParams();
      const unsub = await this._hass.connection.subscribeMessage(
        (ev) => {
          if (gen === this._gen) this._onEvent(ev);
        },
        { type: "zigbee2mqtt_manager/subscribe", ...params }
      );
      if (!this.isConnected || gen !== this._gen) {
        unsub();
      } else {
        this._unsub = unsub;
        this._subKey = JSON.stringify(params);
        this._error = null;
      }
    } catch (err) {
      if (gen === this._gen) {
        this._error = err?.message || String(err);
        this._lastSig = null;
        this._render();
      }
    } finally {
      this._subscribing = false;
      // Während des Verbindens wurde die Instanz gewechselt: mit dem neuen Ziel nachholen
      if (gen !== this._gen && this.isConnected && !this._unsub) this._subscribe();
    }
  }

  _onEvent(ev) {
    if (ev.kind === "update") {
      this._data = ev.data;
      this._syncThumbs();
      this._renderIfChanged();
      this._maybeRefreshExposes();
    } else if (ev.kind === "response") {
      this._onResponse(ev.data);
    }
  }

  // Vorschaubilder eigener Gerätebilder (experimentell) laden, sobald sich ihr Stand ändert
  _syncThumbs() {
    const rev = this._data?.images?.rev;
    if (rev === undefined || rev === null) {
      if (this._thumbs && Object.keys(this._thumbs).length) {
        this._thumbs = {};
        this._lastSig = null;
      }
      this._thumbRev = undefined;
      return;
    }
    if (rev === this._thumbRev || this._thumbBusy || !this._hass) return;
    this._thumbBusy = true;
    this._hass
      .callWS({ type: "zigbee2mqtt_manager/images", ...this._targetParams() })
      .then((r) => {
        const thumbs = {};
        for (const [ieee, url] of Object.entries(r?.thumbs || {})) if (SAFE_IMG_RE.test(String(url))) thumbs[ieee] = url;
        this._thumbs = thumbs;
        this._thumbRev = r?.rev ?? rev;
        this._lastSig = null;
        this._render();
        this._renderPopup(true);
      })
      .catch(() => {})
      .finally(() => {
        this._thumbBusy = false;
        if (this._data?.images && this._data.images.rev !== this._thumbRev && this._thumbRev !== undefined) this._syncThumbs();
      });
  }

  _onResponse(r) {
    if (r.status === "error") {
      this._toast(r.error || this._t("error_generic"), true);
      return;
    }
    const topic = r.topic || "";
    let msg = null;
    if (topic === "device/rename") msg = this._t("done_renamed");
    else if (topic === "device/options") {
      const fromComment = Date.now() - (this._commentSavedAt || 0) < 15000;
      this._commentSavedAt = 0;
      msg = this._t(fromComment ? "done_comment" : "done_options");
      this._reloadDetails();
    } else if (topic === "device/ota_update/update") msg = this._t("done_update");
    else if (topic === "device/ota_update/check")
      msg = r.data?.updateAvailable ? this._t("update_found") : this._t("no_update");
    else if (topic === "device/remove") msg = this._t("done_removed");
    else if (topic === "device/bind") msg = this._t("done_bound");
    else if (topic === "device/unbind") msg = this._t("done_unbound");
    else if (topic.startsWith("group/")) msg = this._t("done_group");
    else if (topic === "options") msg = this._t("done_bridge_option");
    else if (topic === "restart") msg = this._t("done_restart");
    else if (topic === "networkmap") msg = this._t("net_refresh_done");
    if (msg) this._toast(msg);
    if (topic === "device/rename") this._reloadDetails();
  }

  _toast(message, error = false) {
    const el = this.shadowRoot.getElementById("toast");
    if (!el) return;
    el.textContent = message;
    el.className = "toast show" + (error ? " error" : "");
    clearTimeout(this._toastTimer);
    this._toastTimer = setTimeout(() => {
      el.className = "toast";
    }, 5000);
  }

  async _call(action, params = {}) {
    if (!this._hass) return false;
    const msg = { type: "zigbee2mqtt_manager/action", action, ...params, ...this._targetParams() };
    try {
      await this._hass.callWS(msg);
      return true;
    } catch (err) {
      this._toast(err?.message || String(err), true);
      return false;
    }
  }

  // silent: vorhandene Details bleiben sichtbar, während neue geladen werden
  async _loadDetails(ieee, force = false, silent = false) {
    if (!ieee || (!force && this._details[ieee])) return;
    const gen = this._gen;
    const before = silent && this._details[ieee] && !this._details[ieee].loading ? JSON.stringify(this._details[ieee]) : undefined;
    if (!(silent && this._details[ieee] && !this._details[ieee].loading)) this._details[ieee] = { loading: true };
    this._exSeen = { ...(this._exSeen || {}), [ieee]: this._lastSeenOf(ieee) };
    try {
      const result = await this._hass.callWS({ type: "zigbee2mqtt_manager/details", ieee, ...this._targetParams() });
      if (gen === this._gen) this._details[ieee] = result;
    } catch (err) {
      if (gen === this._gen) this._details[ieee] = { error: err?.message || String(err) };
    }
    // Stiller Nachladevorgang ohne neue Werte: nicht neu zeichnen (Fokus, Klicks bleiben ungestört)
    if (silent && before !== undefined && JSON.stringify(this._details[ieee]) === before) return;
    this._renderPopup(true);
  }

  _lastSeenOf(ieee) {
    return this._data?.devices?.find((x) => x.ieee === ieee)?.last_seen ?? null;
  }

  // Offenes Popup mit geöffnetem Funktionen-Abschnitt: Werte nachladen, sobald das
  // Gerät etwas gesendet hat (höchstens alle 3 Sekunden)
  _maybeRefreshExposes() {
    const ieee = this._selected;
    if (!ieee || !this._open["p:exposes"] || this._exTimer) return;
    const d = this._data?.devices?.find((x) => x.ieee === ieee);
    if (!d?.has_exposes || d.last_seen === this._exSeen?.[ieee]) return;
    this._exTimer = setTimeout(() => {
      this._exTimer = null;
      if (this._selected === ieee) this._loadDetails(ieee, true, true);
    }, 3000);
  }

  _reloadDetails() {
    if (this._selected) this._loadDetails(this._selected, true);
  }

  // ----------------------------------------------------------------- Konfiguration
  _visibleTabs() {
    const cfg = this._config || CONFIG_DEFAULTS;
    let tabs = TAB_ORDER.filter((tab) => cfg[`show_${tab}`] !== false);
    // Ausblenden je Browser nur, solange die Einstellungen erreichbar sind (sonst gäbe es keinen Weg zurück)
    if (tabs.includes("bridge")) {
      const hidden = this._hiddenTabs();
      tabs = tabs.filter((tab) => tab === "bridge" || !hidden.includes(tab));
    }
    return tabs.length ? tabs : ["devices"];
  }

  // Spaltenwahl dieses Browsers ("" = wie im Karteneditor). Gilt auch für den Seitenleisten-Eintrag.
  _userCols() {
    if (this._cols === undefined) {
      try {
        const v = window.localStorage.getItem(LIST_COLS_KEY) || "";
        this._cols = LIST_COLUMNS_VALUES.includes(v) ? v : "";
      } catch (_e) {
        this._cols = "";
      }
    }
    return this._cols;
  }

  _setUserCols(value) {
    this._cols = LIST_COLUMNS_VALUES.includes(value) ? value : "";
    try {
      if (this._cols) window.localStorage.setItem(LIST_COLS_KEY, this._cols);
      else window.localStorage.removeItem(LIST_COLS_KEY);
    } catch (_e) {
      /* ohne localStorage gilt die Wahl nur bis zum Neuladen */
    }
    this._lastSig = null;
    this._render();
  }

  _hiddenTabs() {
    if (!this._hidden) {
      try {
        const saved = JSON.parse(window.localStorage.getItem(HIDDEN_TABS_KEY) || "[]");
        this._hidden = Array.isArray(saved) ? saved.filter((x) => TAB_ORDER.includes(x)) : [];
      } catch (_e) {
        this._hidden = [];
      }
    }
    return this._hidden;
  }

  _toggleTab(tab) {
    if (tab === "bridge" || !TAB_ORDER.includes(tab)) return;
    const hidden = this._hiddenTabs();
    this._hidden = hidden.includes(tab) ? hidden.filter((x) => x !== tab) : [...hidden, tab];
    try {
      window.localStorage.setItem(HIDDEN_TABS_KEY, JSON.stringify(this._hidden));
    } catch (_e) {
      /* ohne localStorage gilt die Wahl nur bis zum Neuladen */
    }
    this._render();
  }

  // Platzhalter füllen: Badge mit Haken/Kreuz und der Rückmeldebereich der Einstellungen
  _decorate(root) {
    const base = {
      projekt: "zigbee2mqtt_manager", version: CARD_VERSION, hass: this._hass,
      gesendetMelden: (key) => this._saveFeedback(key),
      nachfrage: { frage: this._t("fb_sent_question"), ja: this._t("fb_sent_yes"), nein: this._t("fb_sent_no") },
    };
    root.querySelectorAll("[data-msw]").forEach((el) => {
      if (!el.firstChild) el.append(mswMarke({ ...base, art: "experimentell", funktion: el.dataset.msw }));
    });
    root.querySelectorAll("[data-msw-settings]").forEach((el) => {
      if (el.firstChild) return;
      const funktionen = EXPERIMENTAL.map((f) => ({
        key: f.key, since: f.since, label: this._t(`exp_f_${f.key}`), gruppe: this._t(`exp_g_${f.gruppe}`),
        vermerk: this._feedbackGiven(f.key) ? this._t("fb_given") : "",
      }));
      el.append(mswEinstellungen({ ...base, funktionen }));
    });
  }

  // Badge an der Bedienstelle: nur für experimentelle Funktionen ohne Rückmeldung zu dieser Version
  _expLine(key) {
    if (!EXPERIMENTAL.some((f) => f.key === key) || this._feedbackGiven(key)) return "";
    return `<div class="settings-line exp-line"><small>${esc(this._t(`exp_f_${key}`))}</small><span data-msw="${esc(key)}"></span></div>`;
  }

  _feedbackGiven(key) {
    return (this._feedback || []).includes(key);
  }

  async _loadFeedback() {
    if (!EXPERIMENTAL.length || !this._hass?.callWS) return;
    try {
      const res = await this._hass.callWS({ type: "frontend/get_user_data", key: FEEDBACK_KEY });
      const value = res?.value;
      if (value?.version !== CARD_VERSION || !Array.isArray(value.keys)) return;
      this._feedback = value.keys;
      this._lastSig = null;
      this._render();
    } catch (_e) {
      /* ohne Benutzerdaten bleibt das Badge sichtbar */
    }
  }

  async _saveFeedback(key) {
    if (!key || this._feedbackGiven(key)) return;
    this._feedback = [...(this._feedback || []), key];
    try {
      await this._hass.callWS({ type: "frontend/set_user_data", key: FEEDBACK_KEY, value: { version: CARD_VERSION, keys: this._feedback } });
    } catch (_e) {
      /* dann gilt der Merker nur bis zum Neuladen */
    }
    // kurz warten, damit der Dank im Fenster sichtbar bleibt
    setTimeout(() => { this._lastSig = null; this._render(); }, 1700);
  }

  _renderCategories() {
    const cfg = this._config;
    if (cfg.show_bridge === false) return "";
    const hidden = this._hiddenTabs();
    const rows = TAB_ORDER.filter((tab) => tab !== "bridge" && cfg[`show_${tab}`] !== false)
      .map((tab) => {
        const label = this._t(TAB_META[tab].label);
        const on = !hidden.includes(tab);
        return `<div class="settings-line"><span>${esc(label)}</span><button class="sw ${on ? "on" : ""}" role="switch" aria-checked="${on}" aria-label="${esc(label)}" data-act="cat_toggle" data-cat="${tab}"><span class="knob"></span></button></div>`;
      })
      .join("");
    const own = this._userCols();
    const colOpts = [["", this._t("cols_card")], ...LIST_COLUMNS_VALUES.map((v) => [v, v === "auto" ? this._t("cols_auto") : v === "1" ? this._t("cols_one") : v])]
      .map(([v, l]) => `<option value="${v}"${v === own ? " selected" : ""}>${esc(l)}</option>`).join("");
    const cols = `<div class="settings-line"><span>${esc(this._t("cols_user"))}</span><select data-change="list_cols" data-fk="list_cols" aria-label="${esc(this._t("cols_user"))}">${colOpts}</select></div>`;
    return this._accordion("bridge:categories", "mdi:eye-outline", this._t("cat_card_title"), `${this._expLine("category_toggles")}${rows}${cols}<div class="hint">${esc(this._t("cat_card_hint"))}</div>`);
  }

  get _readOnly() {
    return !!this._config?.read_only;
  }

  _colorVars() {
    const cfg = this._config || {};
    return Object.entries(COLOR_CONFIG_KEYS)
      .map(([key, { cssVar, fallback }]) => `${cssVar}: ${sanitizeColor(cfg[`color_${key}`]) || fallback};`)
      .join("\n        ");
  }

  _styles() {
    return `
      :host { ${this._colorVars()} display: block; }
      ${BASE_CARD_STYLES}
      ${TABS_CONTAINER_QUERY_STYLES}
      @media (max-width: 500px) {
        .card-content { padding: 4px 10px 10px; }
        .tab span.lbl { display: none; }
        .tab ha-icon { --mdc-icon-size: 24px; }
      }
    `;
  }

  _cardZoom() {
    const z = Number(this._config?.zoom);
    return Number.isFinite(z) && z >= 0.5 && z <= 3 ? z : 1;
  }

  // Symbolfarbe einer Zeile: color_row_icon > Kategorie-Farbe > Standard
  _rowIconColor(tab) {
    const cfg = this._config || {};
    const own = sanitizeColor(cfg.color_row_icon);
    if (own) return own;
    return sanitizeColor(cfg[CATEGORY_ICON_COLOR_KEYS[tab]]) || "";
  }

  // ----------------------------------------------------------------- Aufbau
  _build() {
    this._built = true;
    const root = this.shadowRoot;
    root.innerHTML = `
      <style id="base"></style>
      <div id="content"></div>
      <div class="popup-backdrop" id="backdrop" hidden><div class="popup" id="popup" role="dialog" aria-modal="true"></div></div>
      <div class="toast" id="toast" role="status"></div>`;
    this._styleEl = root.getElementById("base");
    this._contentEl = root.getElementById("content");

    // Ladefehler von Gerätebildern (error bubbelt nicht -> Capture): Bild entfernen, Symbol zeigen
    this._imgFailed = this._imgFailed || new Set();
    root.addEventListener(
      "error",
      (e) => {
        const img = e.target;
        if (!img || img.tagName !== "IMG") return;
        // Titel-Symbol nicht ladbar: einfach weglassen
        if (img.classList.contains("title-icon")) {
          img.remove();
          return;
        }
        if (!img.classList.contains("dev-img")) return;
        this._imgFailed.add(img.getAttribute("src"));
        const holder = img.closest(".row-icon, .popup-head");
        img.remove();
        if (holder) {
          holder.classList.remove("has-image");
          const icon = holder.querySelector("ha-icon");
          if (icon) icon.hidden = false;
        }
      },
      true
    );

    this._bindNetZoomGestures(root);
    root.addEventListener("click", (e) => this._onClick(e));
    root.addEventListener("input", (e) => this._onInput(e));
    root.addEventListener("change", (e) => this._onChange(e));
    root.addEventListener("keydown", (e) => {
      if (e.key === "Escape" && this._camClose) return void this._camClose();
      if (e.key === "Escape" && this._selected) this._closePopup();
      if (e.key === "Enter" && e.target.matches?.("input[data-exnum]")) {
        e.preventDefault();
        e.target.closest(".ex-num")?.querySelector("[data-act=ex_num_set]")?.click();
      }
      if ((e.key === "Enter" || e.key === " ") && e.target.matches?.(".row.clickable, .nm-node.link, .nm-row[role=button]")) {
        e.preventDefault();
        e.target.click();
      }
    });
    // Eingaben im Shadow-DOM erscheinen für Home Assistant als Ereignisse der Karte selbst
    // (Retargeting) und lösen dessen Kurzbefehle aus (z. B. „e“ öffnet die Entitätssuche).
    // Tastenereignisse aus Eingabefeldern deshalb nicht weiterreichen.
    for (const type of ["keydown", "keyup", "keypress"]) {
      root.addEventListener(type, (e) => {
        if (isTypingTarget(e.composedPath?.()[0] ?? e.target)) e.stopPropagation();
      });
    }
    // <details> merkt sich seinen Zustand selbst; wir speichern ihn nur, damit er ein
    // Neuzeichnen überlebt (kein Neuzeichnen hier, sonst Endlosschleife). "toggle" bubbelt nicht.
    root.addEventListener(
      "toggle",
      (e) => {
        const el = e.target;
        if (!el || el.tagName !== "DETAILS" || !el.dataset?.k) return;
        const k = el.dataset.k;
        if (this._open[k] === el.open) return;
        this._open[k] = el.open;
        // Beim Aufklappen der Funktionen im Popup sofort frische Werte holen
        if (k === "p:exposes" && el.open && this._selected && el.closest("#popup")) {
          this._loadDetails(this._selected, true, true);
        }
      },
      true
    );
  }

  // ----------------------------------------------------------------- Rendern
  _signature() {
    return JSON.stringify([this._data, this._error, this._confirming, this._selected]);
  }

  _renderIfChanged() {
    const sig = this._signature();
    if (sig === this._lastSig) return;
    // Z2M meldet ständig neue Werte (last_seen, Signal): höchstens alle RENDER_MIN_MS zeichnen
    // (erstes Ereignis sofort, das letzte folgt verzögert).
    const wait = RENDER_MIN_MS - (Date.now() - (this._lastRenderAt || 0));
    if (wait > 0 && this._renderedWithData) {
      if (!this._renderTimer) {
        this._renderTimer = setTimeout(() => {
          this._renderTimer = null;
          this._renderIfChanged();
        }, wait);
      }
      return;
    }
    this._lastSig = sig;
    this._render();
  }

  // Erzwingt Neuzeichnen (nach reinen UI-Zustandsänderungen)
  _refresh() {
    this._lastSig = null;
    this._render();
  }

  _captureFocus() {
    const el = this.shadowRoot.activeElement;
    if (!el || !el.dataset || !el.dataset.fk) return null;
    return { fk: el.dataset.fk, start: el.selectionStart, end: el.selectionEnd };
  }

  _restoreFocus(f) {
    if (!f) return;
    const el = this.shadowRoot.querySelector(`[data-fk="${CSS.escape(f.fk)}"]`);
    if (!el) return;
    // Hat das Feld den Fokus noch (der Abgleich fasst fokussierte Felder nicht an), nichts tun:
    // Ein erneutes focus() scrollt je nach Browser (Firefox, Safari, Companion-App) das Feld
    // wieder ins Bild, die Liste sprang dadurch bei jedem Neuzeichnen nach oben (1.3.1).
    // Wurde das Feld ersetzt, den Fokus zurückgeben, aber ohne Scrollen.
    if (this.shadowRoot.activeElement !== el) el.focus({ preventScroll: true });
    try {
      if (
        f.start !== null &&
        f.start !== undefined &&
        (el.selectionStart !== f.start || el.selectionEnd !== f.end)
      ) {
        el.setSelectionRange(f.start, f.end);
      }
    } catch (_e) {
      /* nicht jedes Eingabefeld unterstützt Selektion */
    }
  }

  // Scroll-Container oberhalb der Karte (Fenster, Ansicht, Seitenleisten-Panel), auch über
  // Shadow-DOM-Grenzen hinweg. Wird vor dem Neuzeichnen gemerkt und danach zurückgesetzt, falls
  // etwas anderes (Browser, Home Assistant) die Position verschoben hat (1.3.1).
  _scrollSnapshot() {
    const out = [];
    try {
      let node = this;
      while (node) {
        if (node.nodeType === 1 && node.scrollTop > 0) out.push({ el: node, top: node.scrollTop, left: node.scrollLeft });
        node = node.assignedSlot || node.parentNode || node.host || null;
      }
      const root = document.scrollingElement;
      if (root && !out.some((s) => s.el === root) && root.scrollTop > 0) {
        out.push({ el: root, top: root.scrollTop, left: root.scrollLeft });
      }
    } catch (_e) {
      /* ohne Schutz weiterzeichnen */
    }
    return out;
  }

  _restoreScroll(snapshot) {
    for (const s of snapshot || []) {
      try {
        if (Math.abs(s.el.scrollTop - s.top) > 1) s.el.scrollTop = s.top;
        if (Math.abs(s.el.scrollLeft - s.left) > 1) s.el.scrollLeft = s.left;
      } catch (_e) {
        /* Element nicht mehr vorhanden */
      }
    }
  }

  _render() {
    if (!this._config || !this._built) return;
    // Offenes Rückmeldefenster nicht durch Neuzeichnen schließen
    if (this._contentEl.querySelector("dialog[open]")) return;
    const focus = this._captureFocus();
    const scrollSnap = this._scrollSnapshot();
    const visible = this._visibleTabs();
    if (!visible.includes(this._tab)) this._tab = visible[0];

    // Stylesheet und Zoom nur bei Änderung setzen (sonst wird das CSS jedes Mal neu geparst)
    const css = this._styles();
    if (css !== this._lastCss) {
      this._styleEl.textContent = css;
      this._lastCss = css;
    }
    const zoom = this._cardZoom();
    if (zoom !== this._lastZoom) {
      this._contentEl.style.zoom = zoom;
      this._lastZoom = zoom;
    }

    const title = String(this._config.title ?? "").trim();
    const showTitle = this._config.show_title !== false && Boolean(title);
    const withIcon = showTitle && this._config.show_title_icon !== false;
    const headerAttr = showTitle && !withIcon ? ` header="${esc(title)}"` : "";
    const head = withIcon
      ? `<div class="zmm-head"><img class="title-icon" src="${esc(TITLE_ICON_URL)}" alt="" width="32" height="32"><span class="zmm-head-text">${esc(title)}</span></div>`
      : "";
    const html = `
      <ha-card${headerAttr}>
        ${head}
        <div class="card-content">
          ${this._renderInstanceBar()}
          ${this._renderBanners()}
          ${this._renderTabs(visible)}
          ${this._renderMain()}
        </div>
      </ha-card>`;

    this._lastRenderAt = Date.now();
    this._renderedWithData = Boolean(this._data);
    // Unverändertes HTML: DOM nicht anfassen. Sonst nur die Unterschiede einarbeiten, damit
    // Gerätebilder nicht neu geladen werden, nichts flackert und die Scroll-Position bleibt.
    if (html !== this._lastHtml || !this._contentEl.firstElementChild) {
      this._lastHtml = html;
      morphInto(this._contentEl, html, this.shadowRoot.activeElement);
    }

    this._decorate(this._contentEl);
    this._restoreFocus(focus);
    this._restoreScroll(scrollSnap);
    this._renderPopup();
  }

  _isOpen(key, dflt = false) {
    return key in this._open ? this._open[key] : dflt;
  }

  // ----------------------------------------------------------------- Instanz-Umschalter
  _renderInstanceBar() {
    if (this._fixedInstance() || !this._instance || (this._instances || []).length < 2) return "";
    return `<div class="instance-bar"><ha-icon icon="mdi:usb-port"></ha-icon>
      <select data-change="instance" data-fk="instance" aria-label="${esc(this._t("instance"))}" title="${esc(this._t("instance"))}">${this._instances
        .map(
          (i) =>
            `<option value="${esc(i.entry_id)}" ${i.entry_id === this._instance ? "selected" : ""}>${esc(i.base_topic || i.title)}</option>`
        )
        .join("")}</select></div>`;
  }

  // ----------------------------------------------------------------- Banner & Tabs
  _renderBanners() {
    const b = this._data?.bridge;
    const jobs = this._data?.jobs?.ota;
    const out = [];
    const banner = (cls, icon, title, detail, action = "") =>
      `<div class="live-banner ${cls}"><ha-icon icon="${icon}"></ha-icon>
         <div class="live-banner-text"><span class="live-state">${esc(title)}</span>${
           detail ? `<span class="live-detail">${esc(detail)}</span>` : ""
         }</div>${action}</div>`;

    if (this._error) {
      out.push(banner("error", "mdi:alert-circle", this._t("bridge_error"), this._error));
    } else if (b?.online === false) {
      out.push(banner("error", "mdi:lan-disconnect", this._t("bridge_offline"), this._t("bridge_offline_hint")));
    }
    if (b && b.compatible === false) {
      out.push(banner("warn", "mdi:alert", this._t("bridge_incompatible"), this._t("bridge_incompatible_hint", { v: b.version })));
    }
    if (jobs?.running) {
      const label = jobs.kind === "update" ? this._t("job_update") : this._t("job_check");
      const detail = `${jobs.done + 1}/${jobs.total}${jobs.current ? ` · ${jobs.current}` : ""}`;
      const cancel = this._readOnly
        ? ""
        : `<button class="btn small" data-act="cancel_job">${esc(this._t("cancel"))}</button>`;
      out.push(banner("", "mdi:progress-clock", label, detail, cancel));
    }
    if (b?.permit_join) {
      const until = this._permitUntil(b.permit_join_end);
      const stop = this._readOnly
        ? ""
        : `<button class="btn small" data-act="pair" data-value="0">${esc(this._t("pairing_stop"))}</button>`;
      out.push(banner("", "mdi:link-plus", this._t("pairing_active"), until, stop));
    }
    if (b?.restart_required) {
      out.push(banner("warn", "mdi:restart-alert", this._t("restart_required"), this._t("restart_required_hint")));
    }
    return out.join("");
  }

  _permitUntil(end) {
    if (!end) return "";
    const ts = end > 1e11 ? end : end * 1000;
    return this._t("until", { time: new Date(ts).toLocaleTimeString(this._lang, { hour: "2-digit", minute: "2-digit" }) });
  }

  _tabCount(tab) {
    const s = this._data?.stats;
    if (!s) return null;
    if (tab === "devices" && s.offline > 0) return { n: s.offline, cls: "" };
    if (tab === "battery" && s.low_battery > 0) return { n: s.low_battery, cls: "warn" };
    if (tab === "updates" && s.updates_available > 0) return { n: s.updates_available, cls: "info" };
    if (tab === "bridge" && this._data?.app?.update_available) return { n: "↑", cls: "warn" };
    return null;
  }

  _renderTabs(visible) {
    if (visible.length <= 1) return "";
    const cfg = this._config;
    return `<div class="tabs" role="tablist">${visible
      .map((tab) => {
        const meta = TAB_META[tab];
        const label = this._t(meta.label);
        const color = sanitizeColor(cfg[CATEGORY_ICON_COLOR_KEYS[tab]]);
        const iconStyle = color ? ` style="color: ${color};"` : "";
        const count = this._tabCount(tab);
        return `<button class="tab ${tab === this._tab ? "active" : ""}" role="tab" aria-selected="${tab === this._tab}"
            data-act="tab" data-tab="${tab}" title="${esc(label)}">
          <ha-icon icon="${meta.icon}"${iconStyle}></ha-icon>
          <span class="lbl">${esc(label)}</span>
          ${count ? `<span class="count ${count.cls}">${count.n}</span>` : ""}
        </button>`;
      })
      .join("")}</div>`;
  }

  _renderMain() {
    if (!this._data && !this._error) return `<div class="empty">${esc(this._t("connecting"))}</div>`;
    if (!this._data) return "";
    switch (this._tab) {
      case "groups":
        return this._renderGroups();
      case "bindings":
        return this._renderBindings();
      case "network":
        return this._renderNetworkTab();
      case "bridge":
        return this._renderBridge();
      case "statistics":
        return this._renderStatistics();
      default:
        return this._renderDeviceTab(this._tab);
    }
  }

  // ----------------------------------------------------------------- Geräte-Tabs
  get _search() {
    return (this._drafts.search || "").trim().toLowerCase();
  }

  _sortKey(tab) {
    if (this._sort[tab]) return this._sort[tab];
    if (tab === "devices") {
      const d = this._config.default_sort;
      return SORT_OPTIONS.some((o) => o.value === d) ? d : DEFAULT_SORT;
    }
    return TAB_DEFAULT_SORT[tab] || DEFAULT_SORT;
  }

  _sortValue(d, key) {
    switch (key) {
      case "name_asc":
      case "name_desc":
        return (d.name || "").toLowerCase();
      case "battery_asc":
        return d.battery;
      case "lqi_asc":
        return d.linkquality;
      case "last_seen_asc":
      case "last_seen_desc":
        return d.last_seen ? Date.parse(d.last_seen) || null : null;
      case "ota":
        return OTA_ORDER[d.ota.state] ?? 9;
      default:
        return null;
    }
  }

  // Alle Geräte inkl. der aus Zigbee2MQTT verschwundenen ("fehlt")
  _allDevices() {
    return [...(this._data?.devices ?? []), ...(this._data?.missing ?? [])];
  }

  _devices(tab) {
    let list = tab === "devices" ? this._allDevices() : [...(this._data?.devices ?? [])];
    if (tab === "battery") list = list.filter((d) => d.battery !== null && d.battery !== undefined);
    else if (tab === "updates") list = list.filter((d) => d.ota.capable);
    else if (tab === "bindings") list = list.filter((d) => d.bindings.length);

    if (tab === "devices") {
      if (this._filter === "missing") list = list.filter((d) => d.missing === true);
      else if (this._filter === "all" && !this._flt?.status) list = list.filter((d) => !d.missing || this._showMissingInAll());
      else if (this._filter !== "all") list = list.filter((d) => !d.missing);
      if (this._filter === "offline") list = list.filter((d) => this._isOffline(d));
      else if (this._filter === "stale") list = list.filter((d) => d.stale === true && !d.disabled);
      else if (this._filter === "disabled") list = list.filter((d) => d.disabled === true);
      else if (this._filter === "low") {
        const t = this._data.stats.low_battery_threshold;
        list = list.filter((d) => d.battery !== null && d.battery !== undefined && d.battery < t);
      } else if (this._filter === "updates") list = list.filter((d) => d.ota.state === "available");
    }

    if (FILTER_TABS.includes(tab)) list = this._applyFilters(list);

    const q = this._search;
    if (q) {
      list = list.filter((d) =>
        [d.name, d.vendor, d.model, d.ieee, d.description, d.comment, d.area, d.ha_device].some((v) => String(v || "").toLowerCase().includes(q))
      );
    }

    const key = this._sortKey(tab);
    const dir = key.endsWith("_desc") ? -1 : 1;
    return list.sort((a, b) => {
      const x = this._sortValue(a, key);
      const y = this._sortValue(b, key);
      if ((x === null || x === undefined) && (y === null || y === undefined)) return 0;
      if (x === null || x === undefined) return 1;
      if (y === null || y === undefined) return -1;
      return (x < y ? -1 : x > y ? 1 : 0) * dir;
    });
  }

  // Status wie der Statuspunkt: Z2M-Verfügbarkeit hat Vorrang, sonst aus "zuletzt gesehen" abgeleitet.
  // Deaktivierte Geräte (in Z2M abgeschaltet) sind nicht "offline" – sie werden getrennt geführt.
  _isOffline(d) {
    return !d.disabled && d.available === false && !d.ignore_offline;
  }

  // Fehlende Geräte erscheinen in der Liste "Alle" (ausgegraut), damit sie nicht untergehen
  _showMissingInAll() {
    return true;
  }

  _statusOf(d) {
    if (d.missing) return "missing";
    if (d.disabled) return "disabled";
    if (d.available === true) return "online";
    if (d.available === false) return d.ignore_offline ? "ignored" : d.lost ? "lost" : "offline";
    const ts = d.last_seen ? Date.parse(d.last_seen) : NaN;
    if (Number.isNaN(ts)) return "unknown";
    return Date.now() - ts <= STALE_AFTER_MS ? "online" : "offline";
  }

  _applyFilters(list) {
    const flt = this._flt || {};
    const active = FILTER_KEYS.filter((k) => flt[k]);
    if (!active.length) return list;
    const low = this._data?.stats?.low_battery_threshold ?? 20;
    const inGroup = new Set();
    for (const g of this._data?.groups || []) for (const m of g.members || []) inGroup.add(m.ieee);
    const now = Date.now();
    return list.filter((d) =>
      active.every((k) => {
        const v = flt[k];
        switch (k) {
          case "status":
            if (v === "stale") return d.stale === true && !d.disabled;
            if (v === "offline") return ["offline", "lost"].includes(this._statusOf(d));
            return this._statusOf(d) === v;
          case "power": {
            const bat = (d.battery !== null && d.battery !== undefined) || /battery/i.test(String(d.power_source || ""));
            if (v === "battery") return bat;
            if (v === "mains") return !bat;
            return d.battery !== null && d.battery !== undefined && d.battery < low;
          }
          case "signal": {
            const q = d.linkquality;
            if (q === null || q === undefined) return false;
            return v === "good" ? q >= 100 : v === "mid" ? q >= 50 && q < 100 : q < 50;
          }
          case "role":
            return d.type === v;
          case "firmware":
            return d.ota?.state === "available";
          case "seen": {
            const ts = d.last_seen ? Date.parse(d.last_seen) : NaN;
            const limit = (v === "24h" ? 24 : 24 * 7) * 3600 * 1000;
            return Number.isNaN(ts) || now - ts > limit;
          }
          case "membership":
            return !inGroup.has(d.ieee);
          case "vendor":
            return v === UNKNOWN_VENDOR ? !d.vendor : d.vendor === v;
          case "class":
            return (d.device_class || "other") === v;
          default:
            return true;
        }
      })
    );
  }

  _groupMode() {
    const g = this._groupBy ?? this._config.default_group_by;
    return GROUP_BY_OPTIONS.some((o) => o.value === g) ? g : "none";
  }

  _fltOptionLabel(key, value) {
    if (key === "vendor") return value === UNKNOWN_VENDOR ? this._t("group_unknown") : value;
    if (key === "class") return this._t(`cls_${value}`);
    const field = FILTER_FIELDS.find((f) => f.key === key);
    const opt = field?.options.find(([v]) => v === value);
    return opt ? this._t(opt[1]) : value;
  }

  _renderFilterPanel(tab) {
    if (!this._config.show_filters || !FILTER_TABS.includes(tab)) return "";
    const t = (k, v) => this._t(k, v);
    const active = FILTER_KEYS.filter((k) => this._flt[k]);
    const devices = this._allDevices();
    const select = (key, label, options) => `<label class="flt-field"><span>${esc(label)}</span>
        <select data-change="flt" data-flt="${key}" data-fk="flt:${key}"><option value="">${esc(t("flt_all"))}</option>${options
          .map(([v, l]) => `<option value="${esc(v)}" ${this._flt[key] === v ? "selected" : ""}>${esc(l)}</option>`)
          .join("")}</select></label>`;

    const vendors = [...new Set(devices.map((d) => d.vendor).filter(Boolean))].sort((a, b) => a.localeCompare(b, this._lang));
    const vendorOptions = vendors.map((v) => [v, v]);
    if (devices.some((d) => !d.vendor)) vendorOptions.push([UNKNOWN_VENDOR, t("group_unknown")]);
    const classOptions = DEVICE_CLASSES.filter((c) => devices.some((d) => (d.device_class || "other") === c)).map((c) => [c, t(`cls_${c}`)]);

    const fields = [
      ...FILTER_FIELDS.map((f) => select(f.key, t(f.label), f.options.map(([v, l]) => [v, t(l)]))),
      select("vendor", t("flt_vendor"), vendorOptions),
      select("class", t("flt_class"), classOptions),
    ].join("");
    const body = `<div class="flt-grid">${fields}</div>
      <div class="hint">${esc(t("flt_hint"))}</div>
      <div class="toolbar"><button class="btn small" data-act="flt_reset" ${active.length ? "" : "disabled"}>${esc(t("filter_reset"))}</button></div>`;
    return `<div class="filters-wrap">${this._accordion("f:filters", "mdi:filter-variant", t("filters"), body, {
      meta: active.length ? t("filter_active", { n: active.length }) : "",
    })}</div>`;
  }

  // Aktive Filter als kleine Chips (Tippen entfernt den Filter), auch bei eingeklapptem Filter-Bereich
  _renderActiveFilters(tab) {
    if (!FILTER_TABS.includes(tab)) return "";
    const active = FILTER_KEYS.filter((k) => this._flt[k]);
    if (!active.length) return "";
    const t = (k) => this._t(k);
    const labelKey = (k) => (k === "vendor" ? "flt_vendor" : k === "class" ? "flt_class" : FILTER_FIELDS.find((f) => f.key === k).label);
    return `<div class="chips fchips">${active
      .map(
        (k) =>
          `<button class="chip on" data-act="flt_clear" data-flt="${k}" title="${esc(t("filter_remove"))}">${esc(t(labelKey(k)))}: ${esc(
            this._fltOptionLabel(k, this._flt[k])
          )}<ha-icon icon="mdi:close"></ha-icon></button>`
      )
      .join("")}</div>`;
  }

  _renderStats() {
    const s = this._data.stats;
    if (!this._config.show_stats) return "";
    const chip = (id, n, label, color) =>
      `<button class="chip ${this._filter === id ? "on" : ""}" data-act="chip" data-chip="${id}"
         style="--c:${n > 0 && color ? color : "var(--primary-text-color, #212121)"}"><b>${n}</b>${esc(label)}</button>`;
    return `<div class="chips">
      ${chip("all", s.total, this._t("chip_devices"), "")}
      ${chip("offline", s.offline, this._t("chip_offline"), "var(--zmm-color-error)")}
      ${(s.stale || this._filter === "stale") ? chip("stale", s.stale || 0, this._t("chip_stale"), "var(--zmm-color-warning)") : ""}
      ${chip("low", s.low_battery, this._t("chip_low_battery"), "var(--zmm-color-warning)")}
      ${chip("updates", s.updates_available, this._t("chip_updates"), "var(--zmm-color-info)")}
      ${(s.missing || this._filter === "missing") ? chip("missing", s.missing || 0, this._t("chip_missing"), "var(--zmm-color-warning)") : ""}
      ${(s.disabled || this._filter === "disabled") ? chip("disabled", s.disabled || 0, this._t("chip_disabled"), "") : ""}
    </div>`;
  }

  _renderFilterBar(tab, withSort = true) {
    const cfg = this._config;
    const canGroup = Boolean(cfg.show_group_by) && withSort && FILTER_TABS.includes(tab);
    if (!cfg.show_search && !(cfg.show_filter_bar && withSort) && !canGroup) return "";
    const search = cfg.show_search
      ? `<label class="filter-bar-field grow"><ha-icon icon="mdi:magnify" style="--mdc-icon-size:18px"></ha-icon>
           <input type="search" data-draft="search" data-fk="search" data-rerender="1"
             placeholder="${esc(this._t("search"))}" value="${esc(this._drafts.search || "")}" /></label>`
      : "";
    const sort = cfg.show_filter_bar && withSort
      ? `<label class="filter-bar-field">${esc(this._t("sort"))}
           <select data-change="sort" data-tab="${tab}" data-fk="sort">${SORT_OPTIONS.map(
             (o) => `<option value="${o.value}" ${o.value === this._sortKey(tab) ? "selected" : ""}>${esc(this._t(o.label))}</option>`
           ).join("")}</select></label>`
      : "";
    const mode = this._groupMode();
    const group = canGroup
      ? `<label class="filter-bar-field">${esc(this._t("group_by"))}
           <select data-change="group_by" data-fk="group_by">${GROUP_BY_OPTIONS.map(
             (o) => `<option value="${o.value}" ${o.value === mode ? "selected" : ""}>${esc(this._t(o.label))}</option>`
           ).join("")}</select></label>`
      : "";
    const expand =
      canGroup && mode !== "none"
        ? `<span class="filter-bar-field"><button class="btn icon" data-act="grp_all" data-value="1" title="${esc(this._t("expand_all"))}" aria-label="${esc(this._t("expand_all"))}"><ha-icon icon="mdi:unfold-more-horizontal"></ha-icon></button>
             <button class="btn icon" data-act="grp_all" data-value="0" title="${esc(this._t("collapse_all"))}" aria-label="${esc(this._t("collapse_all"))}"><ha-icon icon="mdi:unfold-less-horizontal"></ha-icon></button></span>`
        : "";
    return `<div class="filter-bar">${search}${sort}${group}${expand}</div>`;
  }

  _relTime(iso) {
    if (!iso) return this._t("never");
    const ts = Date.parse(iso);
    if (Number.isNaN(ts)) return esc(iso);
    const diff = (ts - Date.now()) / 1000;
    const abs = Math.abs(diff);
    const rtf = new Intl.RelativeTimeFormat(this._lang, { numeric: "auto" });
    if (abs < 60) return rtf.format(Math.round(diff), "second");
    if (abs < 3600) return rtf.format(Math.round(diff / 60), "minute");
    if (abs < 86400) return rtf.format(Math.round(diff / 3600), "hour");
    return rtf.format(Math.round(diff / 86400), "day");
  }

  _batteryColor(b) {
    const s = this._data?.stats;
    if (b < (s?.critical_battery_threshold ?? 10)) return "var(--zmm-color-error)";
    if (b < (s?.low_battery_threshold ?? 20)) return "var(--zmm-color-warning)";
    return "var(--zmm-color-success)";
  }

  _lqiColor(q) {
    if (q < 50) return "var(--zmm-color-error)";
    if (q < 100) return "var(--zmm-color-warning)";
    return "var(--zmm-color-success)";
  }

  _batteryBar(b) {
    const v = clamp(b, 0, 100);
    return `<span class="bar"><span style="width:${v}%;background:${this._batteryColor(v)}"></span></span>${Math.round(v)} %`;
  }

  _otaPill(ota) {
    const label =
      { available: "ota_available", updating: "ota_updating", scheduled: "ota_scheduled", idle: "ota_idle" }[ota.state] ||
      "ota_unknown";
    const color = {
      available: "var(--zmm-color-info)",
      updating: "var(--zmm-color-warning)",
      scheduled: "var(--zmm-color-warning)",
      idle: "var(--zmm-color-success)",
    }[ota.state];
    const extra = ota.state === "updating" && ota.progress !== null && ota.progress !== undefined ? ` ${Math.round(ota.progress)} %` : "";
    return `<span class="pill" ${color ? `style="--c:${color}"` : ""}>${esc(this._t(label))}${extra}</span>`;
  }

  _deviceIcon(d, tab) {
    if (tab === "battery") return batteryIcon(d.battery);
    if (tab === "updates") {
      return { available: "mdi:update", updating: "mdi:progress-upload", scheduled: "mdi:clock-outline" }[d.ota.state] || "mdi:check-circle-outline";
    }
    return DEVICE_ICON[d.type] || "mdi:zigbee";
  }

  _deviceImage(d, cls = "dev-img") {
    if (this._config.show_images === false) return "";
    const own = d.custom_image ? this._thumbs?.[d.ieee] : "";
    if (own && SAFE_IMG_RE.test(own)) return `<img class="${cls}" src="${own}" alt="" decoding="async" />`;
    const url = deviceImageUrl(d);
    if (!url || this._imgFailed?.has(url)) return "";
    return `<img class="${cls}" src="${esc(url)}" alt="" loading="lazy" decoding="async" referrerpolicy="no-referrer" />`;
  }

  // Statuspunkt: Z2M-Verfügbarkeit hat Vorrang; sonst aus "zuletzt gesehen" abgeleitet.
  _statusDot(d) {
    const t = (k, v) => this._t(k, v);
    let cls = "";
    let tip = t("status_unknown");
    if (d.missing) {
      cls = "missing";
      tip = t("status_missing");
    } else if (d.disabled) {
      cls = "";
      tip = t("status_disabled");
    } else if (d.available === true) {
      cls = d.stale ? "stale" : "on";
      tip = d.stale ? t("status_silent", { t: this._relTime(d.last_seen) }) : t("status_online");
    } else if (d.available === false) {
      cls = d.ignore_offline ? "ignored" : "off";
      tip = d.ignore_offline
        ? t("status_ignored")
        : d.lost
          ? t("status_lost", { t: this._relTime(d.last_seen), d: this._data?.stats?.lost_days ?? "" })
          : t("status_offline");
    } else if (d.last_seen) {
      const ts = Date.parse(d.last_seen);
      if (!Number.isNaN(ts)) {
        const rel = this._relTime(d.last_seen);
        cls = Date.now() - ts <= STALE_AFTER_MS ? "seen" : "stale";
        tip = t(cls === "seen" ? "status_seen" : "status_stale", { t: rel });
      }
    }
    return `<span class="dot ${cls}" title="${esc(tip)}"></span>`;
  }

  _deviceRow(d, tab) {
    const cfg = this._config;
    const color = this._rowIconColor(tab);
    const iconStyle = color ? ` style="color: ${color};"` : "";
    const dot = tab === "devices" || tab === "bindings" ? this._statusDot(d) : "";
    const img = this._deviceImage(d);

    let secondary = "";
    let extra = "";
    if (tab === "battery") {
      secondary = [d.voltage !== null && d.voltage !== undefined ? `${d.voltage} mV` : "", d.model || ""].filter(Boolean).map((v) => `<span>${esc(v)}</span>`).join("");
      extra = `<span>${this._batteryBar(d.battery)}</span><span class="optional">${esc(this._relTime(d.last_seen))}</span>`;
    } else if (tab === "updates") {
      secondary = `<span>${esc(d.ota.installed ?? "–")} → ${esc(d.ota.latest ?? "–")}</span>`;
      const install =
        d.ota.state === "available" && !this._readOnly
          ? `<button class="btn small" data-act="ota_update" data-confirm="ota_update:${esc(d.ieee)}" data-ieee="${esc(d.ieee)}">${esc(this._confirmLabel(`ota_update:${d.ieee}`, this._t("install")))}</button>`
          : "";
      extra = `<span>${this._otaPill(d.ota)}</span>${install}`;
    } else {
      secondary = [
        cfg.show_model ? d.model : "",
        cfg.show_vendor ? d.vendor : "",
        cfg.show_ieee ? d.ieee : "",
        cfg.show_area ? d.area : "",
      ].filter(Boolean).map((v) => `<span>${esc(v)}</span>`).join("");
      const lqi =
        cfg.show_lqi && d.linkquality !== null && d.linkquality !== undefined
          ? `<span class="pill" style="--c:${this._lqiColor(d.linkquality)}">${esc(d.linkquality)}</span>`
          : "";
      const bat = cfg.show_battery_value && d.battery !== null && d.battery !== undefined ? `<span>${this._batteryBar(d.battery)}</span>` : "";
      const seen = cfg.show_last_seen
        ? `<span class="optional"${d.stale ? ' style="color:var(--zmm-color-warning)"' : ""}>${esc(this._relTime(d.last_seen))}</span>`
        : "";
      extra = `${lqi}${bat}${seen}`;
    }

    const badges = [
      d.missing ? `<span class="badge" style="--c:var(--zmm-color-warning)">${esc(this._t("missing_badge"))}</span>` : "",
      this._isOffline(d) ? `<span class="badge" style="--c:var(--zmm-color-error)">${esc(this._t(d.lost ? "lost_badge" : "offline"))}</span>` : "",
      d.stale && !d.disabled ? `<span class="badge" style="--c:var(--zmm-color-warning)">${esc(this._t("stale_badge"))}</span>` : "",
      d.interviewing ? `<span class="badge" style="--c:var(--zmm-color-warning)">${esc(this._t("interviewing"))}</span>` : "",
      d.disabled ? `<span class="badge">${esc(this._t("disabled"))}</span>` : "",
      d.ignore_offline && d.available === false ? `<span class="badge">${esc(this._t("ignored_badge"))}</span>` : "",
    ].join("");

    return `<div class="row clickable${d.missing ? " missing" : ""}" tabindex="0" role="button" data-act="open" data-ieee="${esc(d.ieee)}">
      <span class="row-icon${img ? " has-image" : ""}"${iconStyle}>${img}<ha-icon icon="${this._deviceIcon(d, tab)}"${img ? " hidden" : ""}></ha-icon>${dot}</span>
      <div class="row-main">
        <div class="row-primary"><span class="row-name">${esc(d.name)}</span>${badges}</div>
        <div class="row-secondary">${secondary}</div>
        ${cfg.show_description !== false && d.comment ? `<div class="row-secondary row-comment"><span>${esc(d.comment)}</span></div>` : ""}
      </div>
      <div class="row-extra">${extra}</div>
    </div>`;
  }

  _limited(list) {
    const max = Number(this._config.max_rows) || 0;
    if (!max || this._expanded || list.length <= max) return { shown: list, hidden: 0 };
    return { shown: list.slice(0, max), hidden: list.length - max };
  }

  _renderRowList(tab, list) {
    if (!list.length) {
      return `<div class="empty">${esc(this._allDevices().length ? this._t("no_results") : this._t("no_data"))}</div>`;
    }
    const mode = FILTER_TABS.includes(tab) ? this._groupMode() : "none";
    if (mode !== "none") return `${this._rowsClass() === "rows" ? "" : this._expLine("list_columns")}${this._renderGrouped(tab, list, mode)}`;
    const { shown, hidden } = this._limited(list);
    const cls = this._rowsClass();
    return `${cls === "rows" ? "" : this._expLine("list_columns")}<div class="${cls}">${shown.map((d) => this._deviceRow(d, tab)).join("")}</div>${
      hidden
        ? `<div class="more"><button class="btn" data-act="more">${esc(this._t("show_more", { n: hidden }))}</button></div>`
        : ""
    }`;
  }

  // Gruppierte Liste: je Hersteller bzw. Geräteklasse ein Akkordeon (max_rows gilt hier nicht)
  _renderGrouped(tab, list, mode) {
    const buckets = new Map();
    for (const d of list) {
      const k = mode === "vendor" ? d.vendor || "" : mode === "area" ? d.area || "" : d.device_class || "other";
      if (!buckets.has(k)) buckets.set(k, []);
      buckets.get(k).push(d);
    }
    const keys = [...buckets.keys()];
    if (mode === "class") {
      const rank = (c) => (DEVICE_CLASSES.includes(c) ? DEVICE_CLASSES.indexOf(c) : DEVICE_CLASSES.length);
      keys.sort((a, b) => rank(a) - rank(b));
    } else {
      keys.sort((a, b) => (a === "" ? 1 : b === "" ? -1 : a.localeCompare(b, this._lang)));
    }
    const openByDefault = keys.length <= 3 || this._search !== "";
    this._groupKeys = [];
    const html = keys
      .map((k) => {
        const items = buckets.get(k);
        const off = items.filter((d) => this._isOffline(d)).length;
        const meta = off ? `${items.length} · ${off} ${this._t("offline")}` : String(items.length);
        const label = mode === "vendor" ? k || this._t("group_unknown") : mode === "area" ? k || this._t("group_no_area") : this._t(`cls_${k}`);
        const icon = mode === "vendor" ? "mdi:factory" : mode === "area" ? "mdi:floor-plan" : CLASS_ICON[k] || CLASS_ICON.other;
        const key = `g:${tab}:${mode}:${k}`;
        this._groupKeys.push(key);
        return this._accordion(key, icon, label, `<div class="${this._rowsClass()}">${items.map((d) => this._deviceRow(d, tab)).join("")}</div>`, {
          meta,
          open: openByDefault,
        });
      })
      .join("");
    return `<div class="group-list">${html}</div>`;
  }

  // ----------------------------------------------------------------- Netzwerk und Links
  // Ziel des Knopfes "Netzwerk": 1. network_url der Karte, 2. Adresse der Integration (Option oder
  // Z2M-Konfiguration), 3. die Zigbee2MQTT-App in der Seitenleiste (Supervisor-Ingress-Panel).
  _networkTarget() {
    const own = safeLink(this._config.network_url);
    if (own) return own;
    const fromBackend = safeLink(this._data?.bridge?.network_url);
    if (fromBackend) return fromBackend;
    const panels = this._hass?.panels || {};
    for (const [path, panel] of Object.entries(panels)) {
      if (path === "zigbee2mqtt-manager" || !panel?.config?.ingress) continue;
      if (`${path} ${panel.title || ""}`.toLowerCase().includes("zigbee2mqtt")) return safeLink(`/${path}`);
    }
    return "";
  }

  _networkButton(cls = "btn") {
    if (this._config.show_network_link === false || !this._networkTarget()) return "";
    return `<button class="${cls}" data-act="open_network" title="${esc(this._t("network_open"))}"><ha-icon icon="mdi:graph-outline"></ha-icon>${esc(this._t("network"))}</button>`;
  }

  // Kategorie "Netzwerk": oben die Karte (Coordinator, Router, Endgeräte als Wolken), darunter je
  // Router ein Akkordeon mit seinen Verbindungen. Daten: topology aus der Integration (networkmap).
  _renderNetworkTab() {
    const t = (k, v) => this._t(k, v);
    const net = this._data?.network || {};
    const topo = net.topology;
    const ro = this._readOnly;
    const target = this._networkTarget();
    let status = "";
    if (net.loading) {
      status = `<span class="pill" style="--c:var(--zmm-color-warning)">${esc(t("net_loading", { t: this._relTime(net.loading_since) }))}</span>`;
    } else if (net.error) {
      status = `<span class="pill" style="--c:var(--zmm-color-error)">${esc(t(net.error === "timeout" ? "net_error_timeout" : "net_error_failed"))}</span>`;
    } else if (net.updated_at) {
      status = `<span class="hint">${esc(t("net_updated", { t: this._relTime(net.updated_at) }))}</span>`;
    }
    let refresh = "";
    if (!ro) {
      refresh = net.loading
        ? `<button class="btn" disabled><ha-icon icon="mdi:timer-sand"></ha-icon>${esc(t("net_refresh"))}</button>`
        : this._confirmButton("net_refresh", "network_refresh", "", t("net_refresh"), "btn primary");
    }
    const nativeBtn = target
      ? `<button class="btn" data-act="open_network" title="${esc(t("network_open"))}"><ha-icon icon="mdi:open-in-new"></ha-icon>${esc(t("net_native"))}</button>`
      : "";
    const toolbar = `<div class="toolbar">${refresh}${nativeBtn}<span class="spacer"></span>${status}</div>`;
    if (!topo || !topo.hubs?.length) {
      return `<div class="settings-view nm-view">${toolbar}<div class="hint">${esc(t("net_none"))}</div><div class="hint">${esc(t("net_refresh_hint"))}</div></div>`;
    }
    const summary = t("net_summary", { routers: topo.routers, clients: topo.clients, links: topo.links });
    return `<div class="settings-view nm-view">${toolbar}
      ${this._expLine("network_parents")}
      ${this._networkZoomBar()}
      ${this._networkSvg(topo)}
      <div class="hint">${esc(summary)}</div>
      <div class="hint">${esc(t("net_intro"))}</div>
      ${!ro ? `<div class="hint">${esc(t("net_refresh_hint"))}</div>` : ""}
      ${this._networkLists(topo)}</div>`;
  }

  // --- Zoom der Netzwerkzeichnung: Zoombalken, Knöpfe, Mausrad (Strg) und Zwei-Finger-Geste ---
  _netZoomValue() {
    if (this._netZoom === undefined) {
      let z = 1;
      try {
        const stored = parseFloat(window.localStorage.getItem(NET_ZOOM_KEY));
        if (Number.isFinite(stored)) z = stored;
      } catch (_e) {
        /* Speicher nicht verfügbar */
      }
      this._netZoom = Math.min(NET_ZOOM_MAX, Math.max(NET_ZOOM_MIN, z));
    }
    return this._netZoom;
  }

  _networkZoomBar() {
    const t = (k, v) => this._t(k, v);
    const z = this._netZoomValue();
    return `<div class="nm-zoom" role="group" aria-label="${esc(t("net_zoom_label"))}">
      <button class="btn small" data-act="net_zoom_out" title="${esc(t("net_zoom_out"))}" aria-label="${esc(t("net_zoom_out"))}"><ha-icon icon="mdi:magnify-minus-outline"></ha-icon></button>
      <input type="range" data-nmzoom min="${Math.round(NET_ZOOM_MIN * 100)}" max="${Math.round(NET_ZOOM_MAX * 100)}" step="5" value="${Math.round(z * 100)}" aria-label="${esc(t("net_zoom_label"))}">
      <button class="btn small" data-act="net_zoom_in" title="${esc(t("net_zoom_in"))}" aria-label="${esc(t("net_zoom_in"))}"><ha-icon icon="mdi:magnify-plus-outline"></ha-icon></button>
      <span class="nm-zoomval" data-nmzoomval>${Math.round(z * 100)} %</span>
      <button class="btn small" data-act="net_zoom_fit" title="${esc(t("net_zoom_fit"))}"><ha-icon icon="mdi:fit-to-page-outline"></ha-icon>${esc(t("net_zoom_fit"))}</button>
      <button class="btn small" data-act="net_zoom_reset" title="${esc(t("net_zoom_reset"))}">100 %</button>
    </div><div class="hint nm-zoomhint">${esc(t("net_zoom_hint"))}</div>`;
  }

  // Zoom setzen, ohne neu zu zeichnen (Bedienung bleibt flüssig). anchorX = Bildschirmposition (clientX),
  // die beim Zoomen an derselben Stelle bleiben soll.
  _setNetZoom(value, anchorX, anchorY) {
    const z = Math.min(NET_ZOOM_MAX, Math.max(NET_ZOOM_MIN, Number(value) || 1));
    const root = this.shadowRoot;
    const svg = root.querySelector(".nm-svg");
    const wrap = root.querySelector(".nm-wrap");
    const old = this._netZoomValue();
    this._netZoom = z;
    if (svg) {
      const vbw = svg.viewBox.baseVal.width;
      let focus = null;
      if (wrap) {
        const rect = wrap.getBoundingClientRect();
        const ax = anchorX === undefined ? rect.left + wrap.clientWidth / 2 : anchorX;
        const ay = anchorY === undefined ? rect.top + wrap.clientHeight / 2 : anchorY;
        focus = {
          off: ax - rect.left,
          content: (wrap.scrollLeft + ax - rect.left) / old,
          offY: ay - rect.top,
          contentY: (wrap.scrollTop + ay - rect.top) / old,
        };
      }
      svg.style.width = `${Math.round(vbw * z)}px`;
      if (wrap && focus) {
        wrap.scrollLeft = Math.max(0, focus.content * z - focus.off);
        wrap.scrollTop = Math.max(0, focus.contentY * z - focus.offY);
      }
    }
    const slider = root.querySelector("[data-nmzoom]");
    if (slider) slider.value = String(Math.round(z * 100));
    const label = root.querySelector("[data-nmzoomval]");
    if (label) label.textContent = `${Math.round(z * 100)} %`;
    try {
      window.localStorage.setItem(NET_ZOOM_KEY, String(z));
    } catch (_e) {
      /* Speicher nicht verfügbar */
    }
  }

  _netZoomFit() {
    const svg = this.shadowRoot.querySelector(".nm-svg");
    const wrap = this.shadowRoot.querySelector(".nm-wrap");
    if (!svg || !wrap) return;
    this._setNetZoom((wrap.clientWidth - 6) / svg.viewBox.baseVal.width, wrap.getBoundingClientRect().left);
    wrap.scrollLeft = 0;
    wrap.scrollTop = 0;
  }

  // Zwei-Finger-Geste (Smartphone) und Strg + Mausrad (Desktop) auf der Zeichnung
  _bindNetZoomGestures(root) {
    let pinch = null;
    const dist = (a, b) => Math.hypot(a.clientX - b.clientX, a.clientY - b.clientY);
    root.addEventListener(
      "touchstart",
      (e) => {
        if (e.touches.length !== 2 || !e.target.closest?.(".nm-wrap")) return;
        pinch = { d0: dist(e.touches[0], e.touches[1]), z0: this._netZoomValue() };
      },
      { passive: true }
    );
    root.addEventListener(
      "touchmove",
      (e) => {
        if (!pinch || e.touches.length !== 2) return;
        e.preventDefault();
        const d = dist(e.touches[0], e.touches[1]);
        if (pinch.d0 > 0) this._setNetZoom(pinch.z0 * (d / pinch.d0), (e.touches[0].clientX + e.touches[1].clientX) / 2, (e.touches[0].clientY + e.touches[1].clientY) / 2);
      },
      { passive: false }
    );
    const end = (e) => {
      if (pinch && e.touches.length < 2) pinch = null;
    };
    root.addEventListener("touchend", end, { passive: true });
    root.addEventListener("touchcancel", end, { passive: true });
    root.addEventListener(
      "wheel",
      (e) => {
        if (!(e.ctrlKey || e.metaKey) || !e.target.closest?.(".nm-wrap")) return;
        e.preventDefault();
        this._setNetZoom(this._netZoomValue() * (e.deltaY < 0 ? 1.1 : 1 / 1.1), e.clientX, e.clientY);
      },
      { passive: false }
    );

    // Mit gedrückter linker Maustaste die Zeichnung in alle Richtungen verschieben (nur Maus;
    // Touch scrollt nativ). Erst ab 4 px Bewegung gilt es als Ziehen, ein einfacher Klick auf
    // einen Router öffnet weiter das Popup. Nach dem Ziehen wird der Klick unterdrückt.
    let drag = null;
    const endDrag = (e) => {
      if (!drag || (e && e.pointerId !== undefined && e.pointerId !== drag.id)) return;
      if (drag.moved) {
        this._netDragEndedAt = Date.now();
        drag.wrap.classList.remove("nm-dragging");
        try {
          drag.wrap.releasePointerCapture(drag.id);
        } catch (_e) {
          /* schon freigegeben */
        }
      }
      drag = null;
    };
    root.addEventListener("pointerdown", (e) => {
      if (e.pointerType !== "mouse" || e.button !== 0) return;
      const wrap = e.target.closest?.(".nm-wrap");
      if (!wrap) return;
      drag = { wrap, id: e.pointerId, x: e.clientX, y: e.clientY, sl: wrap.scrollLeft, st: wrap.scrollTop, moved: false };
    });
    root.addEventListener("pointermove", (e) => {
      if (!drag || e.pointerId !== drag.id) return;
      if (e.buttons === 0) return endDrag(e);
      const dx = e.clientX - drag.x;
      const dy = e.clientY - drag.y;
      if (!drag.moved) {
        if (Math.hypot(dx, dy) < 4) return;
        drag.moved = true;
        drag.wrap.classList.add("nm-dragging");
        try {
          drag.wrap.setPointerCapture(drag.id);
        } catch (_e) {
          /* ohne Pointer-Capture: Ziehen funktioniert weiter, solange die Maus über der Karte bleibt */
        }
      }
      drag.wrap.scrollLeft = drag.sl - dx;
      drag.wrap.scrollTop = drag.st - dy;
      e.preventDefault();
    });
    root.addEventListener("pointerup", endDrag);
    root.addEventListener("pointercancel", endDrag);
    root.addEventListener(
      "click",
      (e) => {
        if (Date.now() - (this._netDragEndedAt || 0) < 80) {
          e.stopPropagation();
          e.preventDefault();
        }
      },
      true
    );
  }

  _networkDevice(ieee) {
    return this._allDevices().find((x) => String(x.ieee || "").toLowerCase() === String(ieee || "").toLowerCase()) || null;
  }

  // Zeichnung: eine Spalte je Ebene (Coordinator links), Unterbäume untereinander, Endgeräte als Wolke
  _networkSvg(topo) {
    const t = (k, v) => this._t(k, v);
    const hubs = topo.hubs;
    const byId = new Map(hubs.map((h) => [h.ieee, h]));
    const children = new Map(hubs.map((h) => [h.ieee, []]));
    const roots = [];
    for (const h of hubs) {
      if (h.parent && h.parent !== h.ieee && byId.has(h.parent)) children.get(h.parent).push(h);
      else roots.push(h);
    }
    const HUB_W = 196, HUB_H = 52, CL_W = 128, CL_H = 34, GAP = 14, COL = 276, SIDE = 16, LEAF = 16;
    const hasKids = (h) => children.get(h.ieee).length > 0;
    const cloudBelow = (h) => h.clients.length > 0 && hasKids(h);
    const blockH = (h) => HUB_H + (cloudBelow(h) ? 10 + CL_H : 0) + GAP;
    const sub = new Map();
    const seen = new Set();
    const measure = (h) => {
      seen.add(h.ieee);
      let kids = 0;
      for (const k of children.get(h.ieee)) kids += measure(k);
      const v = Math.max(blockH(h), kids);
      sub.set(h.ieee, v);
      return v;
    };
    let total = 0;
    for (const r of roots) total += measure(r);
    const pos = new Map();
    let maxDepth = 0;
    let leafCloud = false;
    const place = (h, top, depth) => {
      pos.set(h.ieee, { x: SIDE + HUB_W / 2 + depth * COL, top });
      maxDepth = Math.max(maxDepth, depth);
      if (h.clients.length && !hasKids(h)) leafCloud = true;
      let y = top;
      for (const k of children.get(h.ieee)) {
        place(k, y, depth + 1);
        y += sub.get(k.ieee);
      }
    };
    let y0 = 8;
    for (const r of roots) {
      place(r, y0, 0);
      y0 += sub.get(r.ieee);
    }
    const width = SIDE * 2 + HUB_W + maxDepth * COL + (leafCloud ? LEAF + CL_W : 0);
    const height = Math.max(total, 60) + 16;

    const lqiText = (v) => (v == null ? "" : String(v));
    const node = (cx, top, w, h, icon, lines, cls, attrs = "", label = "") => {
      const textX = w > 130 ? 38 : 28;
      const avail = w - textX - 6;
      const ys = lines.length > 1 && lines[1] ? [h / 2 - 3, h / 2 + 13] : [h / 2 + 5];
      const text = lines
        .filter((l) => l)
        .map((line, i) => `<text x="${textX}" y="${ys[i]}" class="${i === 0 ? "nm-t" : "nm-s"}">${esc(String(line).slice(0, Math.floor(avail / (i === 0 ? 7.2 : 5.9))))}</text>`)
        .join("");
      const ico = w > 130 ? 24 : 18;
      return `<g class="nm-node ${cls}${attrs ? " link" : ""}" transform="translate(${cx - w / 2} ${top})"${
        attrs ? ` role="button" tabindex="0" ${attrs} aria-label="${esc(label)}"` : ""
      }><title>${esc(label || lines[0] || "")}</title>
        <rect width="${w}" height="${h}" rx="12"/>
        <foreignObject x="${w > 130 ? 8 : 6}" y="${(h - ico) / 2}" width="${ico}" height="${ico}"><ha-icon icon="${icon}" xmlns="http://www.w3.org/1999/xhtml"></ha-icon></foreignObject>
        ${text}</g>`;
    };

    let edges = "";
    let nodes = "";
    for (const h of hubs) {
      const p = pos.get(h.ieee);
      if (!p) continue;
      const cy = p.top + HUB_H / 2;
      const dev = this._networkDevice(h.ieee);
      const offline = dev ? this._isOffline(dev) : false;
      for (const k of children.get(h.ieee)) {
        const kp = pos.get(k.ieee);
        if (!kp) continue;
        const ky = kp.top + HUB_H / 2;
        const x1 = p.x + HUB_W / 2;
        const x2 = kp.x - HUB_W / 2;
        const mid = (x1 + x2) / 2;
        edges += `<path class="nm-edge${k.orphan ? " nm-orphan" : ""}" d="M${x1} ${cy} H ${mid} V ${ky} H ${x2}"/>`;
        if (k.lqi != null) edges += `<text class="nm-lbl" x="${x2 - 4}" y="${ky - 5}" text-anchor="end">${esc(lqiText(k.lqi))}</text>`;
      }
      if (h.clients.length) {
        const label = t("net_show_tip", { name: h.name });
        const title = t("net_cloud", { n: h.clients.length });
        if (cloudBelow(h)) {
          const cTop = p.top + HUB_H + 10;
          edges += `<path class="nm-edge nm-dash" d="M${p.x} ${p.top + HUB_H} V ${cTop}"/>`;
          nodes += node(p.x, cTop, CL_W, CL_H, "mdi:devices", [title], "cl", `data-act="net_open" data-net="${esc(h.ieee)}"`, label);
        } else {
          const cx = p.x + HUB_W / 2 + LEAF + CL_W / 2;
          edges += `<path class="nm-edge nm-dash" d="M${p.x + HUB_W / 2} ${cy} H ${cx - CL_W / 2}"/>`;
          nodes += node(cx, cy - CL_H / 2, CL_W, CL_H, "mdi:devices", [title], "cl", `data-act="net_open" data-net="${esc(h.ieee)}"`, label);
        }
      }
      const isCoord = h.type === "Coordinator";
      const typeLabel = isCoord ? t("net_coordinator") : t("net_router");
      const attrs = dev && !dev.missing ? `data-act="open" data-ieee="${esc(h.ieee)}"` : `data-act="net_open" data-net="${esc(h.ieee)}"`;
      nodes += node(
        p.x,
        p.top,
        HUB_W,
        HUB_H,
        isCoord ? "mdi:access-point-network" : offline ? "mdi:router-network-wireless" : "mdi:router-wireless",
        [h.name, `${typeLabel} · ${h.clients.length}`],
        `${isCoord ? "coord" : "rt"}${offline ? " off" : ""}`,
        attrs,
        t("net_open_tip", { name: h.name })
      );
    }
    const zoom = this._netZoomValue();
    return `<div class="nm-wrap"><svg class="nm-svg" style="width:${Math.round(width * zoom)}px" viewBox="0 0 ${width} ${height}" role="img" aria-label="${esc(t("net_map_label"))}">${edges}${nodes}</svg></div>`;
  }

  // Tabellen unter der Zeichnung: je Coordinator/Router ein Akkordeon mit seinen Verbindungen
  _networkLists(topo) {
    const t = (k, v) => this._t(k, v);
    const lqi = (v) => (v == null ? "" : `<span class="pill" style="--c:${this._lqiColor(v)}" title="${esc(t("net_lqi"))}">${esc(v)}</span>`);
    const row = (ieee, name, right) => {
      const dev = this._networkDevice(ieee);
      const open = dev && !dev.missing;
      const dot = dev ? this._statusDot(dev) : "";
      return `<div class="nm-row${open ? "" : " plain"}"${open ? ` role="button" tabindex="0" data-act="open" data-ieee="${esc(ieee)}"` : ""}>
        <span class="row-icon nm-dot">${dot}</span><span class="nm-name">${esc(name)}</span>${right}${open ? '<ha-icon icon="mdi:chevron-right"></ha-icon>' : ""}</div>`;
    };
    const relLabel = (r) => (r ? t(`net_rel_${r}`) : "");
    const parts = topo.hubs.map((h, idx) => {
      const isCoord = h.type === "Coordinator";
      let body = "";
      if (h.orphan) body += `<div class="hint warn">${esc(t("net_orphan"))}</div>`;
      if (!isCoord && h.parent && !h.orphan) {
        const pname = (id) => topo.hubs.find((x) => x.ieee === id)?.name || id;
        if (h.parent_source === "reported") {
          body += `<div class="hint">${esc(t("net_parent_reported", { name: pname(h.parent) }))}</div>`;
          if (h.path_parent && h.path_parent !== h.parent) body += `<div class="hint">${esc(t("net_parent_path", { name: pname(h.path_parent) }))}</div>`;
        } else {
          body += `<div class="hint">${esc(t("net_parent_estimated", { name: pname(h.parent) }))}</div>`;
        }
      }
      if (h.neighbors.length) {
        body += `<div class="nm-sub">${esc(t("net_links_routers"))}</div>${h.neighbors
          .map((n) => row(n.ieee, n.name, `${n.rel ? `<span class="hint nm-rel">${esc(relLabel(n.rel))}</span>` : ""}${lqi(n.lqi)}`))
          .join("")}`;
      }
      if (h.clients.length) {
        body += `<div class="nm-sub">${esc(t("net_end_devices"))} (${h.clients.length})</div>${h.clients
          .map((c) => row(c.ieee, c.name, lqi(c.lqi)))
          .join("")}`;
      }
      if (!body) body = `<div class="hint">${esc(t("net_no_links"))}</div>`;
      const meta = `${h.clients.length ? t("net_cloud", { n: h.clients.length }) : ""}`;
      return this._accordion(`net:${h.ieee}`, isCoord ? "mdi:access-point-network" : "mdi:router-wireless", h.name, body, { meta, open: idx === 0 });
    });
    if (topo.unassigned?.length) {
      const body = `<div class="hint">${esc(t("net_unassigned_hint"))}</div>${topo.unassigned.map((c) => row(c.ieee, c.name, "")).join("")}`;
      parts.push(this._accordion("net:_unassigned", "mdi:help-network-outline", t("net_unassigned"), body, { meta: String(topo.unassigned.length) }));
    }
    return parts.join("");
  }

  _navigate(path) {
    const target = safeLink(path);
    if (!target) return;
    this._closePopup();
    if (/^https?:\/\//i.test(target)) {
      window.open(target, "_blank", "noopener,noreferrer");
      return;
    }
    history.pushState(null, "", target);
    window.dispatchEvent(new CustomEvent("location-changed", { detail: { replace: false } }));
  }

  _openEntity(entityId) {
    if (!/^[a-z0-9_]+\.[a-z0-9_]+$/i.test(String(entityId || ""))) return;
    this.dispatchEvent(new CustomEvent("hass-more-info", { bubbles: true, composed: true, detail: { entityId } }));
  }

  _renderDeviceTab(tab) {
    let toolbar = "";
    if (tab === "devices") {
      const network = this._networkButton();
      let pairing = "";
      if (!this._readOnly && this._config.show_pairing) {
        const pj = this._data.bridge.permit_join;
        pairing = `<button class="btn" data-act="pair" data-value="${pj ? 0 : 1}"><ha-icon icon="mdi:link-plus"></ha-icon>${esc(this._t(pj ? "pairing_stop" : "pairing_start"))}</button>`;
      }
      if (network || pairing) toolbar = `<div class="toolbar">${network}<span class="spacer"></span>${pairing}</div>`;
      if (this._filter === "missing" && (this._data.missing || []).length) {
        toolbar += `<div class="hint">${esc(this._t("missing_hint"))}</div>`;
        if (!this._readOnly) {
          toolbar += `<div class="toolbar">${this._confirmButton("forget_all", "forget_missing_all", "", this._t("forget_all"), "btn danger small")}</div>`;
        }
      }
    }
    if (tab === "updates") {
      const s = this._data.stats;
      const running = !!this._data.jobs?.ota?.running;
      toolbar = this._readOnly
        ? ""
        : `<div class="toolbar">
            <button class="btn" data-act="check_all" ${running ? "disabled" : ""}><ha-icon icon="mdi:magnify-scan"></ha-icon>${esc(this._t("check_all"))}</button>
            <button class="btn primary" data-act="update_all" data-confirm="update_all" ${running || !s.updates_available ? "disabled" : ""}><ha-icon icon="mdi:cloud-download"></ha-icon>${esc(this._confirmLabel("update_all", this._t("update_all", { n: s.updates_available })))}</button>
          </div>
          <div class="hint">${esc(this._t("update_all_hint"))}</div>`;
    }
    return `${tab === "devices" ? this._renderStats() : ""}${toolbar}${this._renderFilterBar(tab)}${this._renderFilterPanel(tab)}${this._renderActiveFilters(tab)}${this._renderRowList(tab, this._devices(tab))}`;
  }

  // ----------------------------------------------------------------- Gruppen
  _accordion(key, icon, title, body, { meta = "", open = false, cls = "" } = {}) {
    return `<details class="settings-accordion ${cls}" data-k="${esc(key)}" ${this._isOpen(key, open) ? "open" : ""}>
      <summary class="settings-accordion-summary"><ha-icon icon="${icon}"></ha-icon><span class="grow">${esc(title)}</span>${
        meta ? `<span class="meta">${esc(meta)}</span>` : ""
      }</summary><div class="settings-accordion-body">${body}</div></details>`;
  }

  _confirmLabel(key, label) {
    return this._confirming === key ? this._t("confirm") : label;
  }

  _confirmButton(key, act, attrs, label, cls = "btn danger small") {
    return `<button class="${cls}" data-act="${act}" data-confirm="${esc(key)}" ${attrs}>${esc(this._confirmLabel(key, label))}</button>`;
  }

  _draft(key, dflt = "") {
    return key in this._drafts ? this._drafts[key] : dflt;
  }

  // ----------------------------------------------------------------- Statistik (experimentell, seit 1.5.0)
  _renderStatistics() {
    const s = this._data?.statistics;
    const t = (k, v) => this._t(k, v);
    if (!s) return `<div class="empty">${esc(t("loading"))}</div>`;
    const C = { ok: "var(--zmm-color-success)", warn: "var(--zmm-color-warning)", bad: "var(--zmm-color-error)", info: "var(--zmm-color-info)", none: "var(--disabled-text-color, #9e9e9e)" };
    const word = (prefix, key) => {
      const v = I18N[this._lang]?.[`${prefix}${key}`] ?? I18N.en[`${prefix}${key}`];
      return key === "unknown" ? t("unknown") : (v ?? key);
    };
    const bars = (items, total) => {
      const shown = items.filter((i) => i.n > 0);
      if (!shown.length) return `<div class="hint">–</div>`;
      const sum = total || shown.reduce((a, i) => a + i.n, 0) || 1;
      return shown
        .map((i) => {
          const pct = Math.max(2, Math.round((i.n / sum) * 100));
          return `<div class="st-row"><span class="st-label" title="${esc(i.label)}">${esc(i.label)}</span><span class="st-bar"><span style="width:${pct}%;--c:${i.color || "var(--zmm-color-tab-active)"}"></span></span><span class="st-n">${esc(i.n)}</span></div>`;
        })
        .join("");
    };
    const tile = (value, label) => `<div class="st-tile"><b>${esc(value)}</b><span title="${esc(label)}">${esc(label)}</span></div>`;
    const sub = (text) => `<div class="nm-sub">${esc(text)}</div>`;
    const list = (items, suffix = "") => items.map((i) => this._line(i.key, esc(`${i.count}${suffix}`))).join("");
    const sec = (key, icon, title, body, o = {}) => this._accordion(`st:${key}`, icon, title, body, o);
    const kindCount = (k) => (s.kinds.find((x) => x.key === k) || {}).count || 0;

    const overview = `<div class="st-tiles">${[
      tile(s.total, t("chip_devices")),
      tile(s.state.online, t("flt_online")),
      tile(s.state.offline, t("flt_offline")),
      ...(s.state.unknown > 0 ? [tile(s.state.unknown, t("unknown"))] : []),
      tile(kindCount("Router"), t("type_Router")),
      tile(kindCount("EndDevice"), t("type_EndDevice")),
      tile(s.vendor_count, t("flt_vendor")),
      tile(s.lqi_avg ?? "–", `Ø ${t("f_lqi")}`),
      tile(s.battery_avg === null || s.battery_avg === undefined ? "–" : `${s.battery_avg} %`, `Ø ${t("f_battery")}`),
    ].join("")}</div>
      ${s.state.unknown > 0 && s.state.online + s.state.offline === 0 ? `<div class="hint">${esc(t("st_avail_hint"))}</div>` : ""}
      ${sub(t("st_kinds"))}${bars(s.kinds.map((k) => ({ label: word("type_", k.key), n: k.count })), s.total)}
      ${sub(t("f_power"))}${bars([
        { label: t("st_mains"), n: s.power.mains, color: C.ok },
        { label: t("st_battery_powered"), n: s.power.battery, color: C.warn },
        { label: t("unknown"), n: s.power.unknown, color: C.none },
      ], s.total)}
      ${sub(t("sec_status"))}${bars([
        { label: t("flt_online"), n: s.state.online, color: C.ok },
        { label: t("flt_offline"), n: s.state.offline, color: C.bad },
        { label: t("unknown"), n: s.state.unknown, color: C.none },
        { label: t("chip_disabled"), n: s.state.disabled, color: C.none },
        { label: t("interviewing"), n: s.state.interviewing, color: C.warn },
      ], s.total)}`;

    const signal = `${bars([
      { label: t("flt_sig_good"), n: s.lqi.good, color: C.ok },
      { label: t("flt_sig_mid"), n: s.lqi.medium, color: C.warn },
      { label: t("flt_sig_weak"), n: s.lqi.weak, color: C.bad },
      { label: t("unknown"), n: s.lqi.unknown, color: C.none },
    ], s.total)}${s.lqi_weakest.length ? sub(t("st_weakest")) + list(s.lqi_weakest) : ""}`;

    const battTotal = Object.values(s.battery).reduce((a, n) => a + n, 0);
    const battery = `${bars([
      { label: t("st_b_full"), n: s.battery.full, color: C.ok },
      { label: t("st_b_ok"), n: s.battery.ok, color: C.info },
      { label: t("st_b_low"), n: s.battery.low, color: C.warn },
      { label: t("st_b_crit"), n: s.battery.critical, color: C.bad },
    ], battTotal)}${s.battery_lowest.length ? sub(t("st_lowest")) + list(s.battery_lowest, " %") : ""}`;

    const since = s.messages?.since ? this._relTime(s.messages.since) : "";
    const activity = `${bars([
      { label: t("st_seen_hour"), n: s.seen.hour, color: C.ok },
      { label: t("st_seen_day"), n: s.seen.day, color: C.info },
      { label: t("st_seen_older"), n: s.seen.older, color: C.warn },
      { label: t("never"), n: s.seen.never, color: C.none },
    ], s.total)}${sub(`${t("st_chatty")}${since ? ` · ${since}` : ""}`)}${s.messages?.top?.length ? list(s.messages.top) : `<div class="hint">${esc(t("st_chatty_none"))}</div>`}`;

    const vendors = `${list(s.vendors.map((v) => ({ key: v.key === "unknown" ? t("unknown") : v.key, count: v.count })))}
      ${s.models.length ? sub(t("st_models")) + list(s.models) : ""}
      ${sub(t("flt_class"))}${bars(s.classes.map((c) => ({ label: word("cls_", c.key), n: c.count })), s.total)}`;

    let network;
    const n = s.network;
    if (!n) network = `<div class="hint">${esc(t("st_no_network"))}</div>`;
    else {
      network = `${this._line(t("type_Router"), esc(n.routers))}${this._line(t("type_EndDevice"), esc(n.end_devices_assigned))}${this._line(t("st_links"), esc(n.links))}${
        n.avg_link_lqi !== null && n.avg_link_lqi !== undefined ? this._line(t("st_avg_link"), esc(n.avg_link_lqi)) : ""
      }${n.unassigned ? this._line(t("net_unassigned"), esc(n.unassigned)) : ""}
        ${n.depth.length ? sub(t("st_depth")) + bars(n.depth.map((x) => ({ label: t("st_depth_n", { n: x.key }), n: x.count })), n.routers) : ""}
        ${n.busiest.length ? sub(t("st_busiest")) + list(n.busiest) : ""}`;
    }

    const fwTotal = Object.values(s.ota).reduce((a, x) => a + x, 0);
    const firmware = bars([
      { label: t("ota_available"), n: s.ota.available || 0, color: C.info },
      { label: t("ota_updating"), n: s.ota.updating || 0, color: C.warn },
      { label: t("ota_scheduled"), n: s.ota.scheduled || 0, color: C.warn },
      { label: t("ota_idle"), n: s.ota.idle || 0, color: C.ok },
      { label: t("st_fw_none"), n: s.ota.none || 0, color: C.none },
    ], fwTotal);

    return `${this._expLine("statistics_tab")}<div class="hint">${esc(t("st_hint"))}</div><div class="settings-view">
      ${sec("overview", "mdi:view-dashboard-outline", t("st_overview"), overview, { open: true, meta: String(s.total) })}
      ${sec("signal", "mdi:signal", t("f_lqi"), signal)}
      ${sec("battery", "mdi:battery-70", t("f_battery"), battery, { meta: String(battTotal) })}
      ${sec("activity", "mdi:pulse", t("st_activity"), activity)}
      ${sec("vendors", "mdi:factory", t("flt_vendor"), vendors, { meta: t("st_vendors_n", { n: s.vendor_count }) })}
      ${sec("network", "mdi:graph-outline", t("network"), network, { meta: n ? String(n.routers) : "–" })}
      ${sec("firmware", "mdi:update", t("sec_firmware"), firmware)}
    </div>`;
  }

  _renderGroups() {
    const groups = this._data.groups;
    const devices = this._data.devices;
    const ro = this._readOnly;
    const create = ro
      ? ""
      : `<div class="field-row" style="margin-bottom:8px">
          <input type="text" data-draft="group_new" data-fk="group_new" placeholder="${esc(this._t("group_name"))}" value="${esc(this._draft("group_new"))}" />
          <button class="btn primary" data-act="group_add"><ha-icon icon="mdi:plus"></ha-icon>${esc(this._t("group_create"))}</button>
        </div>`;
    if (!groups.length) return `${create}<div class="empty">${esc(this._t("no_groups"))}</div>`;

    const cards = groups.map((g) => {
      const memberIds = new Set(g.members.map((m) => m.ieee));
      const members = g.members.length
        ? g.members.map((m) => `<div class="settings-line"><span>${esc(m.name)}${m.endpoint ? ` <span class="muted">· EP ${esc(m.endpoint)}</span>` : ""}</span>${
            ro ? "" : `<button class="btn icon" title="${esc(this._t("remove_member"))}" data-act="group_member_remove" data-gid="${g.id}" data-ieee="${esc(m.ieee)}"><ha-icon icon="mdi:close"></ha-icon></button>`
          }</div>`).join("")
        : `<div class="hint">${esc(this._t("group_empty"))}</div>`;
      const candidates = devices.filter((d) => !memberIds.has(d.ieee));
      const edit = ro
        ? ""
        : `<div class="field"><label>${esc(this._t("group_add_member"))}</label>
             <div class="field-row"><select data-draft="gm:${g.id}" data-fk="gm:${g.id}">
               <option value="">–</option>${candidates.map((d) => `<option value="${esc(d.ieee)}" ${this._draft(`gm:${g.id}`) === d.ieee ? "selected" : ""}>${esc(d.name)}</option>`).join("")}
             </select><button class="btn small" data-act="group_member_add" data-gid="${g.id}">${esc(this._t("add"))}</button></div></div>
           <div class="field"><label>${esc(this._t("rename"))}</label>
             <div class="field-row"><input type="text" data-draft="gr:${g.id}" data-fk="gr:${g.id}" value="${esc(this._draft(`gr:${g.id}`, g.name))}" />
             <button class="btn small" data-act="group_rename" data-gid="${g.id}">${esc(this._t("save"))}</button></div></div>
           <div class="toolbar">${this._confirmButton(`group_remove:${g.id}`, "group_remove", `data-gid="${g.id}"`, this._t("group_delete"))}</div>
           <div class="hint">${esc(this._t("group_broadcast_hint"))}</div>`;
      return this._accordion(`grp:${g.id}`, "mdi:group", g.name, members + edit, { meta: String(g.members.length) });
    });
    return `${create}<div class="settings-view">${cards.join("")}</div>`;
  }

  // ----------------------------------------------------------------- Bindings
  _renderBindings() {
    const list = this._devices("bindings");
    const search = this._renderFilterBar("bindings", false);
    if (!list.length) return `${search}<div class="empty">${esc(this._t("no_bindings"))}</div><div class="hint">${esc(this._t("bindings_hint"))}</div>`;
    const ro = this._readOnly;
    const items = list.map((d) => {
      const lines = d.bindings
        .map((b) => {
          const badge = b.target_type === "group" ? ` <span class="badge">${esc(this._t("group"))}</span>` : "";
          const unbind = ro
            ? ""
            : this._confirmButton(
                `unbind:${d.ieee}:${b.cluster}:${b.target_ref}`,
                "unbind",
                `data-ieee="${esc(d.ieee)}" data-target="${esc(b.target_ref)}" data-cluster="${esc(b.cluster)}"`,
                this._t("unbind"),
                "btn small danger"
              );
          return `<div class="settings-line"><span>${esc(b.cluster)} <span class="muted">→</span> ${esc(b.target)}${badge}</span>${unbind}</div>`;
        })
        .join("");
      return this._accordion(`bind:${d.ieee}`, "mdi:link-variant", d.name, `${lines}<div class="toolbar"><button class="btn small" data-act="open" data-ieee="${esc(d.ieee)}">${esc(this._t("details"))}</button></div>`, { meta: String(d.bindings.length) });
    });
    return `<div class="hint">${esc(this._t("bindings_hint"))}</div>${search}<div class="settings-view">${items.join("")}</div>`;
  }

  // ----------------------------------------------------------------- Bridge
  _line(label, value) {
    if (value === null || value === undefined || value === "") return "";
    return `<div class="settings-line"><span class="settings-label">${esc(label)}</span><span class="settings-value">${value}</span></div>`;
  }

  // ----------------------------------------------------------------- Experimentell (seit 1.4.0)
  // Geprüfte wie experimentelle Funktionen sind immer aktiv.
  _expActive(_key) {
    return true;
  }

  // CSS-Klassen der Zeilenliste (Spalten nach list_columns)
  _rowsClass() {
    if (!this._expActive("list_columns")) return "rows";
    const own = this._userCols();
    const c = own || (LIST_COLUMNS_VALUES.includes(String(this._config.list_columns)) ? String(this._config.list_columns) : "auto");
    return c === "1" ? "rows" : `rows cols cols-${c}`;
  }

  // Zahlenfeld mit Schieberegler und Direkteingabe (seit 1.5.0). Beide teilen sich einen Entwurf; negative
  // Werte sind möglich. Kennt Zigbee2MQTT keine Grenzen, deckt der Regler einen weichen Bereich um den
  // aktuellen Wert ab (das Feld nimmt trotzdem jeden Wert an; geprüft wird nur gegen bekannte Grenzen).
  _numControl(dk, p, extra = "") {
    const fin = (v) => typeof v === "number" && Number.isFinite(v);
    const r6 = (x) => String(Math.round(x * 1e6) / 1e6);
    const val = this._draft(dk, p.value ?? "");
    const cur = String(val).trim() === "" ? NaN : Number(val);
    let lo = fin(p.min) ? p.min : null;
    let hi = fin(p.max) ? p.max : null;
    if (lo === null || hi === null) {
      const base = Number.isFinite(cur) ? Math.abs(cur) : 0;
      const span = Math.max(10, 10 ** Math.ceil(Math.log10(base * 2 + 1)));
      const lo0 = lo;
      const hi0 = hi;
      if (lo === null) lo = hi0 !== null ? hi0 - 2 * span : -span;
      if (hi === null) hi = lo0 !== null ? lo0 + 2 * span : span;
    }
    const range = hi - lo;
    const step = fin(p.step) && p.step > 0 ? p.step : null;
    const sstep = step || (range <= 2 ? 0.01 : range <= 20 ? 0.1 : 1);
    const sval = Math.min(hi, Math.max(lo, Number.isFinite(cur) ? cur : 0));
    const bounds = `${fin(p.min) ? ` min="${r6(p.min)}"` : ""}${fin(p.max) ? ` max="${r6(p.max)}"` : ""} step="${step ? r6(step) : "any"}"`;
    const dis = p.disabled ? " disabled" : "";
    const label = esc(p.label || "");
    return `<span class="num-ctl"><input type="range" class="num-slider" data-draft="${esc(dk)}" data-fk="${esc(dk)}~s" data-numpair="1" min="${r6(lo)}" max="${r6(hi)}" step="${r6(sstep)}" value="${r6(sval)}" aria-label="${label}"${dis} /><input type="number" data-draft="${esc(dk)}" data-fk="${esc(dk)}" data-numpair="1"${p.enter ? ' data-exnum="1"' : ""} aria-label="${label}"${bounds} value="${esc(val)}"${dis} />${
      p.unit ? `<span class="ex-unit">${esc(p.unit)}</span>` : ""
    }${extra}</span>`;
  }

  // Eingabe für eine schreibbare Zahlenfunktion (experimentell): Regler, Feld und "Setzen". Der Wert bleibt als Entwurf erhalten.
  _exposeNumber(ieee, r) {
    const t = (k) => this._t(k);
    const dk = `exn:${ieee}:${r.property}`;
    const live = typeof r.value === "number" && Number.isFinite(r.value) ? String(r.value) : "";
    const busy = this._pending.has(`${ieee}:${r.property}`);
    const set = `<button class="btn small primary" data-act="ex_num_set" data-ieee="${esc(ieee)}" data-prop="${esc(r.property)}"${busy ? " disabled" : ""}>${esc(t(String(this._confirming || "").startsWith(`exnum:${ieee}:${r.property}:`) ? "confirm" : "ex_num_set"))}</button>`;
    return `<span class="ex-num">${this._numControl(dk, { min: r.min, max: r.max, step: r.step, value: live, unit: r.unit, label: r.label, disabled: busy, enter: true }, set)}</span>`;
  }

  // Eigene Gerätebilder (experimentell, seit 1.5.0): Datei wählen oder Foto aufnehmen, im Browser verkleinern, senden
  _pickImage(ieee, capture) {
    if (!ieee) return;
    const input = document.createElement("input");
    input.type = "file";
    input.accept = "image/*";
    input.hidden = true;
    if (capture) {
      // Fallback ohne Kameraansicht: die Kamera-App des Geräts über das Dateifeld öffnen (Android: capture)
      input.setAttribute("capture", "environment");
      input.capture = "environment";
    }
    const done = () => input.remove();
    input.addEventListener("change", () => {
      const file = input.files && input.files[0];
      done();
      if (file) this._uploadImage(ieee, file);
    });
    input.addEventListener("cancel", done);
    this.shadowRoot.appendChild(input);
    input.click();
  }

  async _takePhoto(ieee) {
    if (!ieee) return;
    // Eigene Kameraansicht auf allen Geräten (auch Smartphone/Tablet), sobald die Verbindung sicher ist (HTTPS)
    if (!navigator.mediaDevices?.getUserMedia || !window.isSecureContext) return this._pickImage(ieee, true);
    let stream;
    try {
      stream = await navigator.mediaDevices.getUserMedia({ video: { facingMode: { ideal: "environment" }, width: { ideal: 1280 }, height: { ideal: 960 } }, audio: false });
    } catch (e) {
      // Zugriff verweigert: Hinweis. Sonst (keine Kamera, App ohne Kameraerlaubnis): Kamera-App über das Dateifeld versuchen
      if (e && (e.name === "NotAllowedError" || e.name === "SecurityError")) return void this._toast(this._t("img_camera_denied"), true);
      return this._pickImage(ieee, true);
    }
    if (this._camClose) this._camClose();
    const overlay = document.createElement("div");
    overlay.className = "cam-overlay";
    overlay.innerHTML = `<video class="cam-video" autoplay playsinline muted></video><div class="cam-bar"><button class="btn primary" data-cam="shot">${esc(this._t("img_capture"))}</button><button class="btn" data-cam="cancel">${esc(this._t("cancel"))}</button></div>`;
    const video = overlay.querySelector("video");
    video.srcObject = stream;
    const close = () => {
      stream.getTracks().forEach((track) => track.stop());
      overlay.remove();
      if (this._camClose === close) this._camClose = null;
    };
    this._camClose = close;
    overlay.addEventListener("click", (e) => {
      const button = e.target.closest?.("[data-cam]");
      if (!button) return;
      e.stopPropagation();
      if (button.dataset.cam === "cancel") return close();
      if (!video.videoWidth) return;
      const canvas = document.createElement("canvas");
      canvas.width = video.videoWidth;
      canvas.height = video.videoHeight;
      canvas.getContext("2d").drawImage(video, 0, 0);
      close();
      canvas.toBlob((blob) => (blob ? this._uploadImage(ieee, blob) : this._toast(this._t("img_error"), true)), "image/jpeg", 0.92);
    });
    this.shadowRoot.appendChild(overlay);
    video.play?.().catch(() => {});
  }

  async _uploadImage(ieee, blob) {
    if (this._imgBusy) return;
    if (!blob || blob.size > IMG_SOURCE_MAX) return void this._toast(this._t("img_error"), true);
    this._imgBusy = ieee;
    this._popupSig = null;
    this._renderPopup(true);
    try {
      const { full, thumb } = await scaleImage(blob);
      if (await this._call("set_image", { ieee, image: full, thumb })) {
        if (this._details[ieee]) this._details[ieee] = { ...this._details[ieee], image: full };
        this._toast(this._t("img_saved"));
      }
    } catch (_e) {
      this._toast(this._t("img_error"), true);
    } finally {
      this._imgBusy = null;
      this._popupSig = null;
      this._renderPopup(true);
    }
  }

  // Zahlenwert setzen (wie _toggleExpose): Wert sofort anzeigen, nach kurzer Zeit den echten Wert vom Gerät nachholen
  async _setNumber(ieee, prop, value) {
    const key = `${ieee}:${prop}`;
    if (this._pending.has(key)) return;
    this._pending.add(key);
    this._renderPopup(true);
    const ok = await this._call("set_expose", { ieee, key: prop, value });
    if (ok) {
      const row = this._details[ieee]?.exposes?.find((r) => r.property === prop);
      if (row) row.value = value;
      delete this._drafts[`exn:${ieee}:${prop}`];
    }
    this._renderPopup(true);
    setTimeout(async () => {
      this._pending.delete(key);
      if (this._selected === ieee) await this._loadDetails(ieee, true, true);
      this._renderPopup(true);
    }, 1500);
  }

  // Notification Center: Hauptschalter + Meldungsarten (nach Dringlichkeit sortiert, Daten vom Server)
  _renderNotificationCenter() {
    const nc = this._data?.nc;
    if (!nc || !Array.isArray(nc.types)) return "";
    const t = (k, v) => this._t(k, v);
    const ro = this._readOnly;
    const lang = ["de", "en", "nl", "fr", "es", "ro", "it", "sr", "sr-Latn"].includes(this._lang) ? this._lang : "en";
    const sevColor = { critical: "var(--zmm-color-error)", warning: "var(--zmm-color-warning)", info: "var(--zmm-color-tab-active)", ok: "var(--zmm-color-success)" };
    const sw = (on, attrs, label) =>
      `<button class="sw ${on ? "on" : ""}" role="switch" aria-checked="${on}" aria-label="${esc(label)}" ${attrs}${ro ? " disabled" : ""}><span class="knob"></span></button>`;
    const status = nc.available
      ? `<span class="pill" style="--c:var(--zmm-color-success)">${esc(t("nc_detected"))}</span>`
      : `<span class="pill" style="--c:var(--zmm-color-warning)">${esc(t("nc_not_installed"))}</span>`;
    const master = `<div class="settings-line"><span>${esc(t("nc_master"))}</span>${sw(nc.enabled, 'data-act="nc_master"', t("nc_master"))}</div>`;
    const rows = nc.types
      .map((ty) => {
        const label = ty.labels?.[lang] || ty.labels?.en || ty.type;
        const sev = t(`nc_sev_${ty.severity}`);
        return `<div class="settings-line nc-type"><span class="nc-label"><ha-icon icon="${esc(ty.icon || "mdi:bell-outline")}"></ha-icon>${esc(label)}
          <span class="pill" style="--c:${sevColor[ty.severity] || "var(--zmm-color-tab-active)"}">${esc(sev)}</span></span>
          ${sw(ty.enabled, `data-act="nc_type" data-nctype="${esc(ty.type)}"`, label)}</div>`;
      })
      .join("");
    const body = `${this._expLine("notification_center")}${nc.available ? "" : `<div class="hint warn">${esc(t("nc_missing_hint"))}</div>`}${master}
      <div class="hint">${esc(t("nc_hint"))}</div>
      <div class="nc-types${nc.enabled ? "" : " dim"}"><strong>${esc(t("nc_types"))}</strong>${rows}</div>`;
    return this._accordion("bridge:nc", "mdi:bell-ring-outline", t("nc_title"), body, { meta: nc.available ? "" : "–" });
  }

  _renderBridge() {
    const b = this._data.bridge;
    const z2m = this._data.z2m || b;
    const s = this._data.stats;
    const ro = this._readOnly;
    const networkBtn = this._networkButton();
    const status = b.online === true ? `<span class="pill" style="--c:var(--zmm-color-success)">${esc(this._t("online"))}</span>` : b.online === false ? `<span class="pill" style="--c:var(--zmm-color-error)">${esc(this._t("offline"))}</span>` : esc(this._t("unknown"));
    const coordinator = [b.coordinator_type, b.coordinator_revision].filter(Boolean).join(" · ");
    const z2mUpdate = z2m.update_available === true;
    const z2mCurrent = !z2mUpdate && Boolean(z2m.latest_version) && !z2m.check_failed;
    const z2mUrl = /^https:\/\/github\.com\/Koenkk\/zigbee2mqtt(?:\/|$)/.test(z2m.release_url || "")
      ? z2m.release_url
      : "https://github.com/Koenkk/zigbee2mqtt/releases";
    const z2mVersion = `${esc(b.version)}${z2mUpdate
      ? ` <a class="pill" style="--c:var(--zmm-color-warning)" href="${esc(z2mUrl)}" target="_blank" rel="noopener noreferrer">${esc(this._t("z2m_update_available", { v: z2m.latest_version }))}</a>`
      : z2mCurrent
        ? ` <span class="pill" style="--c:var(--zmm-color-success)">${esc(this._t("app_up_to_date"))}</span>`
        : ""}`;
    const z2mNotice = z2mUpdate
      ? `<div class="hint">${esc(this._t("z2m_update_hint"))}</div>`
      : z2m.check_failed
        ? `<div class="hint">${esc(this._t("z2m_check_failed"))}</div>`
        : "";
    const z2mCheck = ro ? "" : `<div class="toolbar"><button class="btn" data-act="z2m_update_check"><ha-icon icon="mdi:refresh"></ha-icon>${esc(this._t("z2m_check_now"))}</button></div>`;
    const info = [
      this._line(this._t("f_status"), status),
      this._line(this._t("f_version"), z2mVersion),
      z2mNotice,
      z2mCheck,
      this._line(this._t("f_coordinator"), esc(coordinator)),
      this._line(this._t("f_base_topic"), esc(b.base_topic)),
      this._line(this._t("chip_devices"), esc(s.total)),
      this._line(this._t("tab_groups"), esc(s.groups)),
      s.missing ? this._line(this._t("chip_missing"), esc(s.missing)) : "",
    ].join("") + (networkBtn ? `<div class="toolbar">${networkBtn}</div>` : "");

    const pj = b.permit_join;
    const pairing = `${this._line(this._t("f_pairing"), esc(pj ? `${this._t("pairing_active")} ${this._permitUntil(b.permit_join_end)}` : this._t("inactive")))}${
      ro ? "" : `<div class="toolbar"><button class="btn ${pj ? "" : "primary"}" data-act="pair" data-value="${pj ? 0 : 1}"><ha-icon icon="mdi:link-plus"></ha-icon>${esc(this._t(pj ? "pairing_stop" : "pairing_start"))}</button></div>`
    }<div class="hint">${esc(this._t("pairing_hint"))}</div>`;

    const optLabels = { log_level: this._t("opt_log_level"), last_seen: this._t("opt_last_seen") };
    const options = Object.keys(b.option_values || {})
      .map((key) => {
        const cur = b.options?.[key];
        const sel = `<select data-change="bridge_option" data-key="${key}" data-fk="bo:${key}" ${ro ? "disabled" : ""}>${
          cur ? "" : '<option value="" selected>–</option>'
        }${b.option_values[key].map((v) => `<option value="${esc(v)}" ${v === cur ? "selected" : ""}>${esc(v)}</option>`).join("")}</select>`;
        return `<div class="field"><label>${esc(optLabels[key] || key)}</label>${sel}</div>`;
      })
      .join("");

    const maintenance = ro
      ? `<div class="hint">${esc(this._t("read_only_hint"))}</div>`
      : `<div class="toolbar">${this._confirmButton("restart", "restart", "", this._t("restart"), "btn danger")}</div><div class="hint">${esc(this._t("restart_hint"))}</div>`;

    const events = this._data.events.length
      ? `<div class="timeline">${this._data.events
          .map((e) => `<div class="timeline-item"><ha-icon icon="${this._eventIcon(e.type)}"></ha-icon><span>${esc(this._eventText(e))}</span><span class="when">${esc(this._relTime(e.ts))}</span></div>`)
          .join("")}</div>`
      : `<div class="hint">${esc(this._t("no_events"))}</div>`;

    const app = this._appSection();
    return `<div class="settings-view">
      ${app}
      ${this._accordion("bridge:status", "mdi:information-outline", this._t("sec_status"), info, { open: true })}
      ${this._accordion("bridge:pairing", "mdi:link-plus", this._t("sec_pairing"), pairing)}
      ${this._accordion("bridge:options", "mdi:tune", this._t("sec_options"), `${options}<div class="hint">${esc(this._t("options_hint"))}</div>`)}
      ${this._renderNotificationCenter()}
      ${this._renderCategories()}
      ${this._accordion("bridge:maintenance", "mdi:wrench-outline", this._t("sec_maintenance"), maintenance)}
      ${this._accordion("bridge:events", "mdi:history", this._t("sec_events"), events, { meta: String(this._data.events.length) })}
      <div data-msw-settings></div>
    </div>`;
  }

  // App-Version: installierte Version + Hinweis, wenn eine neuere Version existiert
  _appSection() {
    const app = this._data?.app;
    if (!app) return "";
    const t = (k, v) => this._t(k, v);
    const update = app.update_available === true;
    const ok = !update && app.latest_version && !app.check_failed;
    let latest;
    if (update) latest = `<span class="pill" style="--c:var(--zmm-color-warning)">${esc(t("app_update_available", { v: app.latest_version }))}</span>`;
    else if (ok) latest = `<span class="pill" style="--c:var(--zmm-color-success)">${esc(t("app_up_to_date"))}</span>`;
    else if (app.check_failed) latest = `<span class="pill" style="--c:var(--zmm-color-error)">${esc(t("app_check_failed"))}</span>`;
    else latest = esc(t("app_not_checked"));
    const mismatch = Boolean(app.version) && app.version !== CARD_VERSION;
    const url = /^https:\/\/github\.com\//.test(app.release_url || "") ? app.release_url : RELEASES_URL;
    const lines = [
      this._line(t("f_integration_version"), esc(app.version)),
      this._line(t("f_card_version"), mismatch ? `<span class="pill" style="--c:var(--zmm-color-warning)">${esc(CARD_VERSION)}</span>` : esc(CARD_VERSION)),
      this._line(t("f_latest_version"), `${app.latest_version && !update ? `${esc(app.latest_version)} ` : ""}${latest}`),
      app.checked_at ? this._line(t("f_checked"), esc(this._relTime(app.checked_at))) : "",
    ].join("");
    const hints = [
      update ? `<div class="hint warn">${esc(t("app_update_hint"))}</div>` : "",
      mismatch ? `<div class="hint warn">${esc(t("app_mismatch", { card: CARD_VERSION, integration: app.version }))}</div>` : "",
    ].join("");
    const buttons = `<div class="toolbar">${
      this._readOnly ? "" : `<button class="btn" data-act="app_update_check"><ha-icon icon="mdi:refresh"></ha-icon>${esc(t("app_check_now"))}</button>`
    }<a class="btn ${update ? "primary" : ""}" href="${esc(url)}" target="_blank" rel="noopener noreferrer"><ha-icon icon="mdi:open-in-new"></ha-icon>${esc(t("app_release"))}</a></div>`;
    return this._accordion("bridge:app", update ? "mdi:update" : "mdi:information-variant-circle-outline", t("sec_app"), `${lines}${hints}${buttons}`, {
      open: true,
      meta: `v${app.version}`,
      cls: update || mismatch ? "update" : "",
    });
  }

  _eventIcon(type) {
    return (
      {
        device_joined: "mdi:plus-circle-outline",
        device_leave: "mdi:minus-circle-outline",
        device_interview: "mdi:account-search-outline",
        device_announce: "mdi:broadcast",
        offline: "mdi:lan-disconnect",
        online: "mdi:lan-connect",
        battery_low: "mdi:battery-alert",
        update_available: "mdi:update",
        device_missing: "mdi:help-network-outline",
        device_back: "mdi:lan-connect",
      }[type] || "mdi:circle-small"
    );
  }

  _eventText(e) {
    const base = this._t(`ev_${e.type}`);
    return [base, e.name, e.detail].filter(Boolean).join(" · ");
  }

  // ----------------------------------------------------------------- Eingaben
  _confirmed(key) {
    if (this._confirming === key) {
      this._confirming = null;
      clearTimeout(this._confirmTimer);
      return true;
    }
    this._confirming = key;
    clearTimeout(this._confirmTimer);
    this._confirmTimer = setTimeout(() => {
      if (this._confirming === key) {
        this._confirming = null;
        this._refresh();
      }
    }, 6000);
    this._refresh();
    return false;
  }

  _onInput(e) {
    const t = e.target;
    if (t?.matches?.("[data-nmzoom]")) {
      this._setNetZoom(Number(t.value) / 100);
      return;
    }
    const key = t?.dataset?.draft;
    if (!key) return;
    this._drafts[key] = t.type === "checkbox" ? t.checked : t.value;
    // Regler und Zahlenfeld einer Zahlenfunktion gleichhalten (ohne Neuzeichnen)
    if (t.dataset.numpair !== undefined && !(t.type === "number" && t.value === "")) {
      t.closest(".num-ctl")?.querySelectorAll("input[data-numpair]").forEach((o) => {
        if (o !== t) o.value = t.value;
      });
    }
    if (t.dataset.exfilter !== undefined) this._applyExposeFilter();
    if (t.dataset.rerender) this._refresh();
  }

  // Filter der Funktionsliste ohne Neuzeichnen (der Eingabefokus bleibt erhalten)
  _applyExposeFilter() {
    const root = this.shadowRoot.getElementById("popup");
    if (!root || !this._selected) return;
    const q = String(this._draft(`exf:${this._selected}`, "") || "").trim().toLowerCase();
    let shown = 0;
    root.querySelectorAll(".ex-row").forEach((row) => {
      const hit = !q || (row.dataset.s || "").includes(q);
      row.hidden = !hit;
      if (hit) shown += 1;
    });
    root.querySelectorAll(".ex-group").forEach((g) => {
      const rows = [];
      for (let n = g.nextElementSibling; n && n.classList.contains("ex-row"); n = n.nextElementSibling) rows.push(n);
      g.hidden = !rows.some((r) => !r.hidden);
    });
    const none = root.querySelector(".ex-none");
    if (none) none.hidden = shown > 0;
  }

  _onChange(e) {
    const t = e.target;
    if (!t?.dataset) return;
    if (t.dataset.draft) this._drafts[t.dataset.draft] = t.type === "checkbox" ? t.checked : t.value;
    if (t.dataset.change === "sort") {
      this._sort[t.dataset.tab] = t.value;
      this._refresh();
    } else if (t.dataset.change === "group_by") {
      this._groupBy = t.value;
      this._expanded = false;
      this._refresh();
    } else if (t.dataset.change === "flt") {
      if (t.value) this._flt[t.dataset.flt] = t.value;
      else delete this._flt[t.dataset.flt];
      this._expanded = false;
      this._refresh();
    } else if (t.dataset.change === "list_cols") {
      this._setUserCols(t.value);
    } else if (t.dataset.change === "instance") {
      this._switchInstance(t.value);
    } else if (t.dataset.change === "bridge_option" && t.value) {
      this._call("bridge_option", { key: t.dataset.key, value: t.value });
    }
  }

  async _onClick(e) {
    if (e.target.id === "backdrop") return this._closePopup();
    const el = e.target.closest?.("[data-act]");
    if (!el) return;
    const d = el.dataset;
    if (d.confirm && !this._confirmed(d.confirm)) return;

    switch (d.act) {
      case "tab":
        this._tab = d.tab;
        this._filter = "all";
        this._expanded = false;
        return this._refresh();
      case "chip":
        this._filter = this._filter === d.chip && d.chip !== "all" ? "all" : d.chip;
        return this._refresh();
      case "more":
        this._expanded = true;
        return this._refresh();
      case "flt_reset":
        this._flt = {};
        this._expanded = false;
        return this._refresh();
      case "flt_clear":
        delete this._flt[d.flt];
        this._expanded = false;
        return this._refresh();
      case "grp_all":
        for (const k of this._groupKeys || []) this._open[k] = d.value === "1";
        return this._refresh();
      case "ex_toggle": {
        let next;
        try {
          next = JSON.parse(d.next);
        } catch (_e) {
          return;
        }
        return void (await this._toggleExpose(d.ieee || this._selected, d.prop, next));
      }
      case "open_entity":
        return this._openEntity(d.entity);
      case "open_ha_device":
        return this._navigate(`/config/devices/device/${encodeURIComponent(d.device || "")}`);
      case "open_network":
        return this._navigate(this._networkTarget());
      case "network_refresh":
        return void (await this._call("network_refresh"));
      case "net_zoom_in":
        return void this._setNetZoom(this._netZoomValue() * 1.2);
      case "net_zoom_out":
        return void this._setNetZoom(this._netZoomValue() / 1.2);
      case "net_zoom_reset":
        return void this._setNetZoom(1);
      case "net_zoom_fit":
        return void this._netZoomFit();
      case "net_open": {
        // Wolke oder Router in der Zeichnung: das zugehörige Akkordeon aufklappen und anzeigen
        const key = `net:${d.net}`;
        this._open[key] = true;
        this._refresh();
        requestAnimationFrame(() => {
          const el = [...this.shadowRoot.querySelectorAll("details[data-k]")].find((x) => x.dataset.k === key);
          el?.scrollIntoView({ block: "nearest", behavior: "smooth" });
        });
        return;
      }
      case "ignore_offline": {
        const dev = this._networkDevice(d.ieee || this._selected);
        if (dev) await this._call("set_ignore_offline", { ieee: dev.ieee, enabled: !dev.ignore_offline });
        return;
      }
      case "forget_missing": {
        if (await this._call("forget_missing", { ieee: d.ieee || this._selected })) this._closePopup();
        return;
      }
      case "forget_missing_all":
        await this._call("forget_missing_all");
        this._filter = "all";
        return this._refresh();
      case "copy":
        return void (await this._copyText(d.text));
      case "copy_all":
        return void (await this._copyEntities(this._selected));
      case "open":
        return this._openPopup(d.ieee);
      case "close":
        return this._closePopup();
      case "pair":
        return void (await this._call("permit_join", { value: d.value === "1" }));
      case "check_all":
        this._toast(this._t("checking"));
        return void (await this._call("ota_check_all"));
      case "update_all":
        return void (await this._call("ota_update_all"));
      case "cancel_job":
        return void (await this._call("ota_cancel"));
      case "ota_check":
        return void (await this._call("ota_check", { ieee: d.ieee || this._selected }));
      case "ota_update":
        return void (await this._call("ota_update", { ieee: d.ieee || this._selected }));
      case "app_update_check":
        this._toast(this._t("app_checking"));
        return void (await this._call("app_update_check"));
      case "z2m_update_check":
        this._toast(this._t("app_checking"));
        return void (await this._call("z2m_update_check"));
      case "restart":
        return void (await this._call("restart"));
      case "nc_master": {
        return void (await this._call("nc_set_master", { enabled: !this._data?.nc?.enabled }));
      }
      case "nc_type": {
        const cur = (this._data?.nc?.types || []).find((x) => x.type === d.nctype);
        return void (await this._call("nc_set_type", { nc_type: d.nctype, enabled: !(cur && cur.enabled) }));
      }
      case "cat_toggle":
        return void this._toggleTab(d.cat);
      case "img_upload":
        return void this._pickImage(d.ieee || this._selected, false);
      case "img_camera":
        return void this._takePhoto(d.ieee || this._selected);
      case "img_remove": {
        const ieee = d.ieee || this._selected;
        if (await this._call("remove_image", { ieee })) {
          if (this._details[ieee]) this._details[ieee] = { ...this._details[ieee], image: null };
          this._toast(this._t("img_removed"));
        }
        this._popupSig = null;
        return void this._renderPopup(true);
      }
      case "ex_num_set": {
        const ieee = d.ieee || this._selected;
        const prop = d.prop;
        const dk = `exn:${ieee}:${prop}`;
        if (!ieee || !prop || !(dk in this._drafts)) return;
        const row = this._details[ieee]?.exposes?.find((r) => r.property === prop);
        const raw = String(this._drafts[dk]).trim();
        const value = raw === "" ? NaN : Number(raw);
        const outside = row && ((typeof row.min === "number" && value < row.min) || (typeof row.max === "number" && value > row.max));
        if (!Number.isFinite(value) || outside) return void this._toast(this._t("ex_num_invalid"), true);
        if (!this._confirmed(`exnum:${ieee}:${prop}:${value}`)) return void this._renderPopup(true);
        await this._setNumber(ieee, prop, value);
        return;
      }
      case "group_add": {
        const name = String(this._draft("group_new")).trim();
        if (!name) return;
        if (await this._call("group_add", { value: name })) delete this._drafts.group_new;
        return this._refresh();
      }
      case "group_rename": {
        const name = String(this._draft(`gr:${d.gid}`)).trim();
        if (name) await this._call("group_rename", { group_id: d.gid, value: name });
        return;
      }
      case "group_remove":
        return void (await this._call("group_remove", { group_id: d.gid }));
      case "group_member_add": {
        const ieee = d.ieee || this._draft(`gm:${d.gid}`);
        if (!ieee) return;
        if (await this._call("group_member_add", { group_id: d.gid, ieee })) delete this._drafts[`gm:${d.gid}`];
        return;
      }
      case "group_member_remove":
        return void (await this._call("group_member_remove", { group_id: d.gid, ieee: d.ieee }));
      case "popup_group_add": {
        const gid = this._draft(`pg:${this._selected}`);
        if (!gid) return;
        if (await this._call("group_member_add", { group_id: gid, ieee: this._selected })) delete this._drafts[`pg:${this._selected}`];
        return;
      }
      case "comment_save": {
        const ieee = this._selected;
        if (!ieee) return;
        const value = String(this._draft(`comment:${ieee}`, "")).trim();
        this._commentSavedAt = Date.now();
        if (await this._call("set_comment", { ieee, value })) delete this._drafts[`comment:${ieee}`];
        else this._commentSavedAt = 0;
        return;
      }
      case "rename": {
        const ieee = this._selected;
        const value = String(this._draft(`rename:${ieee}`, "")).trim();
        if (!value) return;
        if (await this._call("rename", { ieee, value })) delete this._drafts[`rename:${ieee}`];
        return;
      }
      case "options_save":
        return this._saveOptions();
      case "bind": {
        const ieee = this._selected;
        const target = this._draft(`bt:${ieee}`);
        if (!target) return this._toast(this._t("pick_target"), true);
        const clusters = Object.keys(this._drafts)
          .filter((k) => k.startsWith(`bc:${ieee}:`) && this._drafts[k])
          .map((k) => k.slice(`bc:${ieee}:`.length));
        await this._call("bind", { ieee, target, clusters });
        return;
      }
      case "unbind":
        return void (await this._call("unbind", { ieee: d.ieee || this._selected, target: d.target, clusters: [d.cluster] }));
      case "remove": {
        const ieee = this._selected;
        const ok = await this._call("remove", { ieee, value: !!this._draft(`force:${ieee}`, false) });
        if (ok) this._closePopup();
        return;
      }
      default:
    }
  }

  // Schalter (binäre Funktion mit Schreibzugriff) umlegen. Der neue Wert wird sofort angezeigt;
  // nach kurzer Zeit holt die Karte den echten Wert vom Gerät nach.
  async _toggleExpose(ieee, prop, next) {
    if (!ieee || !prop) return;
    const key = `${ieee}:${prop}`;
    if (this._pending.has(key)) return;
    this._pending.add(key);
    this._renderPopup(true);
    const ok = await this._call("set_expose", { ieee, key: prop, value: next });
    if (ok) {
      const row = this._details[ieee]?.exposes?.find((r) => r.property === prop);
      if (row) row.value = next;
    }
    this._renderPopup(true);
    setTimeout(async () => {
      this._pending.delete(key);
      if (this._selected === ieee) await this._loadDetails(ieee, true, true);
      this._renderPopup(true);
    }, 1500);
  }

  _legacyCopy(text) {
    try {
      const ta = document.createElement("textarea");
      ta.value = text;
      ta.setAttribute("readonly", "");
      ta.style.cssText = "position:fixed;top:0;left:0;opacity:0;";
      this.shadowRoot.appendChild(ta);
      ta.select();
      const ok = document.execCommand("copy");
      ta.remove();
      return ok;
    } catch (_e) {
      return false;
    }
  }

  // In die Zwischenablage kopieren. Ohne HTTPS verweigert der Browser den Zugriff: dann
  // erscheint der Text markiert in einem Feld zum manuellen Kopieren (Strg+C).
  async _copyText(text, doneMessage) {
    const value = String(text ?? "");
    if (!value) return false;
    let ok = false;
    try {
      await navigator.clipboard.writeText(value);
      ok = true;
    } catch (_e) {
      ok = this._legacyCopy(value);
    }
    if (!ok) {
      this._manualCopy = value;
      this._manualFocus = true;
      this._open["p:entities"] = true;
      this._toast(this._t("copy_failed"), true);
      this._renderPopup(true);
      return false;
    }
    this._manualCopy = null;
    this._toast(doneMessage || this._t("copied", { v: value }));
    return true;
  }

  async _copyEntities(ieee) {
    const det = this._details[ieee];
    const ids = (det?.entities || []).map((e) => e.entity_id).filter(Boolean);
    if (!ids.length) return this._toast(this._t(det?.loading ? "loading" : "no_entities"), true);
    return this._copyText(ids.join("\n"), ids.length > 1 ? this._t("copied_n", { n: ids.length }) : undefined);
  }

  _saveOptions() {
    const ieee = this._selected;
    const det = this._details[ieee];
    if (!det?.options_schema) return;
    const changes = {};
    for (const opt of det.options_schema) {
      const key = `opt:${ieee}:${opt.property}`;
      if (!(key in this._drafts)) continue;
      const raw = this._drafts[key];
      const current = det.options?.[opt.property];
      let value;
      if (opt.type === "numeric") {
        if (raw === "" || Number.isNaN(Number(raw))) continue;
        value = Number(raw);
        if ((typeof opt.min === "number" && value < opt.min) || (typeof opt.max === "number" && value > opt.max)) {
          return void this._toast(this._t("ex_num_invalid"), true);
        }
      } else if (opt.type === "binary") {
        value = raw ? opt.value_on : opt.value_off;
      } else {
        value = raw;
      }
      if (value !== current) changes[opt.property] = value;
    }
    if (!Object.keys(changes).length) return this._toast(this._t("no_changes"));
    this._call("set_options", { ieee, value: changes }).then((ok) => {
      if (!ok) return;
      for (const k of Object.keys(this._drafts)) if (k.startsWith(`opt:${ieee}:`)) delete this._drafts[k];
    });
  }

  // ----------------------------------------------------------------- Popup
  _openPopup(ieee) {
    if (!ieee) return;
    this._selected = ieee;
    this._popupSig = null;
    const dev = this._allDevices().find((x) => x.ieee === ieee);
    if (!dev?.missing) this._loadDetails(ieee, Boolean(this._details[ieee]), true);
    this._renderPopup(true);
  }

  _closePopup() {
    this._selected = null;
    this._popupSig = null;
    this._confirming = null;
    const backdrop = this.shadowRoot.getElementById("backdrop");
    if (backdrop) backdrop.hidden = true;
  }

  _infoLines(d) {
    const t = (k) => this._t(k);
    const lines = [
      [t("f_vendor"), d.vendor],
      [t("f_model"), d.model],
      [t("f_description"), d.description],
      [t("f_area"), d.area],
      [t("f_ha_device"), d.ha_device],
      [t("f_type"), d.type ? (I18N[this._lang]?.[`type_${d.type}`] ?? d.type) : null],
      [t("f_ieee"), d.ieee],
      [t("f_nwk"), d.network_address],
      [t("f_power"), d.power_source],
      [t("f_firmware"), d.sw_build_id],
      [t("f_lqi"), d.linkquality],
      [t("f_battery"), d.battery !== null && d.battery !== undefined ? `${d.battery} %` : null],
      [t("f_voltage"), d.voltage !== null && d.voltage !== undefined ? `${d.voltage} mV` : null],
      [t("f_available"), d.available === null || d.available === undefined ? null : d.available ? (d.available_source === "activity" ? t("avail_activity") : t("yes")) : d.available_source === "silent" ? t("avail_silent") : t("no")],
      [t("f_last_seen"), this._relTime(d.last_seen)],
      [t("f_missing_since"), d.missing ? this._relTime(d.missing_since) : null],
    ];
    return lines.map(([k, v]) => this._line(k, esc(v))).join("");
  }

  // Text für den Wert einer Funktion (Zahl mit Einheit, Schalter, Auswahl, Objekte als JSON)
  _exposeValue(row) {
    const t = (k) => this._t(k);
    if (!("value" in row)) return `<span class="muted">${esc(t("ex_no_value"))}</span>`;
    const v = row.value;
    if (v === null || v === undefined || v === "") return `<span class="muted">–</span>`;
    if (row.type === "binary") {
      if (v === true) return esc(row.value_on === "ON" ? t("ex_on") : t("yes"));
      if (v === false) return esc(row.value_off === "OFF" ? t("ex_off") : t("no"));
      if (v === "ON") return esc(t("ex_on"));
      if (v === "OFF") return esc(t("ex_off"));
      return esc(v);
    }
    if (typeof v === "object") {
      let text;
      try {
        text = JSON.stringify(v);
      } catch (_e) {
        text = String(v);
      }
      const short = text.length > 90 ? `${text.slice(0, 90)} …` : text;
      return `<span title="${esc(text)}">${esc(short)}</span>`;
    }
    return esc(row.unit ? `${v} ${row.unit}` : v);
  }

  // Schalter bzw. An/Aus-Knöpfe (wenn der Wert noch unbekannt ist) für eine schreibbare binäre Funktion
  _exposeSwitch(ieee, r) {
    const t = (k) => this._t(k);
    const on = r.value_on === undefined || r.value_on === null ? true : r.value_on;
    const off = r.value_off === undefined || r.value_off === null ? false : r.value_off;
    const busy = this._pending.has(`${ieee}:${r.property}`);
    const attrs = (next) =>
      `data-act="ex_toggle" data-ieee="${esc(ieee)}" data-prop="${esc(r.property)}" data-next="${esc(JSON.stringify(next))}"${busy ? " disabled" : ""}`;
    if (!("value" in r) || r.value === null || r.value === undefined) {
      return `<span class="ex-set"><button class="btn small" ${attrs(on)}>${esc(t("ex_set_on"))}</button><button class="btn small" ${attrs(off)}>${esc(t("ex_set_off"))}</button></span>`;
    }
    const isOn =
      r.value === on || (typeof r.value === "string" && typeof on === "string" && r.value.toUpperCase() === on.toUpperCase());
    return `<span class="ex-sw"><button class="sw ${isOn ? "on" : ""}" role="switch" aria-checked="${isOn}" aria-label="${esc(r.label)}" ${attrs(isOn ? off : on)}><span class="knob"></span></button><span class="sw-label">${esc(isOn ? t("ex_on") : t("ex_off"))}</span></span>`;
  }

  _exposeGroupLabel(group) {
    if (!group) return "";
    const key = `ex_g_${group}`;
    const text = I18N[this._lang]?.[key] ?? I18N.en[key];
    return text || group;
  }

  _exposesBody(det, ieee) {
    const t = (k) => this._t(k);
    if (!det || det.loading) return `<div class="hint">${esc(t("loading"))}</div>`;
    if (det.error) return `<div class="hint err">${esc(det.error)}</div>`;
    const rows = det.exposes || [];
    if (!rows.length) return `<div class="hint">${esc(t("no_exposes"))}</div>`;
    const ro = this._readOnly;
    const hasSwitch = !ro && rows.some((r) => r.switchable);
    const numEdit = !ro && this._expActive("expose_numeric_edit");
    const hasNum = numEdit && rows.some((r) => r.settable);

    const filter = String(this._draft(`exf:${ieee}`, "") || "").trim().toLowerCase();
    const accessPills = (access) => {
      const pills = [];
      if (access & 1) pills.push(["ex_read", "var(--zmm-color-success)"]);
      if (access & 2) pills.push(["ex_write", "var(--zmm-color-info)"]);
      if (access & 4) pills.push(["ex_get", ""]);
      return pills.map(([k, c]) => `<span class="pill"${c ? ` style="--c:${c}"` : ""}>${esc(t(k))}</span>`).join("");
    };

    let lastGroup;
    let html = "";
    for (const r of rows) {
      if (r.group && r.group !== lastGroup) html += `<div class="ex-group">${esc(this._exposeGroupLabel(r.group))}</div>`;
      lastGroup = r.group;

      const meta = [accessPills(r.access)];
      if (r.category === "config") meta.push(`<span class="pill">${esc(t("ex_config"))}</span>`);
      else if (r.category === "diagnostic") meta.push(`<span class="pill">${esc(t("ex_diagnostic"))}</span>`);
      if (r.endpoint) meta.push(`<span>${esc(t("ex_endpoint"))}: ${esc(r.endpoint)}</span>`);
      if (r.min !== null && r.min !== undefined && r.max !== null && r.max !== undefined) {
        meta.push(`<span>${esc(t("ex_range"))}: ${esc(r.min)} – ${esc(r.max)}${r.unit ? ` ${esc(r.unit)}` : ""}</span>`);
      }
      if (Array.isArray(r.values) && r.values.length) {
        const shown = r.values.slice(0, 12).map((x) => String(x)).join(" · ");
        meta.push(`<span>${esc(t("ex_values"))}: ${esc(shown)}${r.values.length > 12 ? " …" : ""}</span>`);
      }
      const search = `${r.label} ${r.property} ${r.group || ""}`.toLowerCase();
      const hidden = filter && !search.includes(filter) ? " hidden" : "";
      html += `<div class="ex-row" data-s="${esc(search)}"${hidden}>
          <div class="ex-top${!(r.switchable && !ro) && numEdit && r.settable ? " ex-top-num" : ""}"><span><span class="ex-label">${esc(r.label)}</span>${
            r.label !== r.property ? `<span class="ex-prop">${esc(r.property)}</span>` : ""
          }</span><span class="ex-value">${r.switchable && !ro ? this._exposeSwitch(ieee, r) : numEdit && r.settable ? this._exposeNumber(ieee, r) : this._exposeValue(r)}</span></div>
          <div class="ex-meta">${meta.join("")}</div>${r.description ? `<div class="ex-desc">${esc(r.description)}</div>` : ""}
        </div>`;
    }
    const searchField =
      rows.length > 8
        ? `<div class="field"><input type="search" data-exfilter data-draft="exf:${esc(ieee)}" data-fk="exf" placeholder="${esc(t("exposes_filter"))}" value="${esc(this._draft(`exf:${ieee}`, ""))}" /></div>`
        : "";
    return `${hasNum ? this._expLine("expose_numeric_edit") : ""}${searchField}<div class="ex-list">${html}<div class="hint ex-none" hidden>${esc(t("exposes_none_match"))}</div></div>
      <div class="hint">${esc(t(hasSwitch ? "exposes_hint_switch" : "exposes_hint"))}</div>${hasNum ? `<div class="hint">${esc(t("exposes_hint_numeric"))}</div>` : ""}`;
  }

  // Entitäten des Geräts in Home Assistant (zum Kopieren für Automationen und Skripte)
  _entitiesBody(det) {
    const t = (k) => this._t(k);
    if (!det || det.loading) return `<div class="hint">${esc(t("loading"))}</div>`;
    if (det.error) return `<div class="hint err">${esc(det.error)}</div>`;
    const ents = det.entities || [];
    const manual = this._manualCopy
      ? `<div class="field"><label>${esc(t("copy_manual"))}</label><textarea class="manual-copy" readonly rows="${Math.min(
          6,
          String(this._manualCopy).split("\n").length
        )}">${esc(this._manualCopy)}</textarea></div>`
      : "";
    if (!ents.length) return `${manual}<div class="hint">${esc(t("no_entities"))}</div>`;
    const lines = ents
      .map(
        (en) => `<div class="settings-line"><span class="ent"><a class="ent-link" href="#" data-act="open_entity" data-entity="${esc(en.entity_id)}" title="${esc(t("open_entity"))}"><code>${esc(en.entity_id)}</code><ha-icon icon="mdi:open-in-new"></ha-icon></a>${
          en.name ? `<span class="muted">${esc(en.name)}</span>` : ""
        }</span><button class="btn icon" data-act="copy" data-text="${esc(en.entity_id)}" title="${esc(t("copy"))}" aria-label="${esc(t("copy"))}"><ha-icon icon="mdi:content-copy"></ha-icon></button></div>`
      )
      .join("");
    return `${manual}<div class="ent-list">${lines}</div>
      <div class="toolbar"><button class="btn small" data-act="copy_all"><ha-icon icon="mdi:content-copy"></ha-icon>${esc(t("copy_all"))}</button>${
        this._haDeviceId
          ? `<button class="btn small" data-act="open_ha_device" data-device="${esc(this._haDeviceId)}"><ha-icon icon="mdi:open-in-new"></ha-icon>${esc(t("open_device"))}</button>`
          : ""
      }</div>
      <div class="hint">${esc(t("entities_hint"))}</div>`;
  }

  _optionField(ieee, opt, current) {
    const key = `opt:${ieee}:${opt.property}`;
    const val = key in this._drafts ? this._drafts[key] : current;
    const label = `${opt.label}${opt.unit ? ` (${opt.unit})` : ""}`;
    const help = opt.description ? `<span class="help">${esc(opt.description)}</span>` : "";
    const attrs = `data-draft="${esc(key)}" data-fk="${esc(key)}"`;
    if (opt.type === "binary") {
      const checked = val === opt.value_on || val === true;
      return `<div class="field"><label class="field inline" style="padding:0"><input type="checkbox" ${attrs} ${checked ? "checked" : ""} />${esc(label)}</label>${help}</div>`;
    }
    if (opt.type === "enum" && Array.isArray(opt.values)) {
      return `<div class="field"><label>${esc(label)}</label><select ${attrs}>${
        val === undefined || val === null || val === "" ? '<option value="" selected>–</option>' : ""
      }${opt.values.map((v) => `<option value="${esc(v)}" ${String(v) === String(val) ? "selected" : ""}>${esc(v)}</option>`).join("")}</select>${help}</div>`;
    }
    if (opt.type === "numeric" && this._expActive("expose_numeric_edit")) {
      const ctl = this._numControl(key, { min: opt.min, max: opt.max, step: opt.step, value: val ?? "", label: opt.label });
      return `<div class="field"><label>${esc(label)}</label>${ctl}${help}</div>`;
    }
    if (opt.type === "numeric") {
      const bounds = `${opt.min !== null && opt.min !== undefined ? ` min="${esc(opt.min)}"` : ""}${opt.max !== null && opt.max !== undefined ? ` max="${esc(opt.max)}"` : ""}${opt.step ? ` step="${esc(opt.step)}"` : ' step="any"'}`;
      return `<div class="field"><label>${esc(label)}</label><input type="number" ${attrs}${bounds} value="${esc(val ?? "")}" />${help}</div>`;
    }
    return `<div class="field"><label>${esc(label)}</label><input type="text" ${attrs} value="${esc(val ?? "")}" />${help}</div>`;
  }

  _renderPopup(force = false) {
    const backdrop = this.shadowRoot.getElementById("backdrop");
    const popup = this.shadowRoot.getElementById("popup");
    if (!backdrop || !popup) return;
    if (this._selected && popup.querySelector("dialog[open]")) return;
    if (!this._selected || !this._data) {
      backdrop.hidden = true;
      return;
    }
    const d = this._allDevices().find((x) => x.ieee === this._selected);
    if (!d) {
      this._closePopup();
      return;
    }
    this._haDeviceId = d.ha_device_id || "";
    const det = d.missing ? undefined : this._details[d.ieee];
    const sig = JSON.stringify([d, det, this._confirming, this._readOnly, this._data.groups, [...this._pending], this._manualCopy, this._expActive("expose_numeric_edit"), this._expActive("device_images"), this._imgBusy, this._thumbRev]);
    if (!force && sig === this._popupSig && !backdrop.hidden) return;
    this._popupSig = sig;

    const focus = this._captureFocus();
    const scroll = popup.scrollTop;
    const exScroll = popup.querySelector(".ex-list")?.scrollTop ?? 0;
    const ro = this._readOnly;
    const t = (k, v) => this._t(k, v);
    const sections = [];

    sections.push(this._accordion("p:info", "mdi:information-outline", t("sec_info"), this._infoLines(d), { open: true }));

    // Eigenes Bild (experimentell, seit 1.5.0): ein einziger eingeklappter Abschnitt
    if (!d.missing && !ro && this._expActive("device_images")) {
      const custom = d.custom_image === true;
      const full = custom && typeof det?.image === "string" && SAFE_IMG_RE.test(det.image) ? det.image : "";
      const preview = full
        ? `<img class="img-preview" src="${full}" alt="" />`
        : this._deviceImage(d, "img-preview") || `<span class="img-preview ph"><ha-icon icon="mdi:image-outline"></ha-icon></span>`;
      const busy = this._imgBusy === d.ieee;
      const btn = (act, icon, label) =>
        `<button class="btn small" data-act="${act}" data-ieee="${esc(d.ieee)}"${busy ? " disabled" : ""}><ha-icon icon="${icon}"></ha-icon>${esc(label)}</button>`;
      const remove = custom ? this._confirmButton(`img_remove:${d.ieee}`, "img_remove", `data-ieee="${esc(d.ieee)}"`, t("img_remove"), "btn danger small") : "";
      sections.push(
        this._accordion(
          "p:image",
          "mdi:image-outline",
          t("img_title"),
          `${this._expLine("device_images")}<div class="img-edit">${preview}<div class="img-actions">${btn("img_upload", "mdi:upload", t("img_upload"))}${btn("img_camera", "mdi:camera", t("img_camera"))}${remove}</div></div><div class="hint">${esc(t("img_hint"))}</div>`,
          { meta: custom ? "✓" : "" }
        )
      );
    }

    if (d.missing) {
      const forget = ro
        ? ""
        : `<div class="toolbar">${this._confirmButton(`forget:${d.ieee}`, "forget_missing", `data-ieee="${esc(d.ieee)}"`, t("forget"), "btn danger small")}</div>`;
      const haLink = d.ha_device_id
        ? `<div class="toolbar"><button class="btn small" data-act="open_ha_device" data-device="${esc(d.ha_device_id)}"><ha-icon icon="mdi:open-in-new"></ha-icon>${esc(t("open_device"))}</button></div>`
        : "";
      sections.push(
        this._accordion("p:missing", "mdi:help-network-outline", t("missing_badge"), `<div class="hint">${esc(t("missing_popup_hint"))}</div>${haLink}${forget}`, { open: true })
      );
    }

    if (!d.missing && d.has_exposes) {
      sections.push(
        this._accordion("p:exposes", "mdi:format-list-bulleted", t("sec_exposes"), this._exposesBody(det, d.ieee), {
          meta: det?.exposes ? String(det.exposes.length) : "",
        })
      );
    }

    sections.push(
      this._accordion("p:entities", "mdi:code-braces", t("sec_entities"), this._entitiesBody(det), {
        meta: det?.entities?.length ? String(det.entities.length) : "",
      })
    );

    if (!d.missing && !d.disabled) {
      const sw = `<button class="sw ${d.ignore_offline ? "on" : ""}" role="switch" aria-checked="${!!d.ignore_offline}" aria-label="${esc(t("ignore_offline"))}" data-act="ignore_offline" data-ieee="${esc(d.ieee)}"${ro ? " disabled" : ""}><span class="knob"></span></button>`;
      sections.push(
        this._accordion(
          "p:monitor",
          "mdi:eye-off-outline",
          t("sec_monitor"),
          `<div class="settings-line"><span>${esc(t("ignore_offline"))}</span>${sw}</div><div class="hint">${esc(t("ignore_offline_hint"))}</div>`,
          { meta: d.ignore_offline ? "✓" : "" }
        )
      );
    }

    if (!ro) {
      const commentDraft = String(this._draft(`comment:${d.ieee}`, d.comment || ""));
      sections.push(
        this._accordion(
          "p:comment",
          "mdi:comment-text-outline",
          t("sec_comment"),
          `<div class="field"><label>${esc(t("f_comment"))}</label>
             <textarea class="comment-edit" rows="3" maxlength="500" data-draft="comment:${esc(d.ieee)}" data-fk="comment" placeholder="${esc(t("comment_ph"))}">${esc(commentDraft)}</textarea>
             <div class="help">${esc(t("comment_hint"))}</div></div>
           <div class="toolbar"><button class="btn primary small" data-act="comment_save">${esc(t("save"))}</button></div>`
        )
      );
      const entities = det?.entities?.length
        ? `<div class="hint">${esc(t("rename_entities_hint", { n: det.entities.length }))}</div><div class="timeline" style="max-height:140px">${det.entities
            .map((en) => `<div class="timeline-item"><span>${esc(en.entity_id)}</span></div>`)
            .join("")}</div>`
        : det?.loading
          ? `<div class="hint">${esc(t("loading"))}</div>`
          : "";
      sections.push(
        this._accordion(
          "p:rename",
          "mdi:rename-box",
          t("rename"),
          `<div class="field"><label>${esc(t("new_name"))}</label><div class="field-row">
             <input type="text" data-draft="rename:${esc(d.ieee)}" data-fk="rename" value="${esc(this._draft(`rename:${d.ieee}`, d.name))}" />
             <button class="btn primary small" data-act="rename">${esc(t("save"))}</button></div></div>${entities}`
        )
      );
    }

    if (!ro && d.has_options) {
      let body;
      if (!det || det.loading) body = `<div class="hint">${esc(t("loading"))}</div>`;
      else if (det.error) body = `<div class="hint err">${esc(det.error)}</div>`;
      else if (!det.options_schema.length) body = `<div class="hint">${esc(t("no_options"))}</div>`;
      else
        body = `${det.options_schema.some((o) => /num/i.test(String(o.type))) ? this._expLine("expose_numeric_edit") : ""}${det.options_schema.map((o) => this._optionField(d.ieee, o, det.options?.[o.property])).join("")}
          <div class="toolbar"><button class="btn primary" data-act="options_save">${esc(t("save"))}</button></div>
          <div class="hint">${esc(t("options_device_hint"))}</div>`;
      sections.push(this._accordion("p:options", "mdi:tune-variant", t("sec_device_options"), body));
    }

    const ota = d.ota;
    const otaBody = ota.capable
      ? `<div class="settings-line"><span>${this._otaPill(ota)}</span><span class="settings-value">${esc(ota.installed ?? "–")} → ${esc(ota.latest ?? "–")}</span></div>${
          ro
            ? ""
            : `<div class="toolbar"><button class="btn" data-act="ota_check">${esc(t("check"))}</button>
               <button class="btn primary" data-act="ota_update" data-confirm="ota_update:${esc(d.ieee)}" ${ota.state === "available" ? "" : "disabled"}>${esc(this._confirmLabel(`ota_update:${d.ieee}`, t("update_now")))}</button></div>
               <div class="hint">${esc(t("update_confirm"))}</div>`
        }`
      : `<div class="hint">${esc(t("ota_unsupported"))}</div>`;
    sections.push(this._accordion("p:ota", "mdi:update", t("sec_firmware"), otaBody, { meta: ota.capable ? t(`ota_${ota.state || "unknown"}`) : "" }));

    // Bindings
    const bindLines = d.bindings.length
      ? d.bindings
          .map((b) => `<div class="settings-line"><span>${esc(b.cluster)} <span class="muted">→</span> ${esc(b.target)}</span>${
            ro ? "" : this._confirmButton(`unbind:${d.ieee}:${b.cluster}:${b.target_ref}`, "unbind", `data-ieee="${esc(d.ieee)}" data-target="${esc(b.target_ref)}" data-cluster="${esc(b.cluster)}"`, t("unbind"), "btn small danger")
          }</div>`)
          .join("")
      : `<div class="hint">${esc(t("no_bindings_device"))}</div>`;
    let bindForm = "";
    if (!ro) {
      const others = this._data.devices.filter((x) => x.ieee !== d.ieee);
      const clusters = d.out_clusters.length ? d.out_clusters : ["genOnOff", "genLevelCtrl", "lightingColorCtrl"];
      bindForm = `<div class="field"><label>${esc(t("bind_target"))}</label>
          <select data-draft="bt:${esc(d.ieee)}" data-fk="bt">
            <option value="">–</option>
            ${others.map((x) => `<option value="${esc(x.ieee)}" ${this._draft(`bt:${d.ieee}`) === x.ieee ? "selected" : ""}>${esc(x.name)}</option>`).join("")}
            ${this._data.groups.map((g) => `<option value="group:${g.id}" ${this._draft(`bt:${d.ieee}`) === `group:${g.id}` ? "selected" : ""}>${esc(t("group"))}: ${esc(g.name)}</option>`).join("")}
          </select></div>
        <div class="clusters">${clusters.map((c) => `<label><input type="checkbox" data-draft="bc:${esc(d.ieee)}:${esc(c)}" ${this._draft(`bc:${d.ieee}:${c}`, false) ? "checked" : ""} />${esc(c)}</label>`).join("")}</div>
        <div class="toolbar"><button class="btn" data-act="bind"><ha-icon icon="mdi:link-variant-plus"></ha-icon>${esc(t("bind"))}</button></div>
        <div class="hint">${esc(t("bind_hint"))}</div>`;
    }
    sections.push(this._accordion("p:bindings", "mdi:link-variant", t("tab_bindings"), bindLines + bindForm, { meta: String(d.bindings.length) }));

    // Gruppen
    const mine = this._data.groups.filter((g) => g.members.some((m) => m.ieee === d.ieee));
    const rest = this._data.groups.filter((g) => !mine.includes(g));
    const groupLines = mine.length
      ? mine.map((g) => `<div class="settings-line"><span>${esc(g.name)}</span>${ro ? "" : `<button class="btn icon" title="${esc(t("remove_member"))}" data-act="group_member_remove" data-gid="${g.id}" data-ieee="${esc(d.ieee)}"><ha-icon icon="mdi:close"></ha-icon></button>`}</div>`).join("")
      : `<div class="hint">${esc(t("no_groups_device"))}</div>`;
    const groupAdd = ro || !rest.length
      ? ""
      : `<div class="field-row"><select data-draft="pg:${esc(d.ieee)}" data-fk="pg"><option value="">–</option>${rest.map((g) => `<option value="${g.id}" ${String(this._draft(`pg:${d.ieee}`)) === String(g.id) ? "selected" : ""}>${esc(g.name)}</option>`).join("")}</select>
         <button class="btn small" data-act="popup_group_add">${esc(t("add"))}</button></div>`;
    sections.push(this._accordion("p:groups", "mdi:group", t("tab_groups"), groupLines + groupAdd, { meta: String(mine.length) }));

    if (!ro) {
      sections.push(
        this._accordion(
          "p:remove",
          "mdi:delete-outline",
          t("sec_remove"),
          `<div class="hint">${esc(t("remove_hint"))}</div>
           <div class="field inline"><input type="checkbox" id="force" data-draft="force:${esc(d.ieee)}" ${this._draft(`force:${d.ieee}`, false) ? "checked" : ""} /><label for="force">${esc(t("force_remove"))}</label></div>
           <div class="toolbar">${this._confirmButton(`remove:${d.ieee}`, "remove", "", t("remove"), "btn danger")}</div>`,
          { cls: "danger" }
        )
      );
    }

    if (d.missing) sections.splice(2);
    const headImg = this._deviceImage(d);
    const popupHtml = `<div class="popup-head">${headImg}<ha-icon icon="${DEVICE_ICON[d.type] || "mdi:zigbee"}"${headImg ? " hidden" : ""}></ha-icon>
        <span class="popup-title">${esc(d.name)}</span>${
          d.ha_device_id
            ? `<button class="popup-close" data-act="open_ha_device" data-device="${esc(d.ha_device_id)}" title="${esc(t("open_device"))}" aria-label="${esc(t("open_device"))}"><ha-icon icon="mdi:open-in-new"></ha-icon></button>`
            : ""
        }${
          det?.entities?.length
            ? `<button class="popup-close" data-act="copy_all" title="${esc(t("copy_entities"))}" aria-label="${esc(t("copy_entities"))}"><ha-icon icon="mdi:content-copy"></ha-icon></button>`
            : ""
        }
        <button class="popup-close" data-act="close" aria-label="${esc(t("close"))}"><ha-icon icon="mdi:close"></ha-icon></button></div>
      <div class="popup-body">${
        d.comment
          ? `<div class="popup-desc"><ha-icon icon="mdi:text-box-outline"></ha-icon><div><div class="popup-desc-label">${esc(t("f_comment"))}</div><div class="popup-desc-text">${esc(d.comment)}</div></div></div>`
          : ""
      }${sections.join("")}</div>`;
    backdrop.hidden = false;
    // Ein frisch gezeichnetes <details open> löst selbst ein "toggle" aus; der zentrale Handler
    // in _build() wertet nur echte Änderungen aus (sonst Endlosschleife beim Neuzeichnen).
    morphInto(popup, popupHtml, this.shadowRoot.activeElement);
    this._decorate(popup);
    popup.scrollTop = scroll;
    if (this._manualFocus) {
      this._manualFocus = false;
      const manual = popup.querySelector(".manual-copy");
      if (manual) {
        manual.focus({ preventScroll: true });
        manual.select();
      }
    }
    const exList = popup.querySelector(".ex-list");
    if (exList) exList.scrollTop = exScroll;
    this._restoreFocus(focus);
  }
}

if (!customElements.get("zigbee2mqtt-manager-card")) {
  customElements.define("zigbee2mqtt-manager-card", Zigbee2MqttManagerCard);
}

/**
 * zigbee2mqtt-manager-card-editor
 * --------------------------------
 * Grafischer Karten-Editor auf Basis von <ha-form> (wie bei fritzbox-anrufe):
 * die vielen Einstellungen sind in auf-/zuklappbare Gruppen (Akkordeon) sortiert,
 * `flatten: true` hält die gespeicherte Konfiguration flach (identische
 * YAML-Schlüssel). "Farben" ist ein natives <details> mit grafischer
 * Farbauswahl, Textfeld für beliebige CSS-Werte und "Alle zurücksetzen".
 */

// Texte des Karteneditors je Sprache (Deutsch ist die Referenz, Englisch der Rückfall).
// sr / sr-Latn: noch keine Editor-Übersetzung -> Englisch. ro: nicht von Muttersprachlern geprüft.
const EDITOR_I18N = {
  de: {
    title: "Titel", entry_id: "Instanz (Stick)", show_title: "Überschrift (Titel) anzeigen",
    show_title_icon: "Symbol der Integration neben dem Titel anzeigen",
    show_devices: "Kategorie 'Geräte' anzeigen", show_battery: "Kategorie 'Batterie' anzeigen", show_updates: "Kategorie 'Updates' anzeigen",
    show_groups: "Kategorie 'Gruppen' anzeigen", show_bindings: "Kategorie 'Bindings' anzeigen", show_bridge: "Kategorie 'Einstellungen' anzeigen", show_statistics: "Kategorie 'Statistik' anzeigen",
    show_network: "Kategorie 'Netzwerk' anzeigen", default_tab: "Beim Öffnen anzeigen",
    max_rows: "Max. Zeilen je Liste (0 = alle)", zoom: "Zoomfaktor der Karte (z. B. für Wandtablets)",
    show_stats: "Statistik-Chips (Geräte/Offline/Batterie/Updates) anzeigen", show_images: "Gerätebilder von zigbee2mqtt.io anzeigen",
    show_search: "Suchfeld anzeigen", show_filter_bar: "Sortierung auf der Karte anzeigen", default_sort: "Standard-Sortierung der Geräteliste",
    show_group_by: "Auswahl 'Gruppieren' anzeigen (Hersteller / Geräteklasse)", default_group_by: "Standard-Gruppierung der Listen",
    show_filters: "Filter-Bereich anzeigen (Status, Batterie, Signal, …)", show_model: "Modell anzeigen", show_vendor: "Hersteller anzeigen",
    show_ieee: "IEEE-Adresse anzeigen", show_lqi: "Signalqualität anzeigen", show_area: "Raum (aus Home Assistant) anzeigen",
    show_description: "Beschreibung aus Zigbee2MQTT in der Liste anzeigen", show_battery_value: "Batteriestand anzeigen", show_last_seen: "'Zuletzt gesehen' anzeigen",
    read_only: "Nur lesen (alle Bedienelemente zum Ändern ausblenden)", show_pairing: "Pairing-Schaltfläche in der Geräteliste anzeigen",
    show_network_link: "Knopf 'Netzwerk' (Zigbee2MQTT-Netzwerkkarte) anzeigen", network_url: "Adresse der Netzwerkkarte (optional)",
    h_entry_id: "Welche Zigbee2MQTT-Instanz diese Karte anzeigt. „Automatisch“: Gibt es mehrere Instanzen, erscheint oben in der Karte ein Umschalter. Für eine Karte je Stick hier die Instanz festlegen.",
    h_title: "Leer lassen, um keine Überschrift anzuzeigen.",
    h_show_title_icon: "Zeigt das Symbol der Integration links vom Titel. Wirkt nur, wenn der Titel angezeigt wird.",
    h_show_images: "Die Bilder werden direkt im Browser von www.zigbee2mqtt.io geladen. Ausschalten, wenn keine externen Anfragen gewünscht sind – es erscheinen dann die Symbole.",
    h_max_rows: "Bei gesetztem Wert erscheint unter der Liste 'Weitere anzeigen'. Bei aktiver Gruppierung gilt die Begrenzung nicht.",
    h_default_group_by: "Gilt für Geräte, Batterie und Updates. In der Karte lässt sich die Gruppierung jederzeit umstellen.",
    h_network_url: "Leer = Adresse aus den Integrations-Optionen bzw. die Zigbee2MQTT-App in der Seitenleiste. Erlaubt sind https://… oder ein Pfad in Home Assistant wie /a0d7b954_zigbee2mqtt.",
    h_read_only: "Blendet Umbenennen, Optionen, Firmware-Installation, Gruppen-/Binding-Änderungen, Pairing und Neustart aus. Zusätzlich sind Aktionen ohnehin Administratoren vorbehalten.",
    sec_categories: "Kategorien", sec_appearance: "Darstellung", sec_columns: "Spalten der Geräteliste", sec_edit: "Bearbeiten", sec_network: "Netzwerk", sec_colors: "Farben",
    colors_reset: "Alle Farben zurücksetzen", auto_instance: "Automatisch (Umschalter in der Karte)", not_loaded: "nicht geladen",
    card: "Karte", integration: "Integration", new_version: "Neue Version verfügbar: {v} – Update über HACS",
    version_mismatch: "Karte und Integration haben unterschiedliche Versionen – Browser neu laden (Strg+F5)", current: "Aktuell",
    color_in_use: "Aktuell verwendet: {c}", color_in_use_default: "Aktuell verwendet (Standard): {c}", swatch_aria: "{l} (grafische Auswahl)",
    c_color_tab_active: "Aktiver Tab / Primäraktionen", c_color_success: "Gut (online, Signal gut, Batterie voll, aktuell)",
    c_color_warning: "Warnung (Batterie niedrig, Signal mittel, Update läuft)", c_color_error: "Fehler (offline, Batterie kritisch, Signal schwach)",
    c_color_info: "Update verfügbar (Firmware, App-Version)", c_color_row_icon: "Symbole in allen Listen (überschreibt Kategorie-Symbolfarben)",
    c_color_live_banner: "Banner-Hintergrund (Pairing, Firmware-Auftrag)", cat_icon: "Symbol Kategorie '{t}'",
    cat_note: "Standard: folgt der Tab-Farbe (aktiv/inaktiv) – hier unabhängig vom Tab-Status fest einstellbar. Färbt auch die Zeilen-Symbole der Kategorie.",
    // Experimentell (seit 1.4.0)
    list_columns: "Spalten der Geräteliste",
    h_list_columns: "Automatisch richtet die Spalten nach der Breite; auf schmalen Karten bleibt es eine Spalte.",
    cols_auto: "Automatisch",
  },
  en: {
    title: "Title", entry_id: "Instance (stick)", show_title: "Show heading (title)",
    show_title_icon: "Show the integration icon next to the title",
    show_devices: "Show category 'Devices'", show_battery: "Show category 'Battery'", show_updates: "Show category 'Updates'",
    show_groups: "Show category 'Groups'", show_bindings: "Show category 'Bindings'", show_bridge: "Show category 'Settings'", show_statistics: "Show category 'Statistics'",
    show_network: "Show category 'Network'", default_tab: "Show on open",
    max_rows: "Max. rows per list (0 = all)", zoom: "Card zoom factor (e.g. for wall tablets)",
    show_stats: "Show statistic chips (devices/offline/battery/updates)", show_images: "Show device images from zigbee2mqtt.io",
    show_search: "Show search field", show_filter_bar: "Show sorting on the card", default_sort: "Default sorting of the device list",
    show_group_by: "Show 'Group by' selection (vendor / device class)", default_group_by: "Default grouping of the lists",
    show_filters: "Show filter area (status, battery, signal, …)", show_model: "Show model", show_vendor: "Show vendor",
    show_ieee: "Show IEEE address", show_lqi: "Show signal quality", show_area: "Show area (from Home Assistant)",
    show_description: "Show description from Zigbee2MQTT in the list", show_battery_value: "Show battery level", show_last_seen: "Show 'Last seen'",
    read_only: "Read only (hide all controls that change something)", show_pairing: "Show pairing button in the device list",
    show_network_link: "Show 'Network' button (Zigbee2MQTT network map)", network_url: "Address of the network map (optional)",
    h_entry_id: "Which Zigbee2MQTT instance this card shows. “Automatic”: with several instances a switcher appears at the top of the card. Set the instance here for one card per stick.",
    h_title: "Leave empty to show no heading.",
    h_show_title_icon: "Shows the integration icon to the left of the title. Only has an effect while the title is shown.",
    h_show_images: "The images are loaded by the browser directly from www.zigbee2mqtt.io. Turn off if you do not want external requests – icons are shown instead.",
    h_max_rows: "When set, 'Show more' appears below the list. The limit does not apply while grouping is active.",
    h_default_group_by: "Applies to devices, battery and updates. Grouping can be changed on the card at any time.",
    h_network_url: "Empty = address from the integration options or the Zigbee2MQTT app in the sidebar. Allowed: https://… or a Home Assistant path like /a0d7b954_zigbee2mqtt.",
    h_read_only: "Hides rename, options, firmware installation, group/binding changes, pairing and restart. Actions are reserved for administrators anyway.",
    sec_categories: "Categories", sec_appearance: "Appearance", sec_columns: "Device list columns", sec_edit: "Editing", sec_network: "Network", sec_colors: "Colors",
    colors_reset: "Reset all colors", auto_instance: "Automatic (switcher on the card)", not_loaded: "not loaded",
    card: "Card", integration: "Integration", new_version: "New version available: {v} – update via HACS",
    version_mismatch: "Card and integration have different versions – reload the browser (Ctrl+F5)", current: "Up to date",
    color_in_use: "Currently used: {c}", color_in_use_default: "Currently used (default): {c}", swatch_aria: "{l} (color picker)",
    c_color_tab_active: "Active tab / primary actions", c_color_success: "Good (online, good signal, battery full, up to date)",
    c_color_warning: "Warning (battery low, medium signal, update running)", c_color_error: "Error (offline, battery critical, weak signal)",
    c_color_info: "Update available (firmware, app version)", c_color_row_icon: "Icons in all lists (overrides category icon colors)",
    c_color_live_banner: "Banner background (pairing, firmware job)", cat_icon: "Icon of category '{t}'",
    cat_note: "Default: follows the tab color (active/inactive) – can be fixed here regardless of the tab state. Also colors the row icons of the category.",
    // Experimentell (seit 1.4.0)
    list_columns: "Device list columns",
    h_list_columns: "Automatic adapts the columns to the width; narrow cards keep a single column.",
    cols_auto: "Automatic",
  },
  nl: {
    title: "Titel", entry_id: "Instantie (stick)", show_title: "Kop (titel) tonen",
    show_title_icon: "Pictogram van de integratie naast de titel tonen",
    show_devices: "Categorie 'Apparaten' tonen", show_battery: "Categorie 'Batterij' tonen", show_updates: "Categorie 'Updates' tonen",
    show_groups: "Categorie 'Groepen' tonen", show_bindings: "Categorie 'Bindings' tonen", show_bridge: "Categorie 'Instellingen' tonen", show_statistics: "Categorie 'Statistieken' tonen",
    show_network: "Categorie 'Netwerk' tonen", default_tab: "Tonen bij openen",
    max_rows: "Max. regels per lijst (0 = alle)", zoom: "Zoomfactor van de kaart (bijv. voor wandtablets)",
    show_stats: "Statistiekchips (apparaten/offline/batterij/updates) tonen", show_images: "Apparaatafbeeldingen van zigbee2mqtt.io tonen",
    show_search: "Zoekveld tonen", show_filter_bar: "Sortering op de kaart tonen", default_sort: "Standaardsortering van de apparatenlijst",
    show_group_by: "Keuze 'Groeperen' tonen (fabrikant / apparaatklasse)", default_group_by: "Standaardgroepering van de lijsten",
    show_filters: "Filtergebied tonen (status, batterij, signaal, …)", show_model: "Model tonen", show_vendor: "Fabrikant tonen",
    show_ieee: "IEEE-adres tonen", show_lqi: "Signaalkwaliteit tonen", show_area: "Ruimte (uit Home Assistant) tonen",
    show_description: "Beschrijving uit Zigbee2MQTT in de lijst tonen", show_battery_value: "Batterijniveau tonen", show_last_seen: "'Laatst gezien' tonen",
    read_only: "Alleen lezen (alle bedieningselementen om te wijzigen verbergen)", show_pairing: "Pairing-knop in de apparatenlijst tonen",
    show_network_link: "Knop 'Netwerk' (Zigbee2MQTT-netwerkkaart) tonen", network_url: "Adres van de netwerkkaart (optioneel)",
    h_entry_id: "Welke Zigbee2MQTT-instantie deze kaart toont. „Automatisch“: bij meerdere instanties verschijnt bovenaan de kaart een schakelaar. Stel hier de instantie in voor één kaart per stick.",
    h_title: "Leeg laten om geen kop te tonen.",
    h_show_title_icon: "Toont het pictogram van de integratie links van de titel. Werkt alleen als de titel wordt getoond.",
    h_show_images: "De afbeeldingen worden rechtstreeks door de browser van www.zigbee2mqtt.io geladen. Uitschakelen als je geen externe verzoeken wilt – er verschijnen dan pictogrammen.",
    h_max_rows: "Bij een ingestelde waarde verschijnt onder de lijst 'Meer tonen'. Bij actieve groepering geldt de beperking niet.",
    h_default_group_by: "Geldt voor apparaten, batterij en updates. Op de kaart kan de groepering altijd worden gewijzigd.",
    h_network_url: "Leeg = adres uit de integratieopties of de Zigbee2MQTT-app in de zijbalk. Toegestaan: https://… of een pad in Home Assistant zoals /a0d7b954_zigbee2mqtt.",
    h_read_only: "Verbergt hernoemen, opties, firmware-installatie, groeps-/bindingwijzigingen, pairing en herstart. Acties zijn sowieso voorbehouden aan beheerders.",
    sec_categories: "Categorieën", sec_appearance: "Weergave", sec_columns: "Kolommen van de apparatenlijst", sec_edit: "Bewerken", sec_network: "Netwerk", sec_colors: "Kleuren",
    colors_reset: "Alle kleuren terugzetten", auto_instance: "Automatisch (schakelaar op de kaart)", not_loaded: "niet geladen",
    card: "Kaart", integration: "Integratie", new_version: "Nieuwe versie beschikbaar: {v} – update via HACS",
    version_mismatch: "Kaart en integratie hebben verschillende versies – browser opnieuw laden (Ctrl+F5)", current: "Actueel",
    color_in_use: "Momenteel gebruikt: {c}", color_in_use_default: "Momenteel gebruikt (standaard): {c}", swatch_aria: "{l} (kleurkiezer)",
    c_color_tab_active: "Actieve tab / hoofdacties", c_color_success: "Goed (online, goed signaal, batterij vol, actueel)",
    c_color_warning: "Waarschuwing (batterij laag, gemiddeld signaal, update bezig)", c_color_error: "Fout (offline, batterij kritiek, zwak signaal)",
    c_color_info: "Update beschikbaar (firmware, app-versie)", c_color_row_icon: "Pictogrammen in alle lijsten (overschrijft categoriekleuren)",
    c_color_live_banner: "Bannerachtergrond (pairing, firmwareopdracht)", cat_icon: "Pictogram categorie '{t}'",
    cat_note: "Standaard: volgt de tabkleur (actief/inactief) – hier los van de tabstatus in te stellen. Kleurt ook de regelpictogrammen van de categorie.",
    // Experimentell (seit 1.4.0)
    list_columns: "Kolommen van de apparatenlijst",
    h_list_columns: "Automatisch past de kolommen aan de breedte aan; op smalle kaarten blijft het één kolom.",
    cols_auto: "Automatisch",
  },
  fr: {
    title: "Titre", entry_id: "Instance (clé)", show_title: "Afficher l'en-tête (titre)",
    show_title_icon: "Afficher l'icône de l'intégration à côté du titre",
    show_devices: "Afficher la catégorie « Appareils »", show_battery: "Afficher la catégorie « Batterie »", show_updates: "Afficher la catégorie « Mises à jour »",
    show_groups: "Afficher la catégorie « Groupes »", show_bindings: "Afficher la catégorie « Bindings »", show_bridge: "Afficher la catégorie « Paramètres »", show_statistics: "Afficher la catégorie « Statistiques »",
    show_network: "Afficher la catégorie « Réseau »", default_tab: "Afficher à l'ouverture",
    max_rows: "Lignes max. par liste (0 = toutes)", zoom: "Facteur de zoom de la carte (p. ex. pour tablettes murales)",
    show_stats: "Afficher les puces de statistiques (appareils/hors ligne/batterie/mises à jour)", show_images: "Afficher les images des appareils depuis zigbee2mqtt.io",
    show_search: "Afficher le champ de recherche", show_filter_bar: "Afficher le tri sur la carte", default_sort: "Tri par défaut de la liste d'appareils",
    show_group_by: "Afficher le choix « Grouper » (fabricant / classe d'appareil)", default_group_by: "Regroupement par défaut des listes",
    show_filters: "Afficher la zone de filtres (état, batterie, signal, …)", show_model: "Afficher le modèle", show_vendor: "Afficher le fabricant",
    show_ieee: "Afficher l'adresse IEEE", show_lqi: "Afficher la qualité du signal", show_area: "Afficher la pièce (depuis Home Assistant)",
    show_description: "Afficher la description de Zigbee2MQTT dans la liste", show_battery_value: "Afficher le niveau de batterie", show_last_seen: "Afficher « Dernière vue »",
    read_only: "Lecture seule (masquer toutes les commandes de modification)", show_pairing: "Afficher le bouton d'appairage dans la liste d'appareils",
    show_network_link: "Afficher le bouton « Réseau » (carte du réseau Zigbee2MQTT)", network_url: "Adresse de la carte du réseau (facultatif)",
    h_entry_id: "Quelle instance Zigbee2MQTT cette carte affiche. « Automatique » : avec plusieurs instances, un sélecteur apparaît en haut de la carte. Définissez ici l'instance pour une carte par clé.",
    h_title: "Laisser vide pour ne pas afficher d'en-tête.",
    h_show_title_icon: "Affiche l'icône de l'intégration à gauche du titre. N'a d'effet que si le titre est affiché.",
    h_show_images: "Les images sont chargées directement par le navigateur depuis www.zigbee2mqtt.io. Désactiver si vous ne voulez pas de requêtes externes – des icônes s'affichent alors.",
    h_max_rows: "Si une valeur est définie, « Afficher plus » apparaît sous la liste. La limite ne s'applique pas lorsque le regroupement est actif.",
    h_default_group_by: "S'applique aux appareils, à la batterie et aux mises à jour. Le regroupement peut être modifié à tout moment sur la carte.",
    h_network_url: "Vide = adresse des options de l'intégration ou application Zigbee2MQTT de la barre latérale. Autorisé : https://… ou un chemin Home Assistant comme /a0d7b954_zigbee2mqtt.",
    h_read_only: "Masque renommer, options, installation du firmware, modifications de groupes/bindings, appairage et redémarrage. Les actions sont de toute façon réservées aux administrateurs.",
    sec_categories: "Catégories", sec_appearance: "Apparence", sec_columns: "Colonnes de la liste d'appareils", sec_edit: "Modification", sec_network: "Réseau", sec_colors: "Couleurs",
    colors_reset: "Réinitialiser toutes les couleurs", auto_instance: "Automatique (sélecteur dans la carte)", not_loaded: "non chargée",
    card: "Carte", integration: "Intégration", new_version: "Nouvelle version disponible : {v} – mise à jour via HACS",
    version_mismatch: "La carte et l'intégration ont des versions différentes – recharger le navigateur (Ctrl+F5)", current: "À jour",
    color_in_use: "Actuellement utilisé : {c}", color_in_use_default: "Actuellement utilisé (par défaut) : {c}", swatch_aria: "{l} (sélecteur de couleur)",
    c_color_tab_active: "Onglet actif / actions principales", c_color_success: "Bon (en ligne, bon signal, batterie pleine, à jour)",
    c_color_warning: "Avertissement (batterie faible, signal moyen, mise à jour en cours)", c_color_error: "Erreur (hors ligne, batterie critique, signal faible)",
    c_color_info: "Mise à jour disponible (firmware, version de l'app)", c_color_row_icon: "Icônes dans toutes les listes (remplace les couleurs de catégorie)",
    c_color_live_banner: "Fond de la bannière (appairage, tâche de firmware)", cat_icon: "Icône de la catégorie « {t} »",
    cat_note: "Par défaut : suit la couleur de l'onglet (actif/inactif) – réglable ici indépendamment de l'état de l'onglet. Colore aussi les icônes de ligne de la catégorie.",
    // Experimentell (seit 1.4.0)
    list_columns: "Colonnes de la liste d'appareils",
    h_list_columns: "Automatique adapte les colonnes à la largeur ; sur les cartes étroites, il reste une seule colonne.",
    cols_auto: "Automatique",
  },
  es: {
    title: "Título", entry_id: "Instancia (stick)", show_title: "Mostrar encabezado (título)",
    show_title_icon: "Mostrar el icono de la integración junto al título",
    show_devices: "Mostrar categoría 'Dispositivos'", show_battery: "Mostrar categoría 'Batería'", show_updates: "Mostrar categoría 'Actualizaciones'",
    show_groups: "Mostrar categoría 'Grupos'", show_bindings: "Mostrar categoría 'Bindings'", show_bridge: "Ajustesrar categoría 'Ajustes'", show_statistics: "Mostrar categoría 'Estadísticas'",
    show_network: "Mostrar categoría 'Red'", default_tab: "Mostrar al abrir",
    max_rows: "Máx. filas por lista (0 = todas)", zoom: "Factor de zoom de la tarjeta (p. ej. para tabletas de pared)",
    show_stats: "Mostrar chips de estadísticas (dispositivos/sin conexión/batería/actualizaciones)", show_images: "Mostrar imágenes de dispositivos de zigbee2mqtt.io",
    show_search: "Mostrar campo de búsqueda", show_filter_bar: "Mostrar la ordenación en la tarjeta", default_sort: "Ordenación predeterminada de la lista de dispositivos",
    show_group_by: "Mostrar selección 'Agrupar' (fabricante / clase de dispositivo)", default_group_by: "Agrupación predeterminada de las listas",
    show_filters: "Mostrar área de filtros (estado, batería, señal, …)", show_model: "Mostrar modelo", show_vendor: "Mostrar fabricante",
    show_ieee: "Mostrar dirección IEEE", show_lqi: "Mostrar calidad de señal", show_area: "Mostrar zona (de Home Assistant)",
    show_description: "Mostrar la descripción de Zigbee2MQTT en la lista", show_battery_value: "Mostrar nivel de batería", show_last_seen: "Mostrar 'Visto por última vez'",
    read_only: "Solo lectura (ocultar todos los controles que modifican algo)", show_pairing: "Mostrar botón de emparejamiento en la lista de dispositivos",
    show_network_link: "Mostrar botón 'Red' (mapa de red de Zigbee2MQTT)", network_url: "Dirección del mapa de red (opcional)",
    h_entry_id: "Qué instancia de Zigbee2MQTT muestra esta tarjeta. «Automático»: con varias instancias aparece un selector arriba en la tarjeta. Define aquí la instancia para una tarjeta por stick.",
    h_title: "Déjalo vacío para no mostrar encabezado.",
    h_show_title_icon: "Muestra el icono de la integración a la izquierda del título. Solo tiene efecto si se muestra el título.",
    h_show_images: "Las imágenes las carga el navegador directamente desde www.zigbee2mqtt.io. Desactívalo si no quieres peticiones externas; se mostrarán iconos.",
    h_max_rows: "Si se define un valor, aparece 'Mostrar más' bajo la lista. El límite no se aplica con la agrupación activa.",
    h_default_group_by: "Se aplica a dispositivos, batería y actualizaciones. La agrupación puede cambiarse en la tarjeta en cualquier momento.",
    h_network_url: "Vacío = dirección de las opciones de la integración o la app Zigbee2MQTT de la barra lateral. Permitido: https://… o una ruta de Home Assistant como /a0d7b954_zigbee2mqtt.",
    h_read_only: "Oculta renombrar, opciones, instalación de firmware, cambios de grupos/bindings, emparejamiento y reinicio. Las acciones están reservadas a los administradores de todos modos.",
    sec_categories: "Categorías", sec_appearance: "Apariencia", sec_columns: "Columnas de la lista de dispositivos", sec_edit: "Edición", sec_network: "Red", sec_colors: "Colores",
    colors_reset: "Restablecer todos los colores", auto_instance: "Automático (selector en la tarjeta)", not_loaded: "no cargada",
    card: "Tarjeta", integration: "Integración", new_version: "Nueva versión disponible: {v} – actualizar con HACS",
    version_mismatch: "La tarjeta y la integración tienen versiones distintas – recarga el navegador (Ctrl+F5)", current: "Actualizado",
    color_in_use: "Usado actualmente: {c}", color_in_use_default: "Usado actualmente (predeterminado): {c}", swatch_aria: "{l} (selector de color)",
    c_color_tab_active: "Pestaña activa / acciones principales", c_color_success: "Bien (en línea, buena señal, batería llena, actualizado)",
    c_color_warning: "Aviso (batería baja, señal media, actualización en curso)", c_color_error: "Error (sin conexión, batería crítica, señal débil)",
    c_color_info: "Actualización disponible (firmware, versión de la app)", c_color_row_icon: "Iconos en todas las listas (sobrescribe colores de categoría)",
    c_color_live_banner: "Fondo del banner (emparejamiento, tarea de firmware)", cat_icon: "Icono de la categoría '{t}'",
    cat_note: "Predeterminado: sigue el color de la pestaña (activa/inactiva); aquí se puede fijar independientemente del estado. También colorea los iconos de fila de la categoría.",
    // Experimentell (seit 1.4.0)
    list_columns: "Columnas de la lista de dispositivos",
    h_list_columns: "Automático adapta las columnas al ancho; en tarjetas estrechas queda una sola columna.",
    cols_auto: "Automático",
  },
  ro: {
    title: "Titlu", entry_id: "Instanță (stick)", show_title: "Afișează antetul (titlul)",
    show_title_icon: "Afișează pictograma integrării lângă titlu",
    show_devices: "Afișează categoria „Dispozitive”", show_battery: "Afișează categoria „Baterie”", show_updates: "Afișează categoria „Actualizări”",
    show_groups: "Afișează categoria „Grupuri”", show_bindings: "Afișează categoria „Legături”", show_bridge: "Afișează categoria „Setări”", show_statistics: "Afișează categoria „Statistici”",
    show_network: "Afișează categoria „Rețea”", default_tab: "Afișat la deschidere",
    max_rows: "Rânduri max. per listă (0 = toate)", zoom: "Factor de zoom al cardului (de ex. pentru tablete de perete)",
    show_stats: "Afișează chip-urile de statistici (dispozitive/offline/baterie/actualizări)", show_images: "Afișează imaginile dispozitivelor de pe zigbee2mqtt.io",
    show_search: "Afișează câmpul de căutare", show_filter_bar: "Afișează sortarea pe card", default_sort: "Sortarea implicită a listei de dispozitive",
    show_group_by: "Afișează selecția „Grupare” (producător / clasă de dispozitiv)", default_group_by: "Gruparea implicită a listelor",
    show_filters: "Afișează zona de filtre (stare, baterie, semnal, …)", show_model: "Afișează modelul", show_vendor: "Afișează producătorul",
    show_ieee: "Afișează adresa IEEE", show_lqi: "Afișează calitatea semnalului", show_area: "Afișează încăperea (din Home Assistant)",
    show_description: "Afișează descrierea din Zigbee2MQTT în listă", show_battery_value: "Afișează nivelul bateriei", show_last_seen: "Afișează „Văzut ultima dată”",
    read_only: "Doar citire (ascunde toate comenzile de modificare)", show_pairing: "Afișează butonul de asociere în lista de dispozitive",
    show_network_link: "Afișează butonul „Rețea” (harta rețelei Zigbee2MQTT)", network_url: "Adresa hărții rețelei (opțional)",
    h_entry_id: "Ce instanță Zigbee2MQTT afișează acest card. „Automat”: cu mai multe instanțe apare un comutator sus în card. Setează aici instanța pentru un card per stick.",
    h_title: "Lasă gol pentru a nu afișa antet.",
    h_show_title_icon: "Afișează pictograma integrării în stânga titlului. Are efect doar când titlul este afișat.",
    h_show_images: "Imaginile sunt încărcate direct de browser de pe www.zigbee2mqtt.io. Dezactivează dacă nu vrei cereri externe – vor apărea pictograme.",
    h_max_rows: "Dacă este setată o valoare, sub listă apare „Arată mai multe”. Limita nu se aplică cât timp gruparea este activă.",
    h_default_group_by: "Se aplică dispozitivelor, bateriei și actualizărilor. Gruparea poate fi schimbată oricând pe card.",
    h_network_url: "Gol = adresa din opțiunile integrării sau aplicația Zigbee2MQTT din bara laterală. Permis: https://… sau o cale Home Assistant precum /a0d7b954_zigbee2mqtt.",
    h_read_only: "Ascunde redenumirea, opțiunile, instalarea firmware-ului, modificările de grupuri/legături, asocierea și repornirea. Acțiunile sunt oricum rezervate administratorilor.",
    sec_categories: "Categorii", sec_appearance: "Aspect", sec_columns: "Coloanele listei de dispozitive", sec_edit: "Editare", sec_network: "Rețea", sec_colors: "Culori",
    colors_reset: "Resetează toate culorile", auto_instance: "Automat (comutator în card)", not_loaded: "neîncărcată",
    card: "Card", integration: "Integrare", new_version: "Versiune nouă disponibilă: {v} – actualizează prin HACS",
    version_mismatch: "Cardul și integrarea au versiuni diferite – reîncarcă browserul (Ctrl+F5)", current: "La zi",
    color_in_use: "Folosit acum: {c}", color_in_use_default: "Folosit acum (implicit): {c}", swatch_aria: "{l} (selector de culoare)",
    c_color_tab_active: "Filă activă / acțiuni principale", c_color_success: "Bun (online, semnal bun, baterie plină, la zi)",
    c_color_warning: "Avertisment (baterie slabă, semnal mediu, actualizare în curs)", c_color_error: "Eroare (offline, baterie critică, semnal slab)",
    c_color_info: "Actualizare disponibilă (firmware, versiune aplicație)", c_color_row_icon: "Pictograme în toate listele (înlocuiește culorile categoriilor)",
    c_color_live_banner: "Fundalul bannerului (asociere, sarcină firmware)", cat_icon: "Pictograma categoriei „{t}”",
    cat_note: "Implicit: urmează culoarea filei (activă/inactivă) – aici se poate fixa independent de starea filei. Colorează și pictogramele de rând ale categoriei.",
    // Experimentell (seit 1.4.0)
    list_columns: "Coloanele listei de dispozitive",
    h_list_columns: "Automat adaptează coloanele la lățime; pe carduri înguste rămâne o singură coloană.",
    cols_auto: "Automat",
  },
  it: {
    title: "Titolo", entry_id: "Istanza (chiavetta)", show_title: "Mostra l'intestazione (titolo)",
    show_title_icon: "Mostra l'icona dell'integrazione accanto al titolo",
    show_devices: "Mostra la categoria “Dispositivi”", show_battery: "Mostra la categoria “Batteria”", show_updates: "Mostra la categoria “Aggiornamenti”",
    show_groups: "Mostra la categoria “Gruppi”", show_bindings: "Mostra la categoria “Associazioni”", show_bridge: "Impostazionira la categoria “Impostazioni”", show_statistics: "Mostra la categoria “Statistiche”",
    show_network: "Mostra la categoria “Rete”", default_tab: "Mostrata all'apertura",
    max_rows: "Righe max. per elenco (0 = tutte)", zoom: "Fattore di zoom della scheda (ad es. per tablet a muro)",
    show_stats: "Mostra i chip delle statistiche (dispositivi/offline/batteria/aggiornamenti)", show_images: "Mostra le immagini dei dispositivi da zigbee2mqtt.io",
    show_search: "Mostra il campo di ricerca", show_filter_bar: "Mostra l'ordinamento nella scheda", default_sort: "Ordinamento predefinito dell'elenco dispositivi",
    show_group_by: "Mostra la scelta “Raggruppa per” (produttore / classe del dispositivo)", default_group_by: "Raggruppamento predefinito degli elenchi",
    show_filters: "Mostra l'area dei filtri (stato, batteria, segnale, …)", show_model: "Mostra il modello", show_vendor: "Mostra il produttore",
    show_ieee: "Mostra l'indirizzo IEEE", show_lqi: "Mostra la qualità del segnale", show_area: "Mostra l'area (da Home Assistant)",
    show_description: "Mostra nell'elenco la descrizione da Zigbee2MQTT", show_battery_value: "Mostra il livello della batteria", show_last_seen: "Mostra “Ultimo contatto”",
    read_only: "Sola lettura (nasconde tutti i comandi che modificano qualcosa)", show_pairing: "Mostra il pulsante di abbinamento nell'elenco dispositivi",
    show_network_link: "Mostra il pulsante “Rete” (mappa di rete di Zigbee2MQTT)", network_url: "Indirizzo della mappa di rete (facoltativo)",
    h_entry_id: "Quale istanza di Zigbee2MQTT mostra questa scheda. “Automatica”: con più istanze compare un selettore in cima alla scheda. Imposta qui l'istanza per avere una scheda per chiavetta.",
    h_title: "Lascia vuoto per non mostrare l'intestazione.",
    h_show_title_icon: "Mostra l'icona dell'integrazione a sinistra del titolo. Ha effetto solo quando il titolo è visibile.",
    h_show_images: "Le immagini vengono caricate dal browser direttamente da www.zigbee2mqtt.io. Disattiva se non vuoi richieste esterne: al loro posto compaiono delle icone.",
    h_max_rows: "Se impostato, sotto l'elenco compare “Mostra altri”. Il limite non vale mentre è attivo un raggruppamento.",
    h_default_group_by: "Vale per dispositivi, batteria e aggiornamenti. Il raggruppamento si può cambiare in qualsiasi momento nella scheda.",
    h_network_url: "Vuoto = indirizzo dalle opzioni dell'integrazione o dall'app Zigbee2MQTT nella barra laterale. Consentito: https://… o un percorso di Home Assistant come /a0d7b954_zigbee2mqtt.",
    h_read_only: "Nasconde rinomina, opzioni, installazione del firmware, modifiche a gruppi/associazioni, abbinamento e riavvio. Le azioni sono comunque riservate agli amministratori.",
    sec_categories: "Categorie", sec_appearance: "Aspetto", sec_columns: "Colonne dell'elenco dispositivi", sec_edit: "Modifica", sec_network: "Rete", sec_colors: "Colori",
    colors_reset: "Ripristina tutti i colori", auto_instance: "Automatica (selettore nella scheda)", not_loaded: "non caricata",
    card: "Scheda", integration: "Integrazione", new_version: "Nuova versione disponibile: {v} – aggiorna tramite HACS",
    version_mismatch: "La scheda e l'integrazione hanno versioni diverse – ricarica il browser (Ctrl+F5)", current: "Aggiornata",
    color_in_use: "In uso ora: {c}", color_in_use_default: "In uso ora (predefinito): {c}", swatch_aria: "{l} (selettore colore)",
    c_color_tab_active: "Categoria attiva / azioni principali", c_color_success: "Buono (online, segnale buono, batteria carica, aggiornato)",
    c_color_warning: "Avviso (batteria scarica, segnale medio, aggiornamento in corso)", c_color_error: "Errore (offline, batteria critica, segnale debole)",
    c_color_info: "Aggiornamento disponibile (firmware, versione dell'app)", c_color_row_icon: "Icone in tutti gli elenchi (sostituisce i colori delle categorie)",
    c_color_live_banner: "Sfondo del banner (abbinamento, operazione firmware)", cat_icon: "Icona della categoria “{t}”",
    cat_note: "Predefinito: segue il colore della categoria (attiva/inattiva) – qui si può fissare indipendentemente dal suo stato. Colora anche le icone delle righe della categoria.",
    // Experimentell (seit 1.4.0)
    list_columns: "Colonne dell'elenco dispositivi",
    h_list_columns: "Automatico adatta le colonne alla larghezza; sulle schede strette resta una sola colonna.",
    cols_auto: "Automatico",
  },
  sr: {
    title: "Наслов", entry_id: "Инстанца (Стик)", show_title: "Прикажи наслов (Title)",
    show_title_icon: "Прикажи икону интеграције поред наслова",
    show_devices: "Прикажи категорију „Уређаји”", show_battery: "Прикажи категорију „Батерија”", show_updates: "Прикажи категорију „Ажурирања”",
    show_groups: "Прикажи категорију „Групе”", show_bindings: "Прикажи категорију „Повезивања”", show_bridge: "Прикажи категорију „Подешавања”", show_statistics: "Прикажи категорију „Статистика”",
    show_network: "Прикажи категорију „Мрежа”", default_tab: "Прикажи при отварању",
    max_rows: "Макс. редова по листи (0 = све)", zoom: "Фактор зумирања картице (нпр. за зидне таблете)",
    show_stats: "Прикажи чипове са статистиком (Уређаји/Ван мреже/Батерија/Ажурирања)", show_images: "Прикажи слике уређаја са zigbee2mqtt.io",
    show_search: "Прикажи поље за претрагу", show_filter_bar: "Прикажи опције сортирања на картици", default_sort: "Подразумевано сортирање листе уређаја",
    show_group_by: "Прикажи избор за „Груписање” (Произвођач / Класа уређаја)", default_group_by: "Подразумевано груписање листа",
    show_filters: "Прикажи одељак са филтерима (Статус, Батерија, Сигнал, …)", show_model: "Прикажи модел", show_vendor: "Прикажи произвођача",
    show_ieee: "Прикажи IEEE адресу", show_lqi: "Прикажи квалитет сигнала", show_area: "Прикажи просторију (из „Home Assistant”-а)",
    show_description: "Прикажи опис из „Zigbee2MQTT”-а у листи", show_battery_value: "Прикажи ниво батерије", show_last_seen: "Прикажи „Последњи пут виђен”",
    read_only: "Само за читање (сакриј све елементе управљања за измене)", show_pairing: "Прикажи дугме за упаривање у листи уређаја",
    show_network_link: "Прикажи дугме „Мрежа” (Жигби мрежна мапа)", network_url: "Адреса мрежне мапе (опционо)",
    h_entry_id: "Коју „Zigbee2MQTT” инстанцу ова картица приказује. „Аутоматски”: Ако постоји више инстанци, на врху картице се појављује прекидач. Да бисте имали једну картицу по стику, овде ручно изаберите инстанцу.",
    h_title: "Оставите празно ако не желите приказ наслова.",
    h_show_title_icon: "Приказује икону интеграције лево од наслова. Делује само ако је наслов приказан.",
    h_show_images: "Слике се учитавају директно у прегледач са веб-сајта www.zigbee2mqtt.io. Искључите ово ако не желите спољне мрежне упите – у том случају ће се приказивати иконице.",
    h_max_rows: "Ако је вредност постављена, испод листе се појављује дугме „Прикажи још”. Ово ограничење не важи када је груписање активно.",
    h_default_group_by: "Важи за уређаје, батерије и ажурирања. Унутар саме картице груписање се може променити у било ком тренутку.",
    h_network_url: "Празно = адреса из опција интеграције, односно „Zigbee2MQTT” апликација из бочне траке. Дозвољени су формати попут https://… или локална путања у „Home Assistant”-у као што је /a0d7b954_zigbee2mqtt.",
    h_read_only: "Сакрива опције за преименовање, подешавање уређаја, инсталацију фирмвера, измене група/повезивања, упаривање и поновно покретање. Поред тога, ове акције су свакако дозвољене само администраторима.",
    sec_categories: "Категорије", sec_appearance: "Изглед", sec_columns: "Колоне листе уређаја", sec_edit: "Уређивање", sec_network: "Мрежа", sec_colors: "Боје",
    colors_reset: "Ресетуј све боје", auto_instance: "Аутоматски (прекидач на картици)", not_loaded: "није учитано",
    card: "Картица", integration: "Интеграција", new_version: "Доступна је нова верзија: {v} – ажурирајте преко HACS-а",
    version_mismatch: "Верзије картице и интеграције се разликују – освежите прегледач (Ctrl+F5)", current: "Ажурно",
    color_in_use: "Тренутно се користи: {c}", color_in_use_default: "Тренутно се користи (подразумевано): {c}", swatch_aria: "{l} (графички избор боје)",
    c_color_tab_active: "Активан језичак / Примарне акције", c_color_success: "Добро (на мрежи, добар сигнал, пуна батерија, ажурно)",
    c_color_warning: "Упозорење (слаба батерија, средњи сигнал, ажурирање у току)", c_color_error: "Грешка (ван мреже, критична батерија, слаб сигнал)",
    c_color_info: "Доступно ажурирање (фирмвер, верзија апликације)", c_color_row_icon: "Иконице у свим листама (преписује боје иконица категорија)",
    c_color_live_banner: "Позадина банера уживо (упаривање, задатак фирмвера)", cat_icon: "Иконица категорије „{t}”",
    cat_note: "Подразумевано: прати боју језичка (активан/неактиван) – овде се може трајно поставити независно од статуса језичка. Такође боји и иконице редова те категорије.",
    // Experimentell (seit 1.4.0)
    list_columns: "Колоне листе уређаја",
    h_list_columns: "Опција „Аутоматски” прилагођава број колона ширини екрана; на уским картицама приказ остаје у једној колони.",
    cols_auto: "Аутоматски",
  },
  "sr-Latn": {
    title: "Naslov", entry_id: "Instanca (Stik)", show_title: "Prikaži naslov (Title)",
    show_title_icon: "Prikaži ikonu integracije pored naslova",
    show_devices: "Prikaži kategoriju „Uređaji”", show_battery: "Prikaži kategoriju „Baterija”", show_updates: "Prikaži kategoriju „Ažuriranja”",
    show_groups: "Prikaži kategoriju „Grupe”", show_bindings: "Prikaži kategoriju „Povezivanja”", show_bridge: "Prikaži kategoriju „Podešavanja”", show_statistics: "Prikaži kategoriju „Statistika”",
    show_network: "Prikaži kategoriju „Mreža”", default_tab: "Prikaži pri otvaranju",
    max_rows: "Maks. redova po listi (0 = sve)", zoom: "Faktor zumiranja kartice (npr. za zidne tablete)",
    show_stats: "Prikaži čipove sa statistikom (Uređaji/van mreže/Baterija/Ažuriranja)", show_images: "Prikaži slike uređaja sa zigbee2mqtt.io",
    show_search: "Prikaži polje za pretragu", show_filter_bar: "Prikaži opcije sortiranja na kartici", default_sort: "Podrazumevano sortiranje liste uređaja",
    show_group_by: "Prikaži izbor za „Grupisnje” (Proizvođač / Klasa uređaja)", default_group_by: "Podrazumevano grupisanje lista",
    show_filters: "Prikaži odeljak sa filterima (Status, Baterija, Signal, …)", show_model: "Prikaži model", show_vendor: "Prikaži proizvođača",
    show_ieee: "Prikaži IEEE adresu", show_lqi: "Prikaži kvalitet signala", show_area: "Prikaži prostoriju (iz „Home Assistant”-a)",
    show_description: "Prikaži opis iz „Zigbee2MQTT”-a u listi", show_battery_value: "Prikaži nivo baterije", show_last_seen: "Prikaži „Poslednji put viđen”",
    read_only: "Samo za čitanje (sakrij sve elemente upravljanja za izmene)", show_pairing: "Prikaži dugme za uparivanje u listi uređaja",
    show_network_link: "Prikaži dugme „Mreža” (Žigbi mrežna mapa)", network_url: "Adresa mrežne mape (opciono)",
    h_entry_id: "Koju „Zigbee2MQTT” instancu ova kartica prikazuje. „Automatski”: Ako postoji više instanci, na vrhu kartice se pojavljuje prekidač. Da biste imali jednu karticu po stiku, ovde ručno izaberite instancu.",
    h_title: "Ostavite prazno ako ne želite prikaz naslova.",
    h_show_title_icon: "Prikazuje ikonu integracije levo od naslova. Deluje samo ako je naslov prikazan.",
    h_show_images: "Slike se učitavaju direktno u pregledač sa veb-sajta www.zigbee2mqtt.io. Isključite ovo ako ne želite spoljne mrežne upite – u tom slučaju će se prikazivati ikonice.",
    h_max_rows: "Ako je vrednost postavljena, ispod liste se pojavljuje dugme „Prikaži još”. Ovo ograničenje ne važi kada je grupisanje aktivno.",
    h_default_group_by: "Važi za uređaje, baterije i ažuriranja. Unutar same kartice grupisanje se može promeniti u bilo kom trenutku.",
    h_network_url: "Prasno = adresa iz opcija integracije, odnosno „Zigbee2MQTT” aplikacija iz bočne trake. Dozvoljeni su formati poput https://… ili lokalna putanja u „Home Assistant”-u kao što je /a0d7b954_zigbee2mqtt.",
    h_read_only: "Sakriva opcije za preimenovanje, podešavanje uređaja, instalaciju firmvera, izmene grupa/povezivanja, uparivanje i ponovno pokretanje. Pored toga, ove akcije su svakako dozvoljene samo administratorima.",
    sec_categories: "Kategorije", sec_appearance: "Izgled", sec_columns: "Kolone liste uređaja", sec_edit: "Uređivanje", sec_network: "Mreža", sec_colors: "Boje",
    colors_reset: "Resetuj sve boje", auto_instance: "Automatski (prekidač na kartici)", not_loaded: "nije učitano",
    card: "Kartica", integration: "Integracija", new_version: "Dostupna je nova verzija: {v} – ažurirajte preko HACS-a",
    version_mismatch: "Verzije kartice i integracije se razlikuju – osvežite pregledač (Ctrl+F5)", current: "Ažurno",
    color_in_use: "Trenutno se koristi: {c}", color_in_use_default: "Trenutno se koristi (podrazumevano): {c}", swatch_aria: "{l} (grafički izbor boje)",
    c_color_tab_active: "Aktivan jezičak / Primarne akcije", c_color_success: "Dobro (na mreži, dobar signal, puna baterija, ažurno)",
    c_color_warning: "Upozorenje (slaba baterija, srednji signal, ažuriranje u toku)", c_color_error: "Greška (van mreže, kritična baterija, slab signal)",
    c_color_info: "Dostupno ažuriranje (firmver, verzija aplikacije)", c_color_row_icon: "Ikonice u svim listama (prepisuje boje ikonica kategorija)",
    c_color_live_banner: "Pozadina banera uživo (uparivanje, zadatak firmvera)", cat_icon: "Ikonica kategorije „{t}”",
    cat_note: "Podrazumevano: prati boju jezička (aktivan/neaktivan) – ovde se može trajno postaviti nezavisno od statusa jezička. Takođe boji i ikonice redova te kategorije.",
    // Experimentell (seit 1.4.0)
    list_columns: "Kolone liste uređaja",
    h_list_columns: "Opcija „Automatski” prilagođava broj kolona širini ekrana; na uskim karticama prikaz ostaje u jednoj koloni.",
    cols_auto: "Automatski",
  },  
};

// Sprache des Editors wie in der Karte (hass.language), sonst Englisch
function editorLang(hass) {
  const raw = String(hass?.language || "en");
  const l = /^sr[-_]latn/i.test(raw) ? "sr-Latn" : raw.slice(0, 2);
  return EDITOR_I18N[l] ? l : "en";
}

function editorText(lang, key, vars) {
  let text = EDITOR_I18N[lang]?.[key] ?? EDITOR_I18N.en[key] ?? EDITOR_I18N.de[key] ?? key;
  if (vars) for (const [k, v] of Object.entries(vars)) text = text.replace(`{${k}}`, v);
  return text;
}

const bool = (name) => ({ name, selector: { boolean: {} } });

const AUTO_INSTANCE = "__auto__";

// Auswahl der Instanz: Dropdown, sobald die Instanzen bekannt sind (sonst Textfeld)
function entryIdField(instances, lang) {
  if (!Array.isArray(instances) || !instances.length) return { name: "entry_id", selector: { text: {} } };
  return {
    name: "entry_id",
    selector: {
      select: {
        mode: "dropdown",
        options: [
          { value: AUTO_INSTANCE, label: editorText(lang, "auto_instance") },
          ...instances.map((i) => ({
            value: i.entry_id,
            label: `${i.base_topic || i.title}${i.loaded ? "" : ` (${editorText(lang, "not_loaded")})`}`,
          })),
        ],
      },
    },
  };
}

function buildEditorSchema(lang, instances, config) {
  const tl = (key) => (I18N[lang] || I18N.en)[key] ?? I18N.en[key] ?? key;
  const section = (key, icon, expanded, schema) => ({
    name: "", type: "expandable", title: editorText(lang, key), icon, flatten: true, expanded, schema,
  });
  return [
    { name: "title", selector: { text: {} } },
    entryIdField(instances, lang),
    section("sec_categories", "mdi:filter-variant", true, [
      bool("show_devices"),
      bool("show_battery"),
      bool("show_updates"),
      bool("show_groups"),
      bool("show_bindings"),
      bool("show_network"),
      bool("show_statistics"),
      bool("show_bridge"),
      {
        name: "default_tab",
        selector: { select: { mode: "dropdown", options: TAB_ORDER.map((tab) => ({ value: tab, label: tl(TAB_META[tab].label) })) } },
      },
    ]),
    section("sec_appearance", "mdi:table-column", false, [
      bool("show_title"),
      bool("show_title_icon"),
      { name: "max_rows", selector: { number: { min: 0, max: 50, step: 1, mode: "box" } } },
      { name: "zoom", selector: { number: { min: 0.5, max: 3, step: 0.1, mode: "box" } } },
      bool("show_stats"),
      bool("show_images"),
      bool("show_search"),
      bool("show_filter_bar"),
      {
        name: "default_sort",
        selector: { select: { mode: "dropdown", options: SORT_OPTIONS.map((o) => ({ value: o.value, label: tl(o.label) })) } },
      },
      bool("show_group_by"),
      {
        name: "default_group_by",
        selector: { select: { mode: "dropdown", options: GROUP_BY_OPTIONS.map((o) => ({ value: o.value, label: tl(o.label) })) } },
      },
      bool("show_filters"),
      { name: "list_columns", selector: { select: { mode: "dropdown", options: LIST_COLUMNS_VALUES.map((v) => ({ value: v, label: v === "auto" ? editorText(lang, "cols_auto") : v })) } } },
      section("sec_columns", "mdi:view-column", false, [
        bool("show_model"),
        bool("show_vendor"),
        bool("show_ieee"),
        bool("show_lqi"),
        bool("show_area"),
        bool("show_description"),
        bool("show_battery_value"),
        bool("show_last_seen"),
      ]),
    ]),
    section("sec_edit", "mdi:pencil-lock", false, [bool("read_only"), bool("show_pairing")]),
    section("sec_network", "mdi:graph-outline", false, [bool("show_network_link"), { name: "network_url", selector: { text: {} } }]),
    // "Farben" wird nativ von Zigbee2MqttManagerCardEditor._buildColorSection() gerendert.
  ];
}

// --- Farben-Editor ----------------------------------------------------------
//
// fallbackHex ist nur eine Näherung fürs Editor-Swatch; der echte CSS-Fallback
// (inkl. Theme-Variable) steckt in COLOR_CONFIG_KEYS.
function colorEditorFields(lang) {
  const tl = (key) => (I18N[lang] || I18N.en)[key] ?? I18N.en[key] ?? key;
  const base = [
    ["color_tab_active", "#03a9f4"], ["color_success", "#43a047"], ["color_warning", "#ff9800"], ["color_error", "#db4437"],
    ["color_info", "#039be5"], ["color_row_icon", "#727272"], ["color_live_banner", "#03a9f4"],
  ].map(([key, fallbackHex]) => ({ key, label: editorText(lang, `c_${key}`), fallbackHex }));
  return [
    ...base,
    ...TAB_ORDER.map((tab) => ({
      key: `color_icon_${tab}`,
      label: editorText(lang, "cat_icon", { t: tl(TAB_META[tab].label) }),
      fallbackHex: "#727272",
      note: editorText(lang, "cat_note"),
    })),
  ];
}

// <input type="color"> verlangt zwingend die 6-stellige #rrggbb-Form.
function normalizeHex(hex) {
  const h = String(hex || "").replace("#", "");
  if (h.length === 3) return "#" + h.split("").map((c) => c + c).join("");
  return "#" + h;
}

const HEX_COLOR_RE = /^#([0-9a-fA-F]{6}|[0-9a-fA-F]{3})$/;

const COLOR_EDITOR_STYLES = `
  .zmm-color-editor { margin-top: 12px; border: 1px solid var(--divider-color, #e0e0e0); border-radius: 8px; padding: 0 12px; }
  .zmm-color-editor summary {
    display: flex; align-items: center; gap: 8px; padding: 12px 0; cursor: pointer;
    font-size: 16px; font-weight: 500; color: var(--primary-text-color, #212121); list-style: none;
  }
  .zmm-color-editor summary::-webkit-details-marker { display: none; }
  .zmm-color-editor summary::marker { display: none; }
  .zmm-color-editor summary > ha-icon:first-child { --mdc-icon-size: 24px; color: var(--secondary-text-color, #727272); }
  .zmm-color-editor-chevron { margin-left: auto; --mdc-icon-size: 24px; color: var(--secondary-text-color, #727272); transition: transform 0.2s ease; }
  .zmm-color-editor[open] > summary .zmm-color-editor-chevron { transform: rotate(180deg); }
  .zmm-color-editor-body { padding: 4px 0 12px; display: flex; flex-direction: column; gap: 12px; }
  .zmm-color-reset-row { display: flex; justify-content: flex-end; }
  .zmm-color-reset-button {
    display: inline-flex; align-items: center; gap: 6px; border: 1px solid var(--divider-color, #e0e0e0); border-radius: 6px;
    padding: 6px 10px; background: none; color: var(--primary-text-color, #212121); font: inherit; font-size: 0.85em; cursor: pointer;
  }
  .zmm-color-reset-button:hover { background: var(--secondary-background-color, rgba(0, 0, 0, 0.04)); }
  .zmm-color-reset-button ha-icon { --mdc-icon-size: 16px; }
  .zmm-color-row { display: flex; flex-direction: column; gap: 4px; }
  .zmm-color-row-label { font-size: 0.9em; color: var(--primary-text-color, #212121); }
  .zmm-color-row-controls { display: flex; align-items: center; gap: 8px; }
  .zmm-color-row-controls input[type="color"] { width: 36px; height: 36px; padding: 0; border: 1px solid var(--divider-color, #e0e0e0); border-radius: 6px; cursor: pointer; background: none; }
  .zmm-color-row-controls input[type="text"] {
    flex: 1 1 auto; min-width: 0; padding: 8px; border: 1px solid var(--divider-color, #e0e0e0); border-radius: 6px;
    font: inherit; color: var(--primary-text-color, #212121); background: var(--card-background-color, #fff); box-sizing: border-box;
  }
  .zmm-color-row-helper { font-size: 0.75em; color: var(--secondary-text-color, #727272); }
`;

class Zigbee2MqttManagerCardEditor extends HTMLElement {
  setConfig(config) {
    this._config = withDefaults(config);
    this._renderConfig();
  }

  get _elang() {
    return editorLang(this._hass);
  }

  // Versionsanzeige oben im Editor (Karte + Integration, Hinweis bei neuer Version)
  _updateVersionBlock() {
    if (!this._versionEl) return;
    const app = this._app;
    const warn = "var(--warning-color, #ff9800)";
    const good = "var(--success-color, #43a047)";
    const L = this._elang;
    const parts = [`${escapeHtml(editorText(L, "card"))} <b>${escapeHtml(CARD_VERSION)}</b>`];
    if (app) parts.push(`${escapeHtml(editorText(L, "integration"))} <b>${escapeHtml(app.version)}</b>`);
    let status = "";
    let color = "var(--secondary-text-color, #727272)";
    if (app?.update_available) {
      status = escapeHtml(editorText(L, "new_version", { v: "\u0001" })).replace("\u0001", `<b>${escapeHtml(app.latest_version)}</b>`);
      color = warn;
    } else if (app && app.version !== CARD_VERSION) {
      status = escapeHtml(editorText(L, "version_mismatch"));
      color = warn;
    } else if (app?.latest_version && !app.check_failed) {
      status = escapeHtml(editorText(L, "current"));
      color = good;
    }
    this._versionEl.style.cssText = `display:flex;flex-wrap:wrap;gap:4px 12px;align-items:center;margin:0 0 12px;padding:8px 12px;border-radius:8px;border:1px solid ${color};color:${color};font-size:0.9em;`;
    this._versionEl.innerHTML = `<span style="color:var(--primary-text-color,#212121)">${parts.join(" · ")}</span>${status ? `<span>${status}</span>` : ""}`;
  }

  async _loadAppInfo() {
    if (this._appInfoRequested || !this._hass?.connection) return;
    this._appInfoRequested = true;
    try {
      const msg = { type: "zigbee2mqtt_manager/subscribe" };
      if (this._config?.entry_id) msg.entry_id = this._config.entry_id;
      else if (this._config?.base_topic) msg.base_topic = this._config.base_topic;
      let unsub = null;
      let finished = false;
      unsub = await this._hass.connection.subscribeMessage((ev) => {
        if (ev?.kind !== "update" || finished) return;
        finished = true;
        this._app = ev.data?.app || null;
        this._updateVersionBlock();
        if (unsub) unsub();
      }, msg);
      if (finished) unsub();
    } catch (_e) {
      /* ohne laufende Integration bleibt nur die Kartenversion sichtbar */
    }
  }

  set hass(hass) {
    this._hass = hass;
    // Nur die hass-Referenz auffrischen – `.data` NICHT bei jedem hass-Tick
    // zurücksetzen, sonst werden Eingaben mitten im Tippen überschrieben.
    if (this._form) this._form.hass = hass;
    else this._renderConfig();
  }

  _fire() {
    this.dispatchEvent(new CustomEvent("config-changed", { detail: { config: this._config }, bubbles: true, composed: true }));
  }

  _valueChanged(ev) {
    ev.stopPropagation();
    const value = { ...ev.detail.value };
    // ha-form entfernt ein geleertes Textfeld aus der Konfiguration; dann würde der
    // Standardtitel wieder greifen. Ein bewusst leerer Titel wird daher als "" gespeichert.
    if (value.title === undefined || value.title === null) value.title = "";
    // "Automatisch" ist im Dropdown ein Platzhalter und wird als leerer Wert gespeichert
    if (value.entry_id === AUTO_INSTANCE || value.entry_id === undefined || value.entry_id === null) value.entry_id = "";
    this._config = value;
    this._fire();
  }

  // Formulardaten: leere Instanz als "Automatisch" anzeigen, sobald das Dropdown aktiv ist
  // Schema des Formulars
  _schema() {
    return buildEditorSchema(this._elang, this._instances, this._config);
  }

  _formData() {
    const data = { ...this._config };
    if (this._instances?.length && !data.entry_id) data.entry_id = AUTO_INSTANCE;
    return data;
  }

  async _loadInstances() {
    if (this._instancesRequested || !this._hass?.connection) return;
    this._instancesRequested = true;
    try {
      const list = await this._hass.callWS({ type: "zigbee2mqtt_manager/instances" });
      this._instances = Array.isArray(list) ? list : [];
      if (this._form && this._instances.length) {
        this._form.schema = this._schema();
        this._form.data = this._formData();
      }
    } catch (_e) {
      /* ohne laufende Integration bleibt das Textfeld */
    }
  }

  _renderConfig() {
    if (!this._hass || !this._config) return;
    if (!this._form) {
      this._form = document.createElement("ha-form");
      this._form.addEventListener("value-changed", (ev) => this._valueChanged(ev));
      this._form.schema = this._schema();
      this._form.computeLabel = (item) => EDITOR_I18N[this._elang]?.[item.name] ?? EDITOR_I18N.en[item.name] ?? item.name;
      this._form.computeHelper = (item) =>
        (EDITOR_I18N[this._elang]?.[`h_${item.name}`] ?? EDITOR_I18N.en[`h_${item.name}`] ?? "").replace("{n}", String(EXPERIMENTAL.length));
      this.appendChild(this._form);
    }
    this._form.hass = this._hass;
    this._form.data = this._formData();
    this._loadInstances();

    if (!this._versionEl) {
      this._versionEl = document.createElement("div");
      this.insertBefore(this._versionEl, this._form);
      this._updateVersionBlock();
      this._loadAppInfo();
    }

    if (!this._colorSection) {
      this._colorSection = this._buildColorSection();
      this.appendChild(this._colorSection);
    }
    this._updateColorSection();
  }

  _buildColorSection() {
    const details = document.createElement("details");
    details.className = "zmm-color-editor";

    const style = document.createElement("style");
    style.textContent = COLOR_EDITOR_STYLES;
    details.appendChild(style);

    const summary = document.createElement("summary");
    summary.innerHTML =
      `<ha-icon icon="mdi:palette-outline"></ha-icon><span>${escapeHtml(editorText(this._elang, "sec_colors"))}</span>` +
      `<ha-icon class="zmm-color-editor-chevron" icon="mdi:chevron-down"></ha-icon>`;
    details.appendChild(summary);

    const body = document.createElement("div");
    body.className = "zmm-color-editor-body";
    details.appendChild(body);

    const resetRow = document.createElement("div");
    resetRow.className = "zmm-color-reset-row";
    resetRow.innerHTML =
      `<button type="button" class="zmm-color-reset-button"><ha-icon icon="mdi:restore"></ha-icon><span>${escapeHtml(editorText(this._elang, "colors_reset"))}</span></button>`;
    resetRow.querySelector("button").addEventListener("click", () => this._resetAllColors());
    body.appendChild(resetRow);

    this._colorInputs = {};
    this._focusedColorKey = null;
    this._colorFields = colorEditorFields(this._elang);

    this._colorFields.forEach((field) => {
      const row = document.createElement("div");
      row.className = "zmm-color-row";
      row.innerHTML = `
        <div class="zmm-color-row-label">${escapeHtml(field.label)}</div>
        <div class="zmm-color-row-controls">
          <input type="color" class="zmm-color-swatch" aria-label="${escapeHtml(editorText(this._elang, "swatch_aria", { l: field.label }))}" />
          <input type="text" class="zmm-color-text" placeholder="${escapeHtml(field.fallbackHex)}" />
        </div>
        <div class="zmm-color-row-helper"></div>`;
      const swatch = row.querySelector(".zmm-color-swatch");
      const text = row.querySelector(".zmm-color-text");

      swatch.addEventListener("input", () => {
        text.value = swatch.value;
        this._onColorFieldChange(field.key, swatch.value);
      });
      // Textfeld erst bei "change" (Verlassen/Enter) übernehmen, nicht pro Tastendruck
      text.addEventListener("change", () => this._onColorFieldChange(field.key, text.value));
      text.addEventListener("focus", () => {
        this._focusedColorKey = field.key;
      });
      text.addEventListener("blur", () => {
        if (this._focusedColorKey === field.key) this._focusedColorKey = null;
      });

      body.appendChild(row);
      this._colorInputs[field.key] = { row, swatch, text };
    });
    return details;
  }

  _onColorFieldChange(key, rawValue) {
    this._config = { ...this._config, [key]: rawValue };
    this._updateColorSection();
    this._fire();
  }

  _resetAllColors() {
    const cleared = {};
    (this._colorFields || []).forEach((f) => {
      cleared[f.key] = "";
    });
    this._config = { ...this._config, ...cleared };
    this._focusedColorKey = null;
    this._updateColorSection();
    this._fire();
  }

  _updateColorSection() {
    if (!this._colorInputs) return;
    const cfg = this._config || {};
    (this._colorFields || []).forEach((field) => {
      const inputs = this._colorInputs[field.key];
      if (!inputs) return;
      const raw = String(cfg[field.key] || "").trim();
      inputs.swatch.value = HEX_COLOR_RE.test(raw) ? normalizeHex(raw) : field.fallbackHex;
      if (this._focusedColorKey !== field.key) inputs.text.value = raw;
      const parts = [raw ? editorText(this._elang, "color_in_use", { c: raw }) : editorText(this._elang, "color_in_use_default", { c: field.fallbackHex })];
      if (field.note) parts.push(field.note);
      inputs.row.querySelector(".zmm-color-row-helper").textContent = parts.join(" – ");
    });
  }
}

if (!customElements.get("zigbee2mqtt-manager-card-editor")) {
  customElements.define("zigbee2mqtt-manager-card-editor", Zigbee2MqttManagerCardEditor);
}

window.customCards = window.customCards || [];
if (!window.customCards.some((c) => c.type === "zigbee2mqtt-manager-card")) {
  window.customCards.push({
    type: "zigbee2mqtt-manager-card",
    name: "Zigbee2MQTT Manager",
    description:
      "Zigbee2MQTT im Dashboard verwalten: Geräte, Batterie, Firmware-Updates, Gruppen, Bindings und Bridge – jede Kategorie einzeln ein-/ausblendbar.",
    preview: false,
  });
}
// eslint-disable-next-line no-console
console.info(`%c ZIGBEE2MQTT-MANAGER-CARD %c v${CARD_VERSION} `, "background:#03a9f4;color:#fff", "background:#333;color:#fff");
