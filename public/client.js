const socket = io();

// Get DOM elements
const messageForm = document.createElement('form');
const messagesDiv = document.getElementById('messages');
const messageInput = document.getElementById('messageInput');

// Add form to the document
messageInput.parentNode.insertBefore(messageForm, messageInput);
messageForm.appendChild(messageInput);

// Handle form submission
messageForm.addEventListener('submit', (e) => {
    e.preventDefault();
    if (messageInput.value.trim()) {
        // Emit the message
        socket.emit('chat message', messageInput.value);
        // Clear input
        messageInput.value = '';
    }
});

// Display received messages
socket.on('chat message', (msg) => {
    const messageElement = document.createElement('div');
    messageElement.className = 'message';
    messageElement.textContent = msg;
    messagesDiv.appendChild(messageElement);
    messagesDiv.scrollTop = messagesDiv.scrollHeight;
});