class KirbyBallGame {
    constructor() {
        this.kirbys = [];
        this.ballHolder = null;
        this.gameState = 'setup'; // setup, absorbing, running, selecting, finished
        this.gameArea = document.getElementById('gameArea');
        this.ball = document.getElementById('ball');
        this.message = document.getElementById('message');
        this.resultPanel = document.getElementById('resultPanel');
        this.resultMessage = document.getElementById('resultMessage');
        
        // Contestants system
        this.contestants = this.loadContestants();
        this.playerChoices = {}; // {playerId: kirbyIndex}
        this.gamePhase = 'setup'; // setup, choosing, reveal, finished
        this.currentActivePlayer = null; // Jugador actualmente seleccionado
        
        this.initializeControls();
        this.initializeContestants();
    }
    
    initializeControls() {
        const kirbyCountInput = document.getElementById('kirbyCount');
        const kirbyCountDisplay = document.getElementById('kirbyCountDisplay');
        const gameSpeedSlider = document.getElementById('gameSpeed');
        const gameSpeedDisplay = document.getElementById('gameSpeedDisplay');
        const movementTimeInput = document.getElementById('movementTime');
        const movementTimeDisplay = document.getElementById('movementTimeDisplay');
        const startButton = document.getElementById('startGame');
        const playAgainButton = document.getElementById('playAgain');
        
        // Overlay controls
        const controlsOverlay = document.getElementById('controlsOverlay');
        const kirbyCountInputOverlay = document.getElementById('kirbyCountOverlay');
        const kirbyCountDisplayOverlay = document.getElementById('kirbyCountDisplayOverlay');
        const gameSpeedSliderOverlay = document.getElementById('gameSpeedOverlay');
        const gameSpeedDisplayOverlay = document.getElementById('gameSpeedDisplayOverlay');
        const movementTimeInputOverlay = document.getElementById('movementTimeOverlay');
        const movementTimeDisplayOverlay = document.getElementById('movementTimeDisplayOverlay');
        const startButtonOverlay = document.getElementById('startGameOverlay');
        const closeOverlayButton = document.getElementById('closeOverlay');
        
        // Update Kirby count display
        kirbyCountInput.addEventListener('input', (e) => {
            const value = Math.max(2, Math.min(50, parseInt(e.target.value) || 2));
            e.target.value = value;
            kirbyCountDisplay.textContent = value;
        });
        
        // Update speed display
        gameSpeedSlider.addEventListener('input', (e) => {
            gameSpeedDisplay.textContent = e.target.value;
        });
        
        // Update movement time display
        movementTimeInput.addEventListener('input', (e) => {
            const value = Math.max(1, Math.min(30, parseInt(e.target.value) || 5));
            e.target.value = value;
            movementTimeDisplay.textContent = value + 's';
        });
        
        // Overlay controls event listeners
        kirbyCountInputOverlay.addEventListener('input', (e) => {
            const value = Math.max(2, Math.min(50, parseInt(e.target.value) || 2));
            e.target.value = value;
            kirbyCountDisplayOverlay.textContent = value;
            // Sync with main controls
            kirbyCountInput.value = value;
            kirbyCountDisplay.textContent = value;
        });
        
        gameSpeedSliderOverlay.addEventListener('input', (e) => {
            gameSpeedDisplayOverlay.textContent = e.target.value;
            // Sync with main controls
            gameSpeedSlider.value = e.target.value;
            gameSpeedDisplay.textContent = e.target.value;
        });
        
        movementTimeInputOverlay.addEventListener('input', (e) => {
            const value = Math.max(1, Math.min(30, parseInt(e.target.value) || 5));
            e.target.value = value;
            movementTimeDisplayOverlay.textContent = value + 's';
            // Sync with main controls
            movementTimeInput.value = value;
            movementTimeDisplay.textContent = value + 's';
        });
        
        // Start game button
        startButton.addEventListener('click', () => {
            this.startGame();
        });
        
        // Start game button overlay
        startButtonOverlay.addEventListener('click', () => {
            controlsOverlay.style.display = 'none';
            this.startGame();
        });
        
        // Play again button
        playAgainButton.addEventListener('click', () => {
            this.showControlsOverlay();
        });
        
        // Close overlay button
        closeOverlayButton.addEventListener('click', () => {
            controlsOverlay.style.display = 'none';
        });
        
        // Close overlay when clicking outside
        controlsOverlay.addEventListener('click', (e) => {
            if (e.target === controlsOverlay) {
                controlsOverlay.style.display = 'none';
            }
        });
        
        // Contestants controls
        const addContestantBtn = document.getElementById('addContestant');
        const newContestantName = document.getElementById('newContestantName');
        const revealWinnerBtn = document.getElementById('revealWinner');
        const newRoundBtn = document.getElementById('newRound');
        
        addContestantBtn.addEventListener('click', () => {
            this.addContestant();
        });
        
        newContestantName.addEventListener('keypress', (e) => {
            if (e.key === 'Enter') {
                this.addContestant();
            }
        });
        
        revealWinnerBtn.addEventListener('click', () => {
            this.revealWinner();
        });
        
        newRoundBtn.addEventListener('click', () => {
            this.startNewRound();
        });
        
        // Clear selection button
        const clearSelectionBtn = document.getElementById('clearSelection');
        clearSelectionBtn.addEventListener('click', () => {
            this.clearActivePlayer();
        });
    }
    
    startGame() {
        if (this.gamePhase !== 'setup') return;
        
        const kirbyCount = Math.max(2, Math.min(50, parseInt(document.getElementById('kirbyCount').value) || 5));
        const speedValue = parseInt(document.getElementById('gameSpeed').value) || 500;
        const movementTime = Math.max(1, Math.min(30, parseInt(document.getElementById('movementTime').value) || 5));
        
        this.playerChoices = {};
        this.gamePhase = 'running';
        
        this.createKirbys(kirbyCount);
        this.positionBall();
        this.showMessage('¡Observa cuál Kirby absorbe la bolita!');
        
        setTimeout(() => {
            this.startAbsorption(speedValue, movementTime);
        }, 1500);
    }
    
    createKirbys(count) {
        // Clear existing Kirbys
        this.kirbys.forEach(kirby => kirby.element.remove());
        this.kirbys = [];
        
        const gameRect = this.gameArea.getBoundingClientRect();
        const margin = 120;
        
        for (let i = 0; i < count; i++) {
            const kirbyElement = document.createElement('div');
            kirbyElement.className = 'kirby';
            kirbyElement.dataset.index = i;
            
            // Position Kirbys in a circle or multiple circles for many Kirbys
            let x, y;
            if (count <= 12) {
                // Single circle for 12 or fewer Kirbys
                const angle = (2 * Math.PI * i) / count;
                const centerX = (gameRect.width - margin * 2) / 2;
                const centerY = (gameRect.height - margin * 2) / 2;
                const radius = Math.min(centerX, centerY) * 0.6;
                
                x = centerX + Math.cos(angle) * radius + margin - 60;
                y = centerY + Math.sin(angle) * radius + margin - 60;
            } else {
                // Random positioning for many Kirbys
                x = Math.random() * (gameRect.width - margin * 2 - 120) + margin;
                y = Math.random() * (gameRect.height - margin * 2 - 120) + margin;
            }
            
            kirbyElement.style.left = `${x}px`;
            kirbyElement.style.top = `${y}px`;
            
            // Add click event for selection
            kirbyElement.addEventListener('click', () => {
                if (this.gameState === 'selecting') {
                    this.selectKirby(i);
                }
            });
            
            this.gameArea.appendChild(kirbyElement);
            
            this.kirbys.push({
                element: kirbyElement,
                index: i,
                x: x,
                y: y,
                targetX: x,
                targetY: y,
                vx: 0,
                vy: 0
            });
        }
    }
    
    positionBall() {
        const gameRect = this.gameArea.getBoundingClientRect();
        const x = gameRect.width / 2 - 10;
        const y = gameRect.height / 2 - 10;
        
        this.ball.style.left = `${x}px`;
        this.ball.style.top = `${y}px`;
        this.ball.style.opacity = '1';
        this.ball.style.transform = 'scale(1)';
        this.ball.classList.remove('absorbed');
    }
    
    startAbsorption(speed, movementTime) {
        this.gameState = 'absorbing';
        
        // Select random Kirby to absorb the ball
        this.ballHolder = Math.floor(Math.random() * this.kirbys.length);
        const selectedKirby = this.kirbys[this.ballHolder];
        
        // Animate ball moving to selected Kirby
        const kirbyRect = selectedKirby.element.getBoundingClientRect();
        const gameRect = this.gameArea.getBoundingClientRect();
        
        const targetX = kirbyRect.left - gameRect.left + 20;
        const targetY = kirbyRect.top - gameRect.top + 20;
        
        this.ball.style.left = `${targetX}px`;
        this.ball.style.top = `${targetY}px`;
        
        // Add color change effect to Kirby for half a second
        selectedKirby.element.classList.add('absorbing');
        
        setTimeout(() => {
            this.ball.classList.add('absorbed');
            // Completely hide the ball
            this.ball.style.display = 'none';
            
            // Remove color effect after half a second
            setTimeout(() => {
                selectedKirby.element.classList.remove('absorbing');
            }, 500);
            
            this.showMessage('¡Los Kirbys están corriendo! Observa cuidadosamente...');
            
            setTimeout(() => {
                this.startRunning(speed, movementTime);
            }, 1000);
        }, 1000);
    }
    
    startRunning(speedValue, movementTime) {
        this.gameState = 'running';
        
        // Calculate settings based on speed value (1-1000) and custom time
        const moveSpeed = Math.max(0.1, speedValue / 50); // 0.02 to 20
        const duration = movementTime * 1000; // Convert seconds to milliseconds
        
        // Add running animation to all Kirbys
        this.kirbys.forEach(kirby => {
            kirby.element.classList.add('running');
        });
        
        // Start movement animation
        const startTime = Date.now();
        const gameRect = this.gameArea.getBoundingClientRect();
        const margin = 130;
        
        const animate = () => {
            const elapsed = Date.now() - startTime;
            const progress = elapsed / duration;
            
            if (progress >= 1) {
                this.stopRunning();
                return;
            }
            
            // Move each Kirby randomly
            this.kirbys.forEach(kirby => {
                // Generate random movement
                if (Math.random() < 0.1) {
                    kirby.vx = (Math.random() - 0.5) * moveSpeed;
                    kirby.vy = (Math.random() - 0.5) * moveSpeed;
                }
                
                // Update position
                kirby.x += kirby.vx;
                kirby.y += kirby.vy;
                
                // Bounce off walls (adjusted for larger Kirbys)
                if (kirby.x < margin || kirby.x > gameRect.width - margin - 120) {
                    kirby.vx *= -1;
                    kirby.x = Math.max(margin, Math.min(gameRect.width - margin - 120, kirby.x));
                }
                if (kirby.y < margin || kirby.y > gameRect.height - margin - 120) {
                    kirby.vy *= -1;
                    kirby.y = Math.max(margin, Math.min(gameRect.height - margin - 120, kirby.y));
                }
                
                // Apply position
                kirby.element.style.left = `${kirby.x}px`;
                kirby.element.style.top = `${kirby.y}px`;
            });
            
            requestAnimationFrame(animate);
        };
        
        animate();
    }
    
    stopRunning() {
        this.gamePhase = 'selecting';
        
        // Remove running animation
        this.kirbys.forEach(kirby => {
            kirby.element.classList.remove('running');
        });
        
        this.showMessage('¡Los Kirbys se han detenido! Cada jugador debe hacer clic en su nombre y luego en un Kirby.');
        this.showKirbyNumbers();
        this.enableKirbySelection();
        this.updateActivePlayerDisplay();
        this.updateContestantsList(); // Actualizar para hacer clickeables los jugadores
        document.getElementById('revealWinner').style.display = 'block';
    }
    
    showKirbyNumbers() {
        this.kirbys.forEach((kirby, index) => {
            const numberElement = document.createElement('div');
            numberElement.className = 'kirby-number';
            numberElement.textContent = index + 1;
            kirby.element.appendChild(numberElement);
        });
    }
    
    handleKirbyClick(kirbyIndex) {
        if (this.gamePhase !== 'selecting') return;
        
        // Check if a player is selected
        if (this.currentActivePlayer === null) {
            this.showMessage('Primero selecciona un jugador haciendo clic en su nombre.');
            return;
        }
        
        // Check if this player already chose
        if (this.playerChoices.hasOwnProperty(this.currentActivePlayer)) {
            alert('Este jugador ya ha elegido un Kirby.');
            return;
        }
        
        // Record the choice
        this.playerChoices[this.currentActivePlayer] = kirbyIndex;
        const playerName = this.contestants[this.currentActivePlayer].name;
        
        // Clear active player and update display
        this.clearActivePlayer();
        this.updateContestantsList();
        
        // Check if all players have chosen
        if (Object.keys(this.playerChoices).length === this.contestants.length) {
            this.showMessage('¡Todos los jugadores han elegido! Presiona "Revelar Ganador" para ver los resultados.');
        } else {
            const remaining = this.contestants.length - Object.keys(this.playerChoices).length;
            this.showMessage(`${playerName} eligió Kirby #${kirbyIndex + 1}. Faltan ${remaining} jugadores por elegir.`);
        }
    }
    
    selectActivePlayer(playerIndex) {
        // Check if this player already chose
        if (this.playerChoices.hasOwnProperty(playerIndex)) {
            alert('Este jugador ya ha elegido un Kirby.');
            return;
        }
        
        this.currentActivePlayer = playerIndex;
        this.updateContestantsList();
        this.updateActivePlayerDisplay();
        
        const playerName = this.contestants[playerIndex].name;
        this.showMessage(`${playerName} seleccionado. Ahora haz clic en un Kirby para elegirlo.`);
    }
    
    clearActivePlayer() {
        this.currentActivePlayer = null;
        this.updateContestantsList();
        this.updateActivePlayerDisplay();
        
        if (this.gamePhase === 'selecting') {
            this.showMessage('¡Los Kirbys se han detenido! Cada jugador debe hacer clic en su nombre y luego en un Kirby.');
        }
    }
    
    updateActivePlayerDisplay() {
        const currentPlayerInfo = document.getElementById('currentPlayerInfo');
        const activePlayerName = document.getElementById('activePlayerName');
        
        if (this.currentActivePlayer !== null && this.gamePhase === 'selecting') {
            currentPlayerInfo.style.display = 'block';
            activePlayerName.textContent = this.contestants[this.currentActivePlayer].name;
        } else {
            currentPlayerInfo.style.display = 'none';
            activePlayerName.textContent = 'Ninguno';
        }
    }
    
    
    
    showMessage(text) {
        this.message.textContent = text;
        this.message.style.display = 'block';
    }
    
    resetGame() {
        this.gamePhase = 'setup';
        
        // Clear Kirbys
        this.kirbys.forEach(kirby => {
            kirby.element.remove();
        });
        this.kirbys = [];
        this.ballHolder = null;
        
        // Reset UI
        this.resultPanel.style.display = 'none';
        this.message.style.display = 'block';
        this.showMessage('Agrega jugadores y presiona "Iniciar Juego" para comenzar la ronda');
        
        // Reset ball
        this.ball.classList.remove('absorbed');
        this.ball.style.opacity = '0';
        this.ball.style.display = 'block';
    }
    
    showControlsOverlay() {
        const controlsOverlay = document.getElementById('controlsOverlay');
        
        // Reset game state
        this.gamePhase = 'setup';
        this.playerChoices = {};
        this.currentActivePlayer = null;
        this.updateActivePlayerDisplay();
        this.updateContestantsList();
        
        // Sync overlay values with main controls
        document.getElementById('kirbyCountOverlay').value = document.getElementById('kirbyCount').value;
        document.getElementById('kirbyCountDisplayOverlay').textContent = document.getElementById('kirbyCountDisplay').textContent;
        document.getElementById('gameSpeedOverlay').value = document.getElementById('gameSpeed').value;
        document.getElementById('gameSpeedDisplayOverlay').textContent = document.getElementById('gameSpeedDisplay').textContent;
        document.getElementById('movementTimeOverlay').value = document.getElementById('movementTime').value;
        document.getElementById('movementTimeDisplayOverlay').textContent = document.getElementById('movementTimeDisplay').textContent;
        
        controlsOverlay.style.display = 'flex';
        this.resetGame();
    }
    
    initializeContestants() {
        this.updateContestantsList();
        this.updateRanking();
    }
    
    loadContestants() {
        const saved = localStorage.getItem('kirbyGameContestants');
        if (saved) {
            return JSON.parse(saved);
        }
        return [{ name: 'Jugador 1', score: 0, wins: 0, games: 0, id: 0 }];
    }
    
    saveContestants() {
        localStorage.setItem('kirbyGameContestants', JSON.stringify(this.contestants));
    }
    
    addContestant() {
        const nameInput = document.getElementById('newContestantName');
        const name = nameInput.value.trim();
        
        if (name && name.length > 0) {
            // Check if name already exists
            const exists = this.contestants.some(c => c.name.toLowerCase() === name.toLowerCase());
            if (exists) {
                alert('Ya existe un concursante con ese nombre');
                return;
            }
            
            this.contestants.push({
                name: name,
                score: 0,
                wins: 0,
                games: 0,
                id: this.contestants.length
            });
            
            nameInput.value = '';
            this.updateContestantsList();
            this.updateRanking();
            this.saveContestants();
        }
    }
    
    updateContestantsList() {
        const list = document.getElementById('contestantsList');
        list.innerHTML = '';
        
        console.log('Actualizando lista, gamePhase:', this.gamePhase);
        
        this.contestants.forEach((contestant, index) => {
            const item = document.createElement('div');
            item.className = 'contestant-item-sidebar';
            
            // Add classes based on game state
            if (this.playerChoices.hasOwnProperty(index)) {
                item.classList.add('has-choice');
            }
            
            // Add selectable class if game is in selecting phase and player hasn't chosen
            if (this.gamePhase === 'selecting' && !this.playerChoices.hasOwnProperty(index)) {
                item.classList.add('selectable');
                item.addEventListener('click', () => {
                    console.log('Jugador clickeado:', index, contestant.name);
                    this.selectActivePlayer(index);
                });
            }
            
            // Highlight active player
            if (this.currentActivePlayer === index) {
                item.classList.add('active-player');
            }
            
            if (this.gamePhase === 'reveal') {
                if (this.playerChoices[index] === this.ballHolder) {
                    item.classList.add('correct');
                } else if (this.playerChoices.hasOwnProperty(index)) {
                    item.classList.add('incorrect');
                }
            }
            
            let choiceText = 'Sin elegir';
            if (this.playerChoices.hasOwnProperty(index)) {
                choiceText = `Kirby #${this.playerChoices[index] + 1}`;
            }
            
            item.innerHTML = `
                <span class="contestant-name">${contestant.name}</span>
                <span class="contestant-choice">${choiceText}</span>
            `;
            
            // Add buttons for contestants
            if (this.gamePhase === 'setup') {
                item.style.position = 'relative';
                
                // Edit button for first player, remove button for others
                if (index === 0) {
                    const editBtn = document.createElement('button');
                    editBtn.textContent = '✏️';
                    editBtn.className = 'edit-contestant-btn';
                    editBtn.style.cssText = 'background: rgba(255,255,255,0.3); border: none; border-radius: 50%; width: 16px; height: 16px; cursor: pointer; margin-top: 3px; font-size: 0.6rem; position: absolute; top: 2px; right: 2px;';
                    editBtn.addEventListener('click', (e) => {
                        e.stopPropagation();
                        this.editContestantName(index);
                    });
                    item.appendChild(editBtn);
                } else {
                    const removeBtn = document.createElement('button');
                    removeBtn.textContent = '✕';
                    removeBtn.className = 'remove-contestant-btn';
                    removeBtn.style.cssText = 'background: rgba(255,255,255,0.3); border: none; border-radius: 50%; width: 16px; height: 16px; cursor: pointer; margin-top: 3px; font-size: 0.7rem; position: absolute; top: 2px; right: 2px;';
                    removeBtn.addEventListener('click', (e) => {
                        e.stopPropagation();
                        this.removeContestant(index);
                    });
                    item.appendChild(removeBtn);
                }
            }
            
            list.appendChild(item);
        });
    }
    
    updateRanking() {
        const rankingList = document.getElementById('rankingList');
        rankingList.innerHTML = '';
        
        // Sort contestants by score (descending)
        const sortedContestants = [...this.contestants].sort((a, b) => b.score - a.score);
        
        sortedContestants.forEach((contestant, index) => {
            const item = document.createElement('div');
            item.className = 'ranking-item';
            
            // Add special class for negative scores
            if (contestant.score < 0) {
                item.classList.add('negative-score');
            }
            
            const scoreClass = contestant.score < 0 ? 'negative-points' : '';
            
            item.innerHTML = `
                <div>
                    <span class="ranking-position">${index + 1}</span>
                    <span>${contestant.name}</span>
                </div>
                <span class="${scoreClass}">${contestant.score}pts</span>
            `;
            
            rankingList.appendChild(item);
        });
    }
    
    enableKirbySelection() {
        this.kirbys.forEach((kirby, index) => {
            kirby.element.style.cursor = 'pointer';
            kirby.element.addEventListener('click', () => this.handleKirbyClick(index));
        });
    }
    
    editContestantName(index) {
        const currentName = this.contestants[index].name;
        const newName = prompt(`Editar nombre del jugador:`, currentName);
        
        if (newName !== null && newName.trim() !== '') {
            const trimmedName = newName.trim();
            
            // Check if name already exists (excluding current player)
            const exists = this.contestants.some((c, i) => i !== index && c.name.toLowerCase() === trimmedName.toLowerCase());
            if (exists) {
                alert('Ya existe un jugador con ese nombre');
                return;
            }
            
            this.contestants[index].name = trimmedName;
            this.updateContestantsList();
            this.updateRanking();
            this.saveContestants();
        }
    }
    
    removeContestant(index) {
        if (index === 0) return; // Can't remove first player
        
        this.contestants.splice(index, 1);
        
        this.updateContestantsList();
        this.updateRanking();
        this.saveContestants();
    }
    
    revealWinner() {
        if (Object.keys(this.playerChoices).length === 0) {
            alert('Ningún jugador ha elegido un Kirby aún');
            return;
        }
        
        this.gamePhase = 'reveal';
        
        // Hide numbers
        this.kirbys.forEach(kirby => {
            const numberElement = kirby.element.querySelector('.kirby-number');
            if (numberElement) {
                numberElement.remove();
            }
        });
        
        // Show ball in correct Kirby
        const correctKirby = this.kirbys[this.ballHolder];
        const ballClone = document.createElement('div');
        ballClone.className = 'ball';
        ballClone.style.position = 'absolute';
        ballClone.style.top = '20px';
        ballClone.style.left = '20px';
        ballClone.style.opacity = '1';
        ballClone.style.transform = 'scale(1)';
        ballClone.style.zIndex = '15';
        correctKirby.element.appendChild(ballClone);
        
        // Update scores and show results
        let winners = [];
        let losers = [];
        
        Object.keys(this.playerChoices).forEach(playerIndex => {
            const player = this.contestants[parseInt(playerIndex)];
            player.games++;
            
            if (this.playerChoices[playerIndex] === this.ballHolder) {
                player.wins++;
                player.score += 10;
                winners.push(player.name);
            } else {
                player.score -= 2;
                losers.push(player.name);
            }
        });
        
        this.saveContestants();
        this.updateContestantsList();
        this.updateRanking();
        
        // Show results message
        let message = `🎉 ¡Resultados! 🎉<br><br>`;
        message += `El Kirby #${this.ballHolder + 1} tenía la bolita!<br><br>`;
        
        if (winners.length > 0) {
            message += `🏆 Ganadores: ${winners.join(', ')}<br>`;
        }
        if (losers.length > 0) {
            message += `😅 Perdieron: ${losers.join(', ')}<br>`;
        }
        
        this.resultMessage.innerHTML = message;
        this.resultMessage.className = 'result-message success';
        this.resultPanel.style.display = 'block';
        this.message.style.display = 'none';
        
        document.getElementById('revealWinner').style.display = 'none';
        document.getElementById('newRound').style.display = 'block';
    }
    
    startNewRound() {
        this.gamePhase = 'setup';
        this.playerChoices = {};
        this.currentActivePlayer = null;
        
        document.getElementById('revealWinner').style.display = 'none';
        document.getElementById('newRound').style.display = 'none';
        this.updateActivePlayerDisplay();
        
        this.resetGame();
    }
    
}

// Initialize game when page loads
document.addEventListener('DOMContentLoaded', () => {
    new KirbyBallGame();
});
