// Popup logic
// Manages toggle switch, noise intensity selector, and real-time UI updates
// Syncs with service worker storage for state management

function isMissingReceiverError(value) {
	const message = typeof value === 'string' ? value : value && value.message ? value.message : '';
	return message.includes('Could not establish connection. Receiving end does not exist.');
}

window.addEventListener('unhandledrejection', (event) => {
	if (isMissingReceiverError(event.reason)) {
		event.preventDefault();
		event.stopImmediatePropagation();
	}
});

window.addEventListener('error', (event) => {
	if (isMissingReceiverError(event.error) || isMissingReceiverError(event.message)) {
		event.preventDefault();
		event.stopImmediatePropagation();
	}
});

const POPUP_BUILD_ID = '2026-04-25-backend-only';
console.log('Digital DNA popup loaded', POPUP_BUILD_ID);

const cloneToggle = document.getElementById('clone-toggle');
const privacyScoreElement = document.getElementById('privacy-score');
const packetCountElement = document.getElementById('packet-count');
const intensityButtons = document.querySelectorAll('.intensity-btn');

if (!cloneToggle) {
    console.error('ERROR: clone-toggle element not found!');
} else {
    console.log('✓ clone-toggle element found');
}

function getPrivacyScore(cloneActive, packetCount) {
	// VS Code Copilot use
	const baseScore = cloneActive ? 78 : 42;
	const packetBonus = Math.min(packetCount * 2, 18);
	return Math.min(baseScore + packetBonus, 99);
}

function updateUi({ cloneActive = false, fakeDataPacketsSent = 0 } = {}) {
	cloneToggle.checked = cloneActive;
	packetCountElement.textContent = String(fakeDataPacketsSent);
	privacyScoreElement.textContent = String(getPrivacyScore(cloneActive, fakeDataPacketsSent));
}

function renderState() {
	chrome.storage.local.get(['cloneActive', 'fakeDataPacketsSent', 'noiseIntensity'], (state) => {
		if (chrome.runtime.lastError) {
			console.warn('Failed to read clone state:', chrome.runtime.lastError.message);
			updateUi({ cloneActive: false, fakeDataPacketsSent: 0 });
			return;
		}

		const intensity = state.noiseIntensity || 5;
		updateUi({
			cloneActive: Boolean(state.cloneActive),
			fakeDataPacketsSent: typeof state.fakeDataPacketsSent === 'number' ? state.fakeDataPacketsSent : 0
		});

		// Update active button
		intensityButtons.forEach(btn => {
			btn.classList.toggle('active', parseInt(btn.dataset.intensity) === intensity);
		});
	});
}

// Intensity button handlers
intensityButtons.forEach(btn => {
	btn.addEventListener('click', () => {
		const intensity = parseInt(btn.dataset.intensity);
		chrome.storage.local.set({ noiseIntensity: intensity }, () => {
			console.log(`POPUP: Noise intensity set to ${intensity}`);
			renderState();
		});
	});
});

cloneToggle.addEventListener('change', () => {
	const newState = cloneToggle.checked;
	console.log(`POPUP: Toggle clicked. Checkbox checked=${newState}`);
	console.log(`POPUP: Saving cloneActive: ${newState}`);
	chrome.storage.local.set({ cloneActive: newState }, () => {
		if (chrome.runtime.lastError) {
			console.warn('Failed to toggle clone:', chrome.runtime.lastError.message);
		} else {
			console.log(`POPUP: ✓ Saved cloneActive=${newState}`);
		}
	});
});

chrome.storage.onChanged.addListener((changes, areaName) => {
	if (areaName !== 'local') {
		return;
	}

	if (changes.cloneActive || changes.fakeDataPacketsSent || changes.noiseIntensity) {
		renderState();
	}
});

renderState();
