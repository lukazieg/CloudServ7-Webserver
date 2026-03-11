// Funktion zum Kopieren des Befehls in die Zwischenablage
// Wird genutzt in /vscode, /docker und /eclipse
// Funktioniert nur auf localhost oder mit https, da ich sonst nich bereichtigt bin
// auf die Zwischenablage zuzugreifen
function copyCommand(element) {
  const command = element.innerText.trim();
  const sliced = command.slice(2);
  navigator.clipboard.writeText(sliced)
    .then(() => {
      console.log('Text kopiert: ', sliced);
    })
    .catch(err => {
      console.error('Fehler beim Kopieren: ', err);
    });
}