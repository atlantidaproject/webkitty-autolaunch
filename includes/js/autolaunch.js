(function () {
   
    const COUNTDOWN_SECONDS = 4;
    const STORAGE_KEY = 'wk_autolaunch_goldhen';

    let isEnabled = localStorage.getItem(STORAGE_KEY) === 'true';
    let timer = null;
    let remaining = COUNTDOWN_SECONDS;

    function createUI() {
        const box = document.createElement('div');
        box.id = 'wk-autolaunch-box';
        box.style.cssText = [
            'position: fixed',
            'bottom: 20px',
            'right: 20px',
            'z-index: 99999',
            'background: rgba(17, 24, 39, 0.95)',
            'border: 2px solid #2563eb',
            'border-radius: 12px',
            'padding: 16px 20px',
            'color: #ffffff',
            'font-family: sans-serif',
            'box-shadow: 0 10px 25px rgba(0,0,0,0.6)',
            'min-width: 280px'
        ].join(';');

        box.innerHTML = `
            <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom:10px;">
                <strong style="font-size:16px;">авто запуск гх</strong>
                <label style="cursor:pointer; display:flex; align-items:center; gap:6px; font-size:14px;">
                    <input type="checkbox" id="wk-auto-toggle" ${isEnabled ? 'checked' : ''} style="width:18px; height:18px;">
                    <span>Вкл</span>
                </label>
            </div>
            <div id="wk-auto-status" style="font-size:14px; color:#93c5fd; margin-bottom:10px;">
                ${isEnabled ? 'Подготовка к запуску...' : 'Автозапуск отключен'}
            </div>
            <button id="wk-auto-cancel" style="display:none; width:100%; padding:10px; background:#dc2626; color:white; border:none; border-radius:8px; font-size:15px; font-weight:bold; cursor:pointer;">
                Отмена (или нажми O)
            </button>
        `;

        document.body.appendChild(box);


        document.getElementById('wk-auto-toggle').addEventListener('change', function (e) {
            isEnabled = e.target.checked;
            localStorage.setItem(STORAGE_KEY, isEnabled);
            if (isEnabled) {
                startCountdown();
            } else {
                cancelCountdown('Автозапуск отключен');
            }
        });

     
        document.getElementById('wk-auto-cancel').addEventListener('click', function () {
            cancelCountdown('Запуск отменен пользователем');
        });

    
        window.addEventListener('keydown', function (e) {
            if (timer && (e.keyCode === 8 || e.keyCode === 27 || e.keyCode === 116)) {
                cancelCountdown('Отменено с геймпада');
            }
        });
    }

    function startCountdown() {
        const statusEl = document.getElementById('wk-auto-status');
        const cancelBtn = document.getElementById('wk-auto-cancel');
        remaining = COUNTDOWN_SECONDS;

        cancelBtn.style.display = 'block';
        statusEl.style.color = '#fbbf24';
        statusEl.textContent = `Запуск GoldHEN через ${remaining} сек...`;

        timer = setInterval(function () {
            remaining--;
            if (remaining > 0) {
                statusEl.textContent = `Запуск GoldHEN через ${remaining} сек...`;
            } else {
                clearInterval(timer);
                timer = null;
                statusEl.style.color = '#34d399';
                statusEl.textContent = 'Запуск эксплойта...';
                cancelBtn.style.display = 'none';
                triggerGoldHEN();
            }
        }, 1000);
    }

    function cancelCountdown(reason) {
        if (timer) {
            clearInterval(timer);
            timer = null;
        }
        const statusEl = document.getElementById('wk-auto-status');
        const cancelBtn = document.getElementById('wk-auto-cancel');
        if (statusEl) {
            statusEl.style.color = '#9ca3af';
            statusEl.textContent = reason;
        }
        if (cancelBtn) {
            cancelBtn.style.display = 'none';
        }
    }

    function triggerGoldHEN() {
        localStorage.setItem('bareboneJB', 'true');
        const goldHenBtn = document.querySelector('[data-payload*="goldhen" i], [id*="goldhen" i], button[onclick*="goldhen" i]');

        if (goldHenBtn) {
            goldHenBtn.click();
            return;
        }

        if (typeof HEN_PAYLOADS !== 'undefined' && Array.isArray(HEN_PAYLOADS)) {
            const gh = HEN_PAYLOADS.find(p => p.name && p.name.toLowerCase().includes('goldhen'));
            if (gh && gh.path) {
                sessionStorage.setItem('payload_path', gh.path);
                window.location.href = './exploit.html';
                return;
            }
        }

        cancelCountdown('Ошибка: кнопка GoldHEN не найдена');
    }

    window.addEventListener('load', function () {

        setTimeout(function () {
            createUI();
            if (isEnabled) {
                startCountdown();
            }
        }, 600);
    });
})();
