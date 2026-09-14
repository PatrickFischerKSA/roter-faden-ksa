# Der rote Faden

Eine bildstarke, interaktive Reise durch alle 15 Stationen der Maturaarbeit und der Selbständigen Arbeit an der FMS. Die Anwendung benötigt weder Login noch Backend. Eingaben bleiben im Browser und lassen sich als JSON-Datei exportieren.

## Film

Der knapp dreiminütige Rohschnitt verbindet die Stimmen aus den drei Ausgangsvideos mit kurzen, pointierten Texteinwürfen:

[Film ansehen oder herunterladen](materialien/Roter_Faden_Film_Rohschnitt.mp4)

## Lokal starten

Voraussetzung: Node.js 22 oder neuer.

```bash
npm install
npm run dev
```

Die angezeigte lokale Adresse im Browser öffnen. Der Produktions-Build für Sites entsteht mit `npm run build`. Der statische GitHub-Pages-Build entsteht mit `npm run build:pages` im Ordner `out`.

## Inhalte ändern

- `src/data/stations.ts`: Reihenfolge, Titel, Lernziele, Hilfsfragen und Knotenmomente aller Stationen
- `src/data/media.ts`: Video-, Bild-, Audio- und Textbeiträge
- `src/data/checklists.ts`: Gesprächs- und Schlusschecklisten
- `src/data/glossary.ts`: Begriffe und kurze Erklärungen
- `src/data/resources.ts`: Vorlagen und schulinterne Dokumente
- `app/page.tsx`: Interaktionen und Szenen
- `app/globals.css`: Bildsprache, Layout und Animationen

## Station ergänzen

In `src/data/stations.ts` einen neuen Eintrag nach dem vorhandenen Schema ergänzen. Die `id` muss eindeutig sein. Für eine eigene Bildszene einen neuen `scene`-Wert setzen und in `app/globals.css` mit `.scene-DEINWERT` gestalten. Die Navigation und Fortschrittsanzeige werden aus den Daten erzeugt.

## Medien ergänzen

Datei in `public/media` ablegen und in `src/data/media.ts` einen Eintrag ergänzen. Für das Video von Mathias Schärer ist bereits `public/media/mathias-schaerer.mp4` eingetragen. YouTube und Vimeo sollten aus Datenschutzgründen erst nach einer bewussten Nutzeraktion geladen werden; lokale MP4-Dateien werden direkt unterstützt.

## Datenschutz und Barrierefreiheit

Alle Werkstattdaten werden ausschliesslich in `localStorage` gespeichert. Der Export wird lokal erzeugt. Fokuszustände, semantische Bedienelemente, Tastaturbedienung und `prefers-reduced-motion` sind berücksichtigt. Videos starten nie automatisch.

## GitHub Pages

Repository auf GitHub anlegen, Dateien auf den Branch `main` übertragen und unter **Settings → Pages → Source** den Eintrag **GitHub Actions** wählen. Der Workflow `.github/workflows/pages.yml` berücksichtigt den Repository-Unterpfad automatisch.

## Lizenz

Quellcode: MIT. Für ergänzte Medien und schulinterne Materialien müssen die jeweiligen Nutzungsrechte separat geprüft und dokumentiert werden.
