document.addEventListener('DOMContentLoaded', () => {
    
    // Konstante für LocalStorage-Schlüssel für den offenen Zustand
    const STATE_KEY = 'adventCalendarState';

    // Wähle alle Türchen-Elemente aus
    // Wichtig: Die Reihenfolge wird jetzt durch das HTML-Grid bestimmt!
    const doors = Array.from(document.querySelectorAll('.advent-door'));

    // Die Türchen werden nicht gemischt. Die Variable "doors" enthält sie in der HTML-Reihenfolge.

    // --- LOGIK FÜR DAS ÖFFNEN DER TÜREN ---
    
    const doorsState = JSON.parse(localStorage.getItem(STATE_KEY)) || {};


    // Event-Listener für Klicks hinzufügen
    doors.forEach(door => {
        door.addEventListener('click', (event) => {
            const doorElement = event.currentTarget;

            // Nur klicken, wenn das Türchen noch nicht offen ist
            if (doorElement.classList.contains('open')) {
                // Türchen ist bereits offen, mache nichts, um den Link-Klick zu ermöglichen.
                return; 
            }
            
            // Türchen öffnen
            doorElement.classList.add('open');

            // Zustand speichern
            doorsState[doorElement.id] = true;
            localStorage.setItem(STATE_KEY, JSON.stringify(doorsState));
        });
    });

    // OPTIONAL: Den alten Order-Key entfernen, falls er gespeichert wurde
    // localStorage.removeItem('adventCalendarOrder');
});