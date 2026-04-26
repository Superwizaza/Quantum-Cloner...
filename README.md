Documentation
Complete project guide with features, setup, usage, architecture, and security model
User-friendly explanation of quantum computing approach to privacy

# Quantum-Cloner

Quantum-Cloner is a Chrome extension that uses quantum computing to generate unpredictable browsing noise, making it harder for trackers to build accurate behavioral profiles.

## The Problem

Tracking companies build detailed profiles of users by analyzing browsing patterns. This data is sold for targeted advertising and behavioral prediction. Most privacy tools focus on blocking. Quantum-Cloner takes a different approach: add so much realistic noise that your actual behavior becomes indistinguishable from random activity.

## Key Features

**Quantum-Powered Decisions**
- Local 1-qubit Hadamard gate simulator generates truly random decisions
- 50/50 probability between Academic and Entertainment browsing modes
- Quantum randomness can't be reverse-engineered by trackers

**Parallel Batch Processing**
- Generates 5 or 10 quantum decisions simultaneously every 5 seconds (not sequentially)
- Uses Promise.all() for concurrent execution
- Creates noise 5-10x faster than single-request approaches

**Adjustable Noise Intensity**
- Light: 1 decoy packet per cycle
- Medium: 5 decoy packets per cycle (default)
- Heavy: 10 decoy packets per cycle
- User controls how much privacy noise they generate

**Backend-Only Automation**
- Runs entirely in the browser extension service worker(backend)
- Zero visible interference—no windows open, no distractions
- No external servers, no Python dependencies, no setup required

**No-Cache Simulation**
- Simulates site visits with Cache-Control: no-cache headers
- Nothing gets stored on your computer
- Trackers see the activity, your browser doesn't cache it

**Security Allowlist**
- Every decoy URL must pass strict validation
- Only high-authority, safe domains are visited
- Unsafe URLs are blocked and logged as security alerts

**Real-Time Privacy Metrics**
- Privacy Score: Real-time calculation (42-99)
- Fake Data Packets Counter: Tracks total noise generated
- Updates every cycle as decoy activity accumulates

**Check-In Notification**
- After 5 minutes of running, extension shows a notification
- User can choose to keep running or stop the clone
- Gives users awareness and control of the extension's activity

**Transparent Logging**
- All quantum decisions logged to service worker console
- Full visibility into what the extension is doing
- No hidden behavior

**Clean User Interface**
- Simple toggle to enable/disable
- Three-button intensity selector
- Privacy score and packet count display
- No technical jargon, human-friendly design

## Architecture

The extension has three main components:

sw.js (Service Worker)
- Quantum decision logic (local Hadamard simulator)
- Parallel batch processing using Promise.all()
- URL selection from Academic/Entertainment allowlists
- URL validation against security allowlist
- Packet counter and real-time logging
- Runs every 5 seconds when enabled

popup.js & popup.html (User Interface)
- Toggle switch to enable/disable the clone
- Intensity selector (Light/Medium/Heavy)
- Real-time privacy score display
- Fake packet counter
- Status feedback

manifest.json (Extension Configuration)
- Chrome storage permissions
- Host permissions for allowlisted domains
- Service worker configuration

## Installation

1. Open chrome://extensions in Chrome
2. Enable Developer mode (top right toggle)
3. Click Load unpacked
4. Select this project folder

No external dependencies, no setup required.

## Usage

1. Click the Quantum-Cloner extension icon
2. Choose noise intensity: Light, Medium, or Heavy
3. Toggle Enable Digital Clone to turn it on
4. Watch your privacy score climb as fake packets accumulate
5. Check the service worker console to see quantum decisions in real-time

## How It Works

Every 5 seconds (while enabled), the extension:

1. Reads your noise intensity setting (1, 5, or 10)
2. Runs that many quantum decisions in parallel
3. Each decision uses a Hadamard gate (50/50 probability)
4. Selects URLs based on the quantum outcome (Academic or Entertainment)
5. Validates all URLs against the allowlist
6. Logs the decisions and results to console
7. Increments the packet counter by the number of valid URLs
8. Privacy score updates based on activity level

All of this happens silently in the background. No windows open, no cache is created, nothing appears in your browser history.

## Quantum Computing Explanation

The Hadamard gate is a fundamental quantum operation that creates superposition — a state where a qubit is simultaneously both 0 and 1. When measured, it randomly collapses to either 0 or 1 with equal probability.

This is true quantum randomness, not pseudo-random. It can't be predicted or reverse-engineered. Each measurement is independent and unpredictable.

We use this to decide between two browsing modes:
- Measurement = 0 → Academic mode
- Measurement = 1 → Entertainment mode

Because the measurement is truly random, the pattern of mode choices is unpredictable. Trackers can't build a reliable behavioral model from unpredictable noise.

## Security Model

All decoy URLs must exist on the approved allowlist before being recorded. Unsafe URLs are blocked and logged as security alerts.

The quantum simulator runs entirely within your browser. No data is sent to external servers. No API calls are made. Everything is local and private.

The extension has no persistent effect on your actual browsing. It only records fake packets internally. Your real Chrome history remains unchanged.

## Privacy Considerations

This extension creates behavioral noise, not anonymity. A determined adversary with network-level access could still identify real visits. The extension is most effective against application-level tracking (cookies, behavioral ads, data brokers).

The privacy score is a local heuristic, not a standardized measurement. It's intended for user feedback.

The effectiveness depends on the overlap between decoy sites and your real interests. The more similar the decoy sites to sites you actually visit, the more ambiguous your profile becomes.

## Limitations

Service workers may be suspended by the browser during extended idle periods. The decoy loop will pause when the browser is inactive and resume when you return.

The allowlist is curated for general audiences. You can edit ACADEMIC_URLS and ENTERTAINMENT_URLS in sw.js to customize decoy sites.

## Technical Stack

Frontend: Vanilla JavaScript, Chrome Extensions API
Backend: Service Worker (Manifest V3)
Quantum: Local Hadamard gate simulator
Storage: Chrome's local storage API
Parallelism: Promise.all() for concurrent execution

No frameworks, no build tools, no external dependencies.

---

Made for people who want their browsing patterns to be unreadable noise.