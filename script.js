const socket = io();
const chatContainer = document.getElementById('chat-container');
const messages = document.getElementById('messages');
const form = document.getElementById('form');
const input = document.getElementById('input');

// Handle Sending Messages
form.addEventListener('submit', (e) => {
    e.preventDefault();
    if (input.value) {
        const msgData = {
            id: Math.random().toString(36).substr(2, 9),
            text: input.value
        };
        socket.emit('chat message', msgData);
        input.value = '';
    }
});

// Handle Receiving Messages
socket.on('chat message', (data) => {
    const item = document.createElement('div');
    item.classList.add('message');
    item.id = data.id;
    item.innerHTML = `<span class="prompt"> ghost@void:~$ </span> ${data.text}`;
    messages.appendChild(item);
    messages.scrollTop = messages.scrollHeight;

    // 1. Trigger Screen Shake
    chatContainer.classList.add('shake');
    setTimeout(() => chatContainer.classList.remove('shake'), 200);

    // 2. Play Ghostly Blip Sound
    let audio = new Audio('https://www.soundjay.com/buttons/sounds/button-50.mp3');
    audio.volume = 0.1;
    audio.play();

    // 3. Start the Glitch-Out 1.5s before deletion (at 58.5 seconds)
    setTimeout(() => {
        item.classList.add('vanishing');
    }, 58500); 
});

// Handle Server Deletion
socket.on('delete message', (id) => {
    const el = document.getElementById(id);
    if (el) el.remove();
});
socket.on('user count', (count) => {
    document.getElementById('ghost-count').innerText = `Ghosts Online: ${count}`;
});