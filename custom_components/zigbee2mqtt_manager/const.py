# SHA256 (Inhalt ab Zeile 2, d.h. dieser Datei ohne diese erste Zeile): 11789973a48c2d371f6442e5cf9e5c39a556ca37b838d183e9921d0a59e7ba87
"""Konstanten für Zigbee2MQTT Manager."""

from datetime import timedelta

DOMAIN = "zigbee2mqtt_manager"
VERSION = "1.6.0"

CONF_BASE_TOPIC = "base_topic"
CONF_LOW_BATTERY = "low_battery_threshold"
CONF_CRITICAL_BATTERY = "critical_battery_threshold"
CONF_FIRE_EVENTS = "fire_events"
CONF_STALE_HOURS = "stale_hours"
CONF_LOST_DAYS = "lost_days"
CONF_PROBLEM_UPDATES = "problem_include_updates"
CONF_PROBLEM_STALE = "problem_include_stale"
CONF_WELCOME_SHOWN = "welcome_shown"
CONF_SIDEBAR_PANEL = "sidebar_panel"
CONF_SIDEBAR_TITLE = "sidebar_title"
CONF_NETWORK_URL = "network_url"
# Experimentelle (ungeprüfte) Funktionen: Hauptschalter in den Optionen (Standard aus) und je Funktion ein Schalter
CONF_EXPERIMENTAL = "experimental_enabled"
CONF_EXPERIMENTAL_FEATURES = "experimental_features"
# Optionaler externer MQTT-Broker (leer = MQTT-Integration von Home Assistant)
CONF_BROKER_HOST = "broker_host"
CONF_BROKER_PORT = "broker_port"
CONF_BROKER_USERNAME = "broker_username"
CONF_BROKER_PASSWORD = "broker_password"
CONF_BROKER_TLS = "broker_tls"
DEFAULT_BROKER_PORT = 1883

DEFAULT_BASE_TOPIC = "zigbee2mqtt"
DEFAULT_LOW_BATTERY = 20
DEFAULT_CRITICAL_BATTERY = 10
DEFAULT_FIRE_EVENTS = True
# Stunden ohne Nachricht, ab denen ein Gerät als "lange nichts gehört" gilt (0 = aus)
DEFAULT_STALE_HOURS = 24
DEFAULT_LOST_DAYS = 7
DEFAULT_PROBLEM_UPDATES = True
DEFAULT_PROBLEM_STALE = False
# Eigener Eintrag in der Seitenleiste (Panel), der die Karte als Seite zeigt
DEFAULT_SIDEBAR_PANEL = True
# Beschriftung des Seitenleisten-Eintrags (änderbar, damit er sich von der Z2M-App unterscheidet)
DEFAULT_SIDEBAR_TITLE = "Zigbee2MQTT Manager"
MAX_SIDEBAR_TITLE = 40

# Statische Auslieferung der Lovelace-Karte (Ordner "www")
CARD_URL_BASE = "/zigbee2mqtt_manager_files"
CARD_FILENAME = "zigbee2mqtt-manager-card.js"
PANEL_FILENAME = "zigbee2mqtt-manager-panel.js"
PANEL_ELEMENT = "zigbee2mqtt-manager-panel"
PANEL_URL_PATH = "zigbee2mqtt-manager"

# Zusammenfassung mehrerer schneller MQTT-Nachrichten zu einem Push
FLUSH_DELAY = 1.0

# Zeitgesteuerte Neuberechnung ("lange nichts gehört" ändert sich ohne neue Nachricht)
STALE_TICK = timedelta(minutes=5)

# Abstand zwischen OTA-Prüfungen bei "Alle prüfen" (Sekunden)
OTA_CHECK_SPACING = 1.0

# Zeit für Pairing-Modus in Sekunden
PERMIT_JOIN_SECONDS = 254

# Persistenter Cache der letzten Gerätewerte und der zuletzt bekannten Geräteliste
STORAGE_VERSION = 1
# Eine Entfernung über die Karte (oder ein Z2M-"device_leave") gilt so lange als gewollt (Sekunden)
EXPECTED_GONE_SECONDS = 600
STORAGE_SAVE_DELAY = 30
MAX_EVENT_LOG = 50
# Höchstlänge des Gerätekommentars (Z2M-Einstellung "description")
MAX_COMMENT_LENGTH = 500

# Netzwerkkarte (Zigbee2MQTT "networkmap"): Zeit, nach der eine Abfrage als gescheitert gilt (Sekunden).
# Z2M fragt jedes Gerät einzeln ab, das dauert bei großen Netzen mehrere Minuten.
NETWORK_REQUEST_TIMEOUT = 600
# Höchstanzahl Verbindungen, die gespeichert werden (Schutz vor riesigen Antworten)
MAX_NETWORK_LINKS = 6000

# Mindestversion der Zigbee2MQTT-Bridge (2.x)
MIN_Z2M_MAJOR = 2

WS_SUBSCRIBE = f"{DOMAIN}/subscribe"
WS_ACTION = f"{DOMAIN}/action"
WS_IMAGES = f"{DOMAIN}/images"

# Eigene Home-Assistant-Events (siehe README)
EVENT_DEVICE_OFFLINE = f"{DOMAIN}_device_offline"
EVENT_DEVICE_ONLINE = f"{DOMAIN}_device_online"
EVENT_BATTERY_LOW = f"{DOMAIN}_battery_low"
EVENT_UPDATE_AVAILABLE = f"{DOMAIN}_update_available"
EVENT_DEVICE_JOINED = f"{DOMAIN}_device_joined"
EVENT_DEVICE_LEFT = f"{DOMAIN}_device_left"
EVENT_DEVICE_MISSING = f"{DOMAIN}_device_missing"

SERVICE_PERMIT_JOIN = "permit_join"
SERVICE_CHECK_UPDATES = "check_updates"

# Prüfung auf neue Versionen der App (GitHub-Releases)
GITHUB_REPO = "Meine-smarte-Welt/zigbee2mqtt_manager"
GITHUB_API_LATEST = f"https://api.github.com/repos/{GITHUB_REPO}/releases/latest"
GITHUB_API_RELEASES = f"https://api.github.com/repos/{GITHUB_REPO}/releases?per_page=5"
GITHUB_API_TAGS = f"https://api.github.com/repos/{GITHUB_REPO}/tags?per_page=30"
GITHUB_RELEASES_URL = f"https://github.com/{GITHUB_REPO}/releases"
Z2M_GITHUB_REPO = "Koenkk/zigbee2mqtt"
Z2M_GITHUB_API_LATEST = f"https://api.github.com/repos/{Z2M_GITHUB_REPO}/releases/latest"
Z2M_GITHUB_API_RELEASES = f"https://api.github.com/repos/{Z2M_GITHUB_REPO}/releases?per_page=5"
Z2M_GITHUB_API_TAGS = f"https://api.github.com/repos/{Z2M_GITHUB_REPO}/tags?per_page=30"
Z2M_GITHUB_RELEASES_URL = f"https://github.com/{Z2M_GITHUB_REPO}/releases"
APP_UPDATE_CHECK_INTERVAL = timedelta(hours=12)


def valid_link(value: str) -> bool:
    """Nur http(s)-Adressen oder Pfade innerhalb von Home Assistant ("/…"), ohne Sonderzeichen."""
    text = str(value or "")
    if not text or len(text) > 500 or any(c.isspace() or c in "\"'<>`\\" for c in text):
        return False
    return text.lower().startswith(("http://", "https://")) or (
        text.startswith("/") and not text.startswith("//")
    )


def clean_title(value: object, default: str, limit: int) -> str:
    """Beschriftung bereinigen: ohne Steuerzeichen und spitze Klammern, begrenzt, sonst Standard."""
    text = "".join(c for c in str(value or "") if c.isprintable() and c not in "<>").strip()
    return text[:limit] if text else default

# Experimentelle Funktionen (noch nicht bestätigt): immer aktiv, in der Karte mit Badge. Die Registry steht
# schlüsselgleich in der Karte (EXPERIMENTAL). Siehe EXPERIMENTELL.md.
FEATURE_NUMERIC_EDIT = "expose_numeric_edit"
FEATURE_LIST_COLUMNS = "list_columns"
FEATURE_DEVICE_IMAGES = "device_images"
FEATURE_STATISTICS = "statistics_tab"
EXPERIMENTAL_FEATURES: tuple[dict[str, str], ...] = (
    {"key": FEATURE_NUMERIC_EDIT, "since": "1.4.0", "icon": "mdi:numeric"},
    {"key": FEATURE_DEVICE_IMAGES, "since": "1.5.0", "icon": "mdi:image-plus-outline"},
    {"key": FEATURE_LIST_COLUMNS, "since": "1.4.0", "icon": "mdi:view-column-outline"},
    {"key": FEATURE_STATISTICS, "since": "1.5.0", "icon": "mdi:chart-box-outline"},
    {"key": "network_parents", "since": "1.5.0", "icon": "mdi:graph-outline"},
    {"key": "category_toggles", "since": "1.6.0", "icon": "mdi:eye-outline"},
    {"key": "notification_center", "since": "1.1.1", "icon": "mdi:bell-ring-outline"},
    {"key": "external_broker", "since": "1.3.0", "icon": "mdi:server-network"},
)
EXPERIMENTAL_KEYS: tuple[str, ...] = tuple(f["key"] for f in EXPERIMENTAL_FEATURES)
