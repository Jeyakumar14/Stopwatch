let stopwatchInterval;
let elapsedTime = 0;
let isRunning = false;

function startStop() {
    if (isRunning) {
        clearInterval(stopwatchInterval);
        document.getElementById('startStopButton').textContent = 'Start';
    } else {
        stopwatchInterval = setInterval(updateTime, 1000);
        document.getElementById('startStopButton').textContent = 'Stop';
    }
    isRunning = !isRunning;
}

function reset() {
    clearInterval(stopwatchInterval);
    elapsedTime = 0;
    isRunning = false;
    document.getElementById('startStopButton').textContent = 'Start';
    // Directly reset display to 00:00:00 without triggering elapsedTime++
    document.getElementById('display').textContent = '00:00:00';
}

function updateTime() {
    elapsedTime++;
    const hours = Math.floor(elapsedTime / 3600);
    const minutes = Math.floor((elapsedTime % 3600) / 60);
    const seconds = elapsedTime % 60;
    document.getElementById('display').textContent = `${formatTime(hours)}:${formatTime(minutes)}:${formatTime(seconds)}`;
}

function formatTime(time) {
    return time.toString().padStart(2, '0');
}
