// Modules de L2 ISIL USTHB Semestre 3 avec leurs coefficients et composantes
const modules = [
    {
        id: 'algo',
        name: 'Algorithmique et Structures de Données',
        coefficient: 3,
        hasTD: true,
        hasTP: true,
        examWeight: 0.6,
        tdWeight: 0.2,
        tpWeight: 0.2
    },
    {
        id: 'archi',
        name: 'Architecture des Ordinateurs',
        coefficient: 3,
        hasTD: true,
        hasTP: false,
        examWeight: 0.6,
        tdWeight: 0.4,
        tpWeight: 0
    },
    {
        id: 'si',
        name: 'Systèmes d\'Information',
        coefficient: 3,
        hasTD: true,
        hasTP: false,
        examWeight: 0.6,
        tdWeight: 0.4,
        tpWeight: 0
    },
    {
        id: 'calcul',
        name: 'Calcul Numérique',
        coefficient: 2,
        hasTD: true,
        hasTP: false,
        examWeight: 0.6,
        tdWeight: 0.4,
        tpWeight: 0
    },
    {
        id: 'proba',
        name: 'Probabilités et Statistiques',
        coefficient: 2,
        hasTD: true,
        hasTP: false,
        examWeight: 0.6,
        tdWeight: 0.4,
        tpWeight: 0
    },
    {
        id: 'logique',
        name: 'Logique Mathématique',
        coefficient: 2,
        hasTD: true,
        hasTP: false,
        examWeight: 0.6,
        tdWeight: 0.4,
        tpWeight: 0
    },
    {
        id: 'poo',
        name: 'Programmation Orientée Objet',
        coefficient: 2,
        hasTD: false,
        hasTP: true,
        examWeight: 0.6,
        tdWeight: 0,
        tpWeight: 0.4
    },
    {
        id: 'anglais',
        name: 'Anglais Technique',
        coefficient: 1,
        hasTD: false,
        hasTP: false,
        examWeight: 1.0,
        tdWeight: 0,
        tpWeight: 0
    }
];

// État de l'application
let notes = {};

// Initialisation de l'application
document.addEventListener('DOMContentLoaded', () => {
    initializeModules();
    setupEventListeners();
    loadSavedNotes();
});

// Créer les champs de saisie pour chaque module
function initializeModules() {
    const modulesGrid = document.getElementById('modulesGrid');

    modules.forEach((module, index) => {
        const moduleItem = document.createElement('div');
        moduleItem.className = 'module-item';
        moduleItem.style.animationDelay = `${index * 0.1}s`;

        // Construire les champs d'input selon les composantes du module
        let inputsHTML = '';

        if (module.hasTD) {
            inputsHTML += `
                <div class="input-group">
                    <label class="input-label">TD (${Math.round(module.tdWeight * 100)}%)</label>
                    <input 
                        type="number" 
                        id="td-${module.id}" 
                        min="0" 
                        max="20" 
                        step="0.01" 
                        placeholder="Note TD"
                        data-module-id="${module.id}"
                        data-type="td"
                    >
                </div>
            `;
        }

        if (module.hasTP) {
            inputsHTML += `
                <div class="input-group">
                    <label class="input-label">TP (${Math.round(module.tpWeight * 100)}%)</label>
                    <input 
                        type="number" 
                        id="tp-${module.id}" 
                        min="0" 
                        max="20" 
                        step="0.01" 
                        placeholder="Note TP"
                        data-module-id="${module.id}"
                        data-type="tp"
                    >
                </div>
            `;
        }

        inputsHTML += `
            <div class="input-group">
                <label class="input-label">Examen (${Math.round(module.examWeight * 100)}%)</label>
                <input 
                    type="number" 
                    id="exam-${module.id}" 
                    min="0" 
                    max="20" 
                    step="0.01" 
                    placeholder="Note Examen"
                    data-module-id="${module.id}"
                    data-type="exam"
                >
            </div>
        `;

        moduleItem.innerHTML = `
            <div class="module-header">
                <div class="module-name">${module.name}</div>
                <div class="module-coefficient">Coef. ${module.coefficient}</div>
            </div>
            <div class="module-inputs">
                ${inputsHTML}
            </div>
            <div class="module-moyenne" id="moyenne-${module.id}"></div>
        `;

        modulesGrid.appendChild(moduleItem);

        // Ajouter des écouteurs d'événement pour chaque input
        const inputs = moduleItem.querySelectorAll('input');
        inputs.forEach(input => {
            input.addEventListener('input', (e) => handleNoteInput(e, moduleItem, module));
            input.addEventListener('blur', saveNotes);
        });
    });
}

// Gérer la saisie des notes
function handleNoteInput(event, moduleItem, module) {
    const input = event.target;
    const value = parseFloat(input.value);

    // Validation
    if (value < 0) {
        input.value = 0;
    } else if (value > 20) {
        input.value = 20;
    }

    // Calculer la moyenne du module
    calculateModuleMoyenne(module, moduleItem);

    // Mettre à jour l'état
    saveModuleNotes(module);
}

// Calculer la moyenne d'un module
function calculateModuleMoyenne(module, moduleItem) {
    let tdNote = null;
    let tpNote = null;
    let examNote = null;

    if (module.hasTD) {
        const tdInput = document.getElementById(`td-${module.id}`);
        tdNote = tdInput && tdInput.value !== '' ? parseFloat(tdInput.value) : null;
    }

    if (module.hasTP) {
        const tpInput = document.getElementById(`tp-${module.id}`);
        tpNote = tpInput && tpInput.value !== '' ? parseFloat(tpInput.value) : null;
    }

    const examInput = document.getElementById(`exam-${module.id}`);
    examNote = examInput && examInput.value !== '' ? parseFloat(examInput.value) : null;

    // Calculer la moyenne du module si au moins l'examen est renseigné
    const moyenneDiv = document.getElementById(`moyenne-${module.id}`);

    if (examNote !== null) {
        let moyenne = examNote * module.examWeight;

        if (tdNote !== null) {
            moyenne += tdNote * module.tdWeight;
        }

        if (tpNote !== null) {
            moyenne += tpNote * module.tpWeight;
        }

        // Stocker la moyenne du module
        if (!notes[module.id]) {
            notes[module.id] = {};
        }
        notes[module.id].moyenne = moyenne;
        notes[module.id].td = tdNote;
        notes[module.id].tp = tpNote;
        notes[module.id].exam = examNote;

        // Afficher la moyenne du module
        moyenneDiv.innerHTML = `<span class="module-avg">Moyenne: <strong>${moyenne.toFixed(2)}/20</strong></span>`;
        moduleItem.classList.add('has-value');
    } else {
        moyenneDiv.innerHTML = '';
        if (notes[module.id]) {
            delete notes[module.id];
        }
        moduleItem.classList.remove('has-value');
    }
}

// Sauvegarder les notes d'un module
function saveModuleNotes(module) {
    const moduleNotes = {};

    if (module.hasTD) {
        const tdInput = document.getElementById(`td-${module.id}`);
        if (tdInput && tdInput.value !== '') {
            moduleNotes.td = parseFloat(tdInput.value);
        }
    }

    if (module.hasTP) {
        const tpInput = document.getElementById(`tp-${module.id}`);
        if (tpInput && tpInput.value !== '') {
            moduleNotes.tp = parseFloat(tpInput.value);
        }
    }

    const examInput = document.getElementById(`exam-${module.id}`);
    if (examInput && examInput.value !== '') {
        moduleNotes.exam = parseFloat(examInput.value);
    }

    if (Object.keys(moduleNotes).length > 0) {
        if (!notes[module.id]) {
            notes[module.id] = {};
        }
        Object.assign(notes[module.id], moduleNotes);
    }
}

// Configuration des écouteurs d'événements
function setupEventListeners() {
    const calculateBtn = document.getElementById('calculateBtn');
    const resetBtn = document.getElementById('resetBtn');

    calculateBtn.addEventListener('click', calculateMoyenne);
    resetBtn.addEventListener('click', resetForm);

    // Calculer automatiquement quand toutes les notes sont remplies
    document.getElementById('modulesGrid').addEventListener('input', () => {
        if (Object.keys(notes).length === modules.length) {
            setTimeout(calculateMoyenne, 500);
        }
    });
}

// Calculer la moyenne générale
function calculateMoyenne() {
    const resultContent = document.getElementById('resultContent');

    // Vérifier qu'au moins une note est entrée
    if (Object.keys(notes).length === 0) {
        showNotification('Veuillez entrer au moins une note d\'examen', 'warning');
        return;
    }

    let totalPoints = 0;
    let totalCoefficients = 0;
    let notesCount = 0;
    let minNote = 20;
    let maxNote = 0;

    modules.forEach(module => {
        if (notes[module.id] && notes[module.id].moyenne !== undefined) {
            const noteMoyenne = notes[module.id].moyenne;
            totalPoints += noteMoyenne * module.coefficient;
            totalCoefficients += module.coefficient;
            notesCount++;

            if (noteMoyenne < minNote) minNote = noteMoyenne;
            if (noteMoyenne > maxNote) maxNote = noteMoyenne;
        }
    });

    const moyenne = totalPoints / totalCoefficients;
    const modulesRemplis = notesCount;
    const modulesTotal = modules.length;

    // Déterminer le statut
    let status = '';
    let statusClass = '';
    if (moyenne >= 10) {
        status = '✓ Admis(e)';
        statusClass = 'success';
    } else if (moyenne >= 8) {
        status = '⚠ Rattrapage';
        statusClass = 'warning';
    } else {
        status = '✗ Non admis(e)';
        statusClass = 'danger';
    }

    // Afficher les résultats
    resultContent.innerHTML = `
        <div class="result-display">
            <div class="moyenne-principale">
                <div class="moyenne-label">Moyenne Générale</div>
                <div class="moyenne-value">${moyenne.toFixed(2)}</div>
                <div class="moyenne-status ${statusClass}">${status}</div>
            </div>
            
            <div class="stats-grid">
                <div class="stat-item">
                    <div class="stat-label">Modules remplis</div>
                    <div class="stat-value">${modulesRemplis}/${modulesTotal}</div>
                </div>
                <div class="stat-item">
                    <div class="stat-label">Note minimale</div>
                    <div class="stat-value">${minNote.toFixed(2)}</div>
                </div>
                <div class="stat-item">
                    <div class="stat-label">Note maximale</div>
                    <div class="stat-value">${maxNote.toFixed(2)}</div>
                </div>
                <div class="stat-item">
                    <div class="stat-label">Total coefficients</div>
                    <div class="stat-value">${totalCoefficients}</div>
                </div>
            </div>
        </div>
    `;

    // Scroll vers les résultats
    document.getElementById('resultCard').scrollIntoView({
        behavior: 'smooth',
        block: 'nearest'
    });

    // Sauvegarder les notes
    saveNotes();
}

// Réinitialiser le formulaire
function resetForm() {
    // Confirmer la réinitialisation
    if (Object.keys(notes).length > 0) {
        if (!confirm('Êtes-vous sûr de vouloir réinitialiser toutes les notes ?')) {
            return;
        }
    }

    // Réinitialiser les inputs
    modules.forEach(module => {
        if (module.hasTD) {
            const tdInput = document.getElementById(`td-${module.id}`);
            if (tdInput) tdInput.value = '';
        }
        if (module.hasTP) {
            const tpInput = document.getElementById(`tp-${module.id}`);
            if (tpInput) tpInput.value = '';
        }
        const examInput = document.getElementById(`exam-${module.id}`);
        if (examInput) examInput.value = '';

        const moyenneDiv = document.getElementById(`moyenne-${module.id}`);
        if (moyenneDiv) moyenneDiv.innerHTML = '';

        // Retirer la classe has-value
        const moduleItems = document.querySelectorAll('.module-item');
        moduleItems.forEach(item => item.classList.remove('has-value'));
    });

    // Réinitialiser l'état
    notes = {};

    // Réinitialiser l'affichage des résultats
    const resultContent = document.getElementById('resultContent');
    resultContent.innerHTML = `
        <div class="empty-state">
            <svg viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                <circle cx="12" cy="12" r="10" stroke="currentColor" stroke-width="2"/>
                <path d="M12 6V12L16 14" stroke="currentColor" stroke-width="2" stroke-linecap="round"/>
            </svg>
            <p>Entrez vos notes et cliquez sur "Calculer la Moyenne"</p>
        </div>
    `;

    // Supprimer les notes sauvegardées
    localStorage.removeItem('usthb_notes');

    showNotification('Formulaire réinitialisé', 'success');
}

// Sauvegarder les notes dans le localStorage
function saveNotes() {
    try {
        localStorage.setItem('usthb_notes', JSON.stringify(notes));
    } catch (e) {
        console.error('Erreur lors de la sauvegarde des notes:', e);
    }
}

// Charger les notes sauvegardées
function loadSavedNotes() {
    try {
        const savedNotes = localStorage.getItem('usthb_notes');
        if (savedNotes) {
            notes = JSON.parse(savedNotes);

            // Remplir les inputs avec les notes sauvegardées
            modules.forEach(module => {
                if (notes[module.id]) {
                    const moduleNotes = notes[module.id];

                    if (module.hasTD && moduleNotes.td !== undefined) {
                        const tdInput = document.getElementById(`td-${module.id}`);
                        if (tdInput) tdInput.value = moduleNotes.td;
                    }

                    if (module.hasTP && moduleNotes.tp !== undefined) {
                        const tpInput = document.getElementById(`tp-${module.id}`);
                        if (tpInput) tpInput.value = moduleNotes.tp;
                    }

                    if (moduleNotes.exam !== undefined) {
                        const examInput = document.getElementById(`exam-${module.id}`);
                        if (examInput) examInput.value = moduleNotes.exam;
                    }

                    // Recalculer la moyenne du module
                    if (moduleNotes.moyenne !== undefined) {
                        const moyenneDiv = document.getElementById(`moyenne-${module.id}`);
                        if (moyenneDiv) {
                            moyenneDiv.innerHTML = `<span class="module-avg">Moyenne: <strong>${moduleNotes.moyenne.toFixed(2)}/20</strong></span>`;
                        }

                        // Trouver le module-item parent et ajouter la classe
                        const moduleItem = document.getElementById(`exam-${module.id}`)?.closest('.module-item');
                        if (moduleItem) moduleItem.classList.add('has-value');
                    }
                }
            });

            // Calculer automatiquement si toutes les notes sont présentes
            if (Object.keys(notes).length === modules.length) {
                setTimeout(calculateMoyenne, 500);
            }
        }
    } catch (e) {
        console.error('Erreur lors du chargement des notes:', e);
    }
}

// Afficher une notification
function showNotification(message, type = 'info') {
    // Créer l'élément de notification
    const notification = document.createElement('div');
    notification.className = `notification notification-${type}`;
    notification.textContent = message;

    // Styles pour la notification
    Object.assign(notification.style, {
        position: 'fixed',
        top: '20px',
        right: '20px',
        padding: '1rem 1.5rem',
        borderRadius: '12px',
        color: 'white',
        fontWeight: '600',
        fontSize: '0.875rem',
        zIndex: '9999',
        animation: 'slideInRight 0.3s ease-out',
        boxShadow: '0 8px 32px rgba(0, 0, 0, 0.3)',
        maxWidth: '300px'
    });

    // Couleur selon le type
    if (type === 'success') {
        notification.style.background = 'linear-gradient(135deg, hsl(142, 71%, 45%) 0%, hsl(158, 64%, 52%) 100%)';
    } else if (type === 'warning') {
        notification.style.background = 'linear-gradient(135deg, hsl(38, 92%, 50%) 0%, hsl(25, 95%, 53%) 100%)';
    } else if (type === 'danger') {
        notification.style.background = 'linear-gradient(135deg, hsl(0, 84%, 60%) 0%, hsl(0, 84%, 50%) 100%)';
    } else {
        notification.style.background = 'linear-gradient(135deg, hsl(220, 90%, 56%) 0%, hsl(280, 70%, 60%) 100%)';
    }

    // Ajouter au DOM
    document.body.appendChild(notification);

    // Supprimer après 3 secondes
    setTimeout(() => {
        notification.style.animation = 'slideOutRight 0.3s ease-out';
        setTimeout(() => {
            document.body.removeChild(notification);
        }, 300);
    }, 3000);
}

// Ajouter les animations CSS pour les notifications
const style = document.createElement('style');
style.textContent = `
    @keyframes slideInRight {
        from {
            transform: translateX(400px);
            opacity: 0;
        }
        to {
            transform: translateX(0);
            opacity: 1;
        }
    }
    
    @keyframes slideOutRight {
        from {
            transform: translateX(0);
            opacity: 1;
        }
        to {
            transform: translateX(400px);
            opacity: 0;
        }
    }
`;
document.head.appendChild(style);

// Raccourcis clavier
document.addEventListener('keydown', (e) => {
    // Ctrl/Cmd + Enter pour calculer
    if ((e.ctrlKey || e.metaKey) && e.key === 'Enter') {
        e.preventDefault();
        calculateMoyenne();
    }

    // Ctrl/Cmd + R pour réinitialiser (empêcher le rechargement de la page)
    if ((e.ctrlKey || e.metaKey) && e.key === 'r') {
        e.preventDefault();
        resetForm();
    }
});

console.log('%c🎓 Calculateur de Moyenne L2 ISIL USTHB S3', 'font-size: 20px; font-weight: bold; color: #3b82f6;');
console.log('%cRaccourcis clavier:', 'font-size: 14px; font-weight: bold; margin-top: 10px;');
console.log('  • Ctrl/Cmd + Enter : Calculer la moyenne');
console.log('  • Ctrl/Cmd + R : Réinitialiser le formulaire');
