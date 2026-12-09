# Wer bin ich eigentlich? · Real Americans

Nichtkommerzielles Schulprojekt, inspiriert von Rachel Khongs Roman *Real Americans*. Statischer Fragebogen mit zehn Fragen, fünf Soundtracks und einer abschließenden Reflexion.

## Starten

- GitHub Pages: aus dem Stammverzeichnis des Repositorys veröffentlichen (`Settings → Pages`). Alle Pfade sind relativ zum Projektverzeichnis.
- Lokal: `docker compose up --build -d`, anschließend `http://localhost:8080` öffnen.
- Beim Aktualisieren eines bestehenden Projekts das ursprüngliche `assets/cover.png` beibehalten; es ist nicht im Update-Archiv enthalten.

## Funktion

- Über die ständig verfügbare Auswahlliste einen der fünf Soundtracks oder „Ohne Musik“ auswählen. Die Hintergrundbilder und die Farbpalette sind direkt im Projekt enthalten und wechseln automatisch.
- YouTube wird erst nach Klick auf „YouTube laden & abspielen“ aktiviert. Das sichtbare Video nutzt die YouTube-Bedienelemente und Wiederholungsparameter. Internetverbindung erforderlich; Werbung, regionale Einschränkungen oder Einbettungssperren sind möglich.
- Bei bereits gewähltem Track startet der Fragebogen direkt, ohne den Player neu zu laden. Andernfalls erscheint zunächst die Vorstellung der Musikstücke.
- `cover.png` bleibt bis zur ersten Antwort. Danach erscheint pro Antwortauswahl eines der 14 Motive, unabhängig vom Soundtrack. Beim Klick auf „Weiter“ bleibt das Motiv erhalten.
- „Ohne Musik“ stoppt den Player und stellt das ursprüngliche Farbschema und den ursprünglichen Hintergrund wieder her. Antworten und aktuelles Motiv bleiben erhalten.
- Die Quizantworten werden nur im Arbeitsspeicher gehalten. Es gibt keinen Dateiimport, keine lokale Mediendatenbank und keine eigenen Audiodateien. Beim Laden von YouTube werden Verbindungen zu Google hergestellt.

## Bild- und Musikhinweise

Die fünf Hintergrundbilder wurden vom Projektverantwortlichen bereitgestellt und zeigen Motive zu Slaughter to Prevail, BABYMETAL × Slaughter to Prevail, Linkin Park (*Meteora*), LeanJe und *Attack on Titan*. Die genauen ursprünglichen Bildquellen und Nutzungsrechte sind nicht verifiziert. Die Rechte verbleiben bei den jeweiligen Rechteinhabern. Vor öffentlicher Veröffentlichung sind Nutzungsrechte bzw. gesetzliche Ausnahmen zu prüfen; der schulische Zweck allein begründet keine pauschale Freigabe. Die Musik wird ausschließlich über YouTube eingebettet. Keine MP3-Dateien in das Repository aufnehmen.

Hinweise zu den Illustrationen: `assets/illustrations/SOURCES.txt`.
