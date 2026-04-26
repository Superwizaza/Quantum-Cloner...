// Service worker with quantum logic
// Runs the quantum simulator, batch processor, and decoy simulation logic
// Manages periodic execution every 5 seconds and check-in notifications

(() => {
console.log("Digital DNA service worker loaded 2026-04-25-backend-only");

// Local quantum simulator - Hadamard gate (50/50 probability)
// VS Code Copilot use
function getLocalQuantumDecision() {
    // Simulate a 1-qubit Hadamard gate measurement
    // Returns either 0 or 1 with equal probability
    const measurement = Math.random() < 0.5 ? 0 : 1;
    const mode = measurement === 0 ? 'Academic' : 'Entertainment';
    return { decision: String(measurement), mode };
}
const ALARM_NAME = 'digital-dna-backend-decoy';
let simulationInterval = null;

const ACADEMIC_URLS = [
    'https://www.rhs.org.uk/garden-inspiration',
    'https://www.bbc.com/future/article/space',
    'https://www.nasa.gov/',
    'https://www.khanacademy.org/science/biology',
    'https://www.nationalgeographic.com/environment',
    'https://www.worldwildlife.org/',
    'https://www.britannica.com/topic/gardening',
    'https://www.space.com/',
    'https://www.ted.com/topics/science',
    'https://www.metmuseum.org/art/collection',
];

const ENTERTAINMENT_URLS = [
    'https://www.espn.com/',
    'https://www.olympics.com/',
    'https://www.allrecipes.com/',
    'https://www.seriouseats.com/',
    'https://www.imdb.com/',
    'https://www.roadtrips.com/blog/',
    'https://www.bikeleague.org/',
    'https://www.menshealth.com/fitness/',
    'https://www.who.int/news-room'
];

const OFFICIAL_SAFE_URLS = new Set([
    'https://www.rhs.org.uk/garden-inspiration',
    'https://www.bbc.com/future/article/space',
    'https://www.nasa.gov/',
    'https://www.khanacademy.org/science/biology',
    'https://www.nationalgeographic.com/',
    'https://www.worldwildlife.org/',
    'https://www.britannica.com/topic/gardening',
    'https://www.space.com/',
    'https://www.ted.com/topics/science',
    'https://www.metmuseum.org/art/collection',
    'https://www.atlasobscura.com/',
    'https://www.espn.com/',
    'https://www.olympics.com/',
    'https://www.allrecipes.com/',
    'https://www.seriouseats.com/',
    'https://www.imdb.com/',
    'https://www.roadtrips.com/blog/',
    'https://www.bikeleague.org/',
    'https://www.menshealth.com/fitness/',
    'https://www.who.int/news-room'
]);

function logCloneEvent(message) {
    // VS Code Copilot use
    console.log(`[${new Date().toISOString()}] [Digital DNA] ${message}`);
}

function getRandomUrl(urls) {
    return urls[Math.floor(Math.random() * urls.length)];
}

function isSafeUrl(candidateUrl) {
    // VS Code Copilot use
    if (typeof candidateUrl !== 'string' || candidateUrl.length === 0) return false;
    try {
        const urlObj = new URL(candidateUrl);
        return OFFICIAL_SAFE_URLS.has(urlObj.href) || OFFICIAL_SAFE_URLS.has(urlObj.href.replace(/\/$/, ''));
    } catch (e) {
        return false;
    }
}

function fetchQuantumDecision() {
    // Use local quantum simulator instead of external API
    const quantumResult = getLocalQuantumDecision();
    logCloneEvent(`Quantum Decision: ${quantumResult.decision} (${quantumResult.mode})`);
    return (quantumResult.mode === 'Academic') ? getRandomUrl(ACADEMIC_URLS) : getRandomUrl(ENTERTAINMENT_URLS);
}

function simulateBackendDecoy() {
    // VS Code Copilot use
    if (!chrome.storage) return;

    try {
        chrome.storage.local.get(['cloneActive', 'noiseIntensity'], (state) => {
            if (!state.cloneActive) {
                return;
            }

            const batchSize = state.noiseIntensity || 5;
            logCloneEvent(`Starting parallel batch: ${batchSize} quantum decisions`);

            const batchResults = [];

            for (let i = 0; i < batchSize; i++) {
                const quantumResult = getLocalQuantumDecision();
                const targetUrl = (quantumResult.mode === 'Academic')
                    ? getRandomUrl(ACADEMIC_URLS)
                    : getRandomUrl(ENTERTAINMENT_URLS);

                logCloneEvent(`[Parallel ${i + 1}] Quantum Decision: ${quantumResult.decision} (${quantumResult.mode})`);

                if (isSafeUrl(targetUrl)) {
                    logCloneEvent(`[Parallel ${i + 1}] Simulated request (no-cache): ${targetUrl}`);
                    batchResults.push(targetUrl);
                } else {
                    logCloneEvent(`[Parallel ${i + 1}] 🛑 Blocked: ${targetUrl}`);
                }
            }

            const validCount = batchResults.length;
            if (validCount > 0) {
                chrome.storage.local.get(['fakeDataPacketsSent'], (result) => {
                    const currentCount = (result.fakeDataPacketsSent || 0) + validCount;
                    chrome.storage.local.set({ fakeDataPacketsSent: currentCount }, () => {
                        logCloneEvent(`Batch complete: +${validCount} packets (no-cache). Total: ${currentCount}`);
                    });
                });
            }
        });
    } catch (error) {
        logCloneEvent(`Error in backend decoy: ${error.message}`);
    }
}

// Note: Using setInterval for 5-second triggers instead of Chrome alarms

// Handle storage changes
chrome.storage.onChanged.addListener((changes, areaName) => {
    logCloneEvent(`Storage changed in area: ${areaName}`);
    logCloneEvent(`Changes: ${JSON.stringify(Object.keys(changes))}`);

    if (areaName !== 'local') return;
    if (!changes.cloneActive) {
        logCloneEvent('No cloneActive change detected');
        return;
    }

    const newValue = changes.cloneActive.newValue;
    logCloneEvent(`cloneActive changed to: ${newValue}`);

    if (newValue === true) {
        // Turn on: start 5-second interval immediately
        logCloneEvent('Clone enabled - running decoy every 5 seconds (no visible windows)');

        // Run immediately (no wait)
        simulateBackendDecoy();

        // Then run every 5 seconds
        if (simulationInterval) clearInterval(simulationInterval);
        simulationInterval = setInterval(() => {
            simulateBackendDecoy();
        }, 5000);

        logCloneEvent('Interval started: 5 seconds');

        // Show check-in notification after 5 minutes
        setTimeout(() => {
            chrome.storage.local.get(['cloneActive'], (state) => {
                if (state.cloneActive) {
                    chrome.notifications.create('quantum-cloner-checkin', {
                        type: 'basic',
                        iconUrl: 'data:image/svg+xml,<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 128 128"><text x="64" y="64" font-size="80" text-anchor="middle" dy=".3em">⚛️</text></svg>',
                        title: 'Quantum-Cloner Check-In',
                        message: 'Still generating privacy noise. Click to stop.',
                        buttons: [
                            { title: 'Keep Running' },
                            { title: 'Stop' }
                        ]
                    });
                    logCloneEvent('Check-in notification shown');
                }
            });
        }, 5 * 60 * 1000); // 5 minutes
    } else {
        // Turn off: stop interval
        logCloneEvent('Clone disabled - backend automation stopped');
        if (simulationInterval) {
            clearInterval(simulationInterval);
            simulationInterval = null;
            logCloneEvent('Interval cleared');
        }
    }
});

// Handle notification clicks
chrome.notifications.onButtonClicked.addListener((notifId, btnIndex) => {
    if (notifId === 'quantum-cloner-checkin') {
        if (btnIndex === 1) { // Stop button
            logCloneEvent('User clicked Stop on check-in notification');
            chrome.storage.local.set({ cloneActive: false });
        } else { // Keep Running button
            logCloneEvent('User clicked Keep Running on check-in notification');
        }
        chrome.notifications.clear(notifId);
    }
});

// Initialize on install
chrome.runtime.onInstalled.addListener(() => {
    logCloneEvent('Digital DNA installed - ready to enable');
    // Clear any existing intervals
    if (simulationInterval) {
        clearInterval(simulationInterval);
        simulationInterval = null;
    }
    // Initialize storage with cloneActive = false
    chrome.storage.local.set({
        cloneActive: false,
        fakeDataPacketsSent: 0
    }, () => {
        logCloneEvent('Initialized storage: cloneActive=false, packets=0');
    });
});
})();
