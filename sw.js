const CACHE_NAME = 'routine-cache-v15';
const META_CACHE_NAME = 'routine-meta-v1';
const ALERT_CONFIG_URL = '/__routine_alert_config__.json';
const SENT_ALERTS_URL = '/__routine_sent_alerts__.json';
const ASSETS = [
    './',
    './index.html',
    './css/style.css',
    './js/data.js',
    './js/app.js',
    './manifest.json',
    './logo_no_bg.svg',
    './logo_dark_bg.svg',
    './logo_light_bg.svg',
    './logo_dark_bg.png',
    './badge_monochrome.svg'
];

// Install Event - cache assets
self.addEventListener('install', (e) => {
    e.waitUntil(
        caches.open(CACHE_NAME).then((cache) => {
            return cache.addAll(ASSETS);
        }).then(() => self.skipWaiting())
    );
});

// Activate Event - clean old caches
self.addEventListener('activate', (e) => {
    e.waitUntil(
        caches.keys().then((keys) => {
            return Promise.all(
                keys.map((key) => {
                    if (key !== CACHE_NAME && key !== META_CACHE_NAME) {
                        return caches.delete(key);
                    }
                })
            );
        }).then(() => self.clients.claim())
    );
});

async function readMetaJson(url, fallback) {
    try {
        const cache = await caches.open(META_CACHE_NAME);
        const res = await cache.match(url);
        if (res) return await res.json();
    } catch (e) {}
    return fallback;
}

async function writeMetaJson(url, data) {
    try {
        const cache = await caches.open(META_CACHE_NAME);
        await cache.put(url, new Response(JSON.stringify(data), {
            headers: { 'Content-Type': 'application/json' }
        }));
    } catch (e) {}
}

function parseTimeSW(timeStr) {
    const parts = timeStr.trim().split(/\s+/);
    if (parts.length < 2) return { hours: 0, minutes: 0 };
    let [hours, minutes] = parts[0].split(':').map(Number);
    const modifier = parts[1].toUpperCase();
    if (modifier === 'PM' && hours < 12) hours += 12;
    if (modifier === 'AM' && hours === 12) hours = 0;
    return { hours, minutes };
}

function parseRangeSW(rangeStr) {
    const parts = rangeStr.replace(/–|—/g, '-').split('-').map(s => s.trim());
    if (parts.length < 2) return null;
    const start = parseTimeSW(parts[0]);
    return {
        startMin: start.hours * 60 + start.minutes,
        startStr: parts[0]
    };
}

async function checkAlertsInSW() {
    const config = await readMetaJson(ALERT_CONFIG_URL, null);
    if (!config || !config.notificationsEnabled || config.vacationMode) return;

    const now = new Date();
    const dayMap = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];
    const currentDay = dayMap[now.getDay()];
    const currentMin = now.getHours() * 60 + now.getMinutes();
    const dateStr = `${now.getFullYear()}-${String(now.getMonth() + 1).padStart(2, '0')}-${String(now.getDate()).padStart(2, '0')}`;
    const offset = Number.isFinite(config.alertTimeOffset) && config.alertTimeOffset > 0 ? config.alertTimeOffset : 10;

    const baseClasses = (config.routineData && config.routineData[currentDay]) || [];
    const overrideClasses = (config.overrides && config.overrides[dateStr]) || [];
    const dayClasses = [...baseClasses, ...overrideClasses];

    const sent = await readMetaJson(SENT_ALERTS_URL, {});
    let changed = false;

    for (const cls of dayClasses) {
        const range = parseRangeSW(cls.time);
        if (!range) continue;

        const minutesDiff = range.startMin - currentMin;
        const roomStr = cls.room || 'ECE-105';

        if (minutesDiff <= offset && minutesDiff > 0) {
            const key = `${dateStr}_${cls.code}_${range.startMin}_offset`;
            if (!sent[key]) {
                sent[key] = true;
                changed = true;
                await self.registration.showNotification(
                    `Class starts in ${minutesDiff} minute${minutesDiff === 1 ? '' : 's'}!`,
                    {
                        body: `${cls.code} ${cls.name ? `- ${cls.name}` : ''} in Room ${roomStr} starts at ${range.startStr}.`,
                        icon: 'logo_dark_bg.png',
                        badge: 'badge_monochrome.svg',
                        tag: `class-offset-${cls.code}-${range.startMin}`,
                        requireInteraction: true
                    }
                );
            }
        }

        if (minutesDiff <= 0 && minutesDiff >= -5) {
            const key = `${dateStr}_${cls.code}_${range.startMin}_start`;
            if (!sent[key]) {
                sent[key] = true;
                changed = true;
                await self.registration.showNotification('Class starting now!', {
                    body: `${cls.code} ${cls.name ? `- ${cls.name}` : ''} is starting in Room ${roomStr}.`,
                    icon: 'logo_dark_bg.png',
                    badge: 'badge_monochrome.svg',
                    tag: `class-start-${cls.code}-${range.startMin}`,
                    requireInteraction: true
                });
            }
        }
    }

    if (changed) {
        // Prune keys from previous days
        for (const k of Object.keys(sent)) {
            if (!k.startsWith(dateStr)) delete sent[k];
        }
        await writeMetaJson(SENT_ALERTS_URL, sent);
    }
}

self.addEventListener('message', (e) => {
    if (e.data && e.data.type === 'SYNC_ALERT_CONFIG') {
        e.waitUntil(writeMetaJson(ALERT_CONFIG_URL, e.data.config));
    }
});

self.addEventListener('periodicsync', (e) => {
    if (e.tag === 'check-class-alerts') {
        e.waitUntil(checkAlertsInSW());
    }
});

// Notification Click Event - Open or focus the app
self.addEventListener('notificationclick', (e) => {
    e.notification.close();
    e.waitUntil(
        clients.matchAll({ type: 'window', includeUncontrolled: true }).then((clientList) => {
            // If the app is already open, focus it
            for (const client of clientList) {
                if (client.url.includes(self.registration.scope) && 'focus' in client) {
                    return client.focus();
                }
            }
            // Otherwise, open a new window
            if (clients.openWindow) {
                return clients.openWindow('./');
            }
        })
    );
});

// Fetch Event - Network first falling back to cache
self.addEventListener('fetch', (e) => {
    e.respondWith(
        fetch(e.request)
            .then((response) => {
                // If response is valid, update the cache dynamically
                if (response && response.status === 200 && response.type === 'basic') {
                    const responseClone = response.clone();
                    caches.open(CACHE_NAME).then((cache) => {
                        cache.put(e.request, responseClone);
                    });
                }
                return response;
            })
            .catch(() => {
                // Offline fallback to cache
                return caches.match(e.request).then((cachedResponse) => {
                    if (cachedResponse) {
                        return cachedResponse;
                    }
                    // If offline and navigating to a page, load index.html from cache
                    if (e.request.mode === 'navigate') {
                        return caches.match('./index.html');
                    }
                });
            })
    );
});
