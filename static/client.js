document.addEventListener('DOMContentLoaded', function () {
    document.getElementById('btn').addEventListener('click', sendRequest);
});

sendRequest = async () => {
    let payload = '';

    for (let i = 0; i < 10_000; i++) {
        payload += `Payload Message: ${i}\n`;
    }

    const response = await fetch('read', {
        method: 'POST',
        body: payload
    });

    document.getElementById('msg').textContent = response.statusText;
    document.getElementById('body').textContent = await response.text();
}