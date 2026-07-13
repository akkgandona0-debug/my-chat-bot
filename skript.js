var hardModeEnabled = false;

function toggleMenu() {
    var menu = document.getElementById('actionMenu');
    menu.style.display = (menu.style.display === 'none') ? 'block' : 'none';
}

function insert(text) {
    document.getElementById('taskInput').value = text + " ";
    document.getElementById('actionMenu').style.display = 'none';
}

function addMessage(sender, text) {
    var historyDiv = document.getElementById('history');
    if (historyDiv) {
        historyDiv.insertAdjacentHTML('beforeend', '<p><b>' + sender + ':</b> ' + text + '</p>');
        historyDiv.scrollTop = historyDiv.scrollHeight;
    }
    var resultDiv = document.getElementById('result');
    if (resultDiv) resultDiv.innerText = text;
}

function solveTask() {
    var inputField = document.getElementById('taskInput');
    if (!inputField) return;
    var input = inputField.value.trim();
    if (input === "") return;
    
    addMessage("Ты", input);
    var lowerInput = input.toLowerCase();
    inputField.value = '';

    // 1. Поиск в "Мозге" (поддерживает и объекты, и массивы)
    for (var category in chatbotBrain) {
        var data = chatbotBrain[category];
        
        // Если keys — это объект (как в howAreYou)
        if (data.keys && !Array.isArray(data.keys) && data.keys[lowerInput]) {
            var item = data.keys[lowerInput];
            addMessage("ИИ", hardModeEnabled ? item.hard : item.res);
            return;
        } 
        // Если keys — это массив (как в greetings, jokes, study)
        else if (data.keys && Array.isArray(data.keys) && data.keys.includes(lowerInput)) {
            var responses = hardModeEnabled ? data.hardResponses : data.responses;
            addMessage("ИИ", responses[Math.floor(Math.random() * responses.length)]);
            return;
        }
    }

    // 2. Команды режима
    if (lowerInput.includes("???")) {
        hardModeEnabled = false;
        addMessage("ИИ", "Хард-режим выключен.");
    } else if (lowerInput.includes("!!!")) {
        hardModeEnabled = true;
        addMessage("ИИ", "Хард-режим включен.");
    }
    // 3. Математика
    else if (/\d+/.test(lowerInput)) {
        try {
            var clean = lowerInput.replace(/[^0-9+\-*/().]/g, '');
            addMessage("ИИ", "Результат: " + new Function('return ' + clean)());
        } catch(e) {
            addMessage("ИИ", "Ошибка в примере.");
        }
    }
    // 4. Иначе
    else {
        addMessage("ИИ", "Я вас слушаю. Спроси 'Как дела?' или дай задачу.");
    }
}
