// Configuration
let config = {
    enabled: true,
    interval: 5 // Default
};

let intervalId = null;

// Initialize
chrome.storage.local.get(['enabled', 'interval'], (result) => {
    if (result.enabled !== undefined) config.enabled = result.enabled;
    if (result.interval !== undefined) config.interval = result.interval;

    startMonitoring();
});

// Watch for changes
chrome.storage.onChanged.addListener((changes, area) => {
    if (area === 'local') {
        if (changes.enabled) config.enabled = changes.enabled.newValue;
        if (changes.interval) config.interval = changes.interval.newValue;

        // Restart monitoring with new settings
        startMonitoring();
    }
});

function startMonitoring() {
    // Clear existing interval
    if (intervalId) clearInterval(intervalId);

    // If disabled, stop here
    if (config.enabled === false) return;

    // Start check loop
    console.log('[MCP Auto-Approve] Started monitoring with interval:', config.interval);
    intervalId = setInterval(checkForButton, config.interval * 1000);

    // Run one check immediately
    checkForButton();
}

function checkForButton() {
    if (!config.enabled) return;

    // Selector based on user request: span with class "group/tool-message" containing button with "btn-primary"
    // Since "group/tool-message" contains a slash, we must escape it in the selector if we use standard querySelector
    // But CSS.escape is safer if we build it dynamically. Here we hardcode.
    // The class is often "group/tool-message". In logic, we likely target the button inside that container.
    // DOM structure assumption: <span class="group/tool-message ..."> ... <button class="btn-primary ..."> ...

    const selector = 'span[class*="group/tool-message"] button.btn-primary';
    const buttons = document.querySelectorAll(selector);

    buttons.forEach(btn => {
        // Optional: extra check to ensure it's not already clicked or hidden?
        // Usually clicking it removes it or changes state.
        // We can add a simple check to see if we recently clicked it to avoid spamming if the UI lags.
        if (btn.offsetParent !== null) { // Visible
            console.log('[MCP Auto-Approve] Found button, clicking...', btn);
            btn.click();
        }
    });
}
