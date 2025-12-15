// Save options to chrome.storage
document.getElementById('save').addEventListener('click', () => {
    const interval = document.getElementById('interval').value;
    chrome.storage.local.set(
        { interval: parseInt(interval, 10) },
        () => {
            // Update status to let user know options were saved.
            const status = document.getElementById('status');
            status.textContent = 'Saved!';
            status.classList.add('show');
            setTimeout(() => {
                status.classList.remove('show');
            }, 2000);
        }
    );
});

// Restores select box and checkbox state using the preferences
// stored in chrome.storage.
document.addEventListener('DOMContentLoaded', () => {
    chrome.storage.local.get(
        { interval: 5 }, // Default value
        (items) => {
            document.getElementById('interval').value = items.interval;
        }
    );
});
