function updateTime() {
    const now = new Date();

    const year = now.getFullYear();
    const month = now.getMonth() + 1; // getMonth() returns 0-11
    const day = now.getDate();

    const hours = String(now.getHours()).padStart(2, '0');
    const minutes = String(now.getMinutes()).padStart(2, '0');

    const dateElement = document.getElementById('date');
    const timeElement = document.getElementById('time');

    dateElement.textContent = `${month}.${day}.${year}`;
    timeElement.textContent = `${hours}:${minutes}`;
}

// Update the time immediately and then every minute
updateTime();
setInterval(updateTime, 60000);