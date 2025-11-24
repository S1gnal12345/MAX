function playSound() {
    const sound = document.getElementById('sound');
    const button = document.querySelector('.send-button');
    
    // Воспроизводим звук
    sound.play().catch(e => {
        console.log('Ошибка воспроизведения звука:', e);
        alert('Нажмите на страницу для разрешения воспроизведения звуков!');
    });
    
    // Добавляем сообщение в чат
    addMessage();
}

function addMessage() {
    const messagesContainer = document.querySelector('.messages');
    const input = document.querySelector('.message-input input');
    
    if (input.value.trim() === '') {
        input.value = '😂 Смех ребенка!';
    }
    
    const messageHTML = `
        <div class="message sent">
            <div class="message-content">
                ${input.value}
            </div>
            <span class="time">${getCurrentTime()}</span>
        </div>
    `;
    
    messagesContainer.innerHTML += messageHTML;
    input.value = '';
    
    // Прокручиваем к последнему сообщению
    messagesContainer.scrollTop = messagesContainer.scrollHeight;
}

function getCurrentTime() {
    const now = new Date();
    return `${now.getHours().toString().padStart(2, '0')}:${now.getMinutes().toString().padStart(2, '0')}`;
}

// Добавляем обработчик нажатия Enter
document.querySelector('.message-input input').addEventListener('keypress', function(e) {
    if (e.key === 'Enter') {
        playSound();
    }
});

// Обработчики для контактов
document.querySelectorAll('.contact').forEach(contact => {
    contact.addEventListener('click', function() {
        document.querySelectorAll('.contact').forEach(c => c.classList.remove('active'));
        this.classList.add('active');
        
        const name = this.querySelector('h3').textContent;
        document.querySelector('.chat-header h2').textContent = name;
    });
});