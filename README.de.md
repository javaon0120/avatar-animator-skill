<p align="center"><img src="skills/avatar-animator/persona-mcp/assets/drop.svg" width="64" height="64" alt=""></p>

<h1 align="center">Avatar Animator</h1>

<p align="center">
  <strong>Erwecke deine SVG-Figuren mit KI zum Leben.</strong>
</p>

<p align="center"><sub><a href="README.md">English</a> · <a href="README.zh-CN.md">简体中文</a> · <a href="README.zh-TW.md">繁體中文</a> · <a href="README.ja.md">日本語</a> · <a href="README.ko.md">한국어</a> · <a href="README.es.md">Español</a> · <a href="README.fr.md">Français</a> · <strong>Deutsch</strong> · <a href="README.pt-BR.md">Português</a> · <a href="README.ru.md">Русский</a></sub></p>

<p align="center">
  <a href="#erste-schritte">Erste Schritte</a> ·
  <a href="#funktionen">Funktionen</a> ·
  <a href="#einsatzbeispiele">Einsatzbeispiele</a> ·
  <a href="#dokumentation">Dokumentation</a>
</p>

![Ein lila Quadrat zwinkert, ein grüner Sprössling hüpft und ein orangefarbener Tropfen neigt den Kopf.](docs/assets/guide/hello.webp)

## Über das Projekt

Avatar Animator ist ein Skill für KI-Agenten, mit dem Design- und Entwicklungsteams SVG-Figuren animieren können. Importiere ein SVG oder wähle eine Grundform. Beschreibe die Blickrichtung, den Zeitpunkt eines Nickens und die Länge der Pausen und prüfe das Ergebnis im Browser.

Exportiere ein Bild oder Video oder integriere die Figur mit React oder dem Web SDK in deine App. Ein Sprachassistent kann so beim Zuhören, Nachdenken und Antworten unterschiedliche Gesichtsausdrücke zeigen.

https://github.com/user-attachments/assets/efe16f76-83d3-45d9-9676-c7d6b15fa777

## Funktionen

### Gestalte deine Figur

Wähle eine der fünf Formen in der Werkzeugleiste oder importiere ein eigenes SVG. Lege die Farbe fest und ziehe die Figur mit der Maus, um sie aus verschiedenen Winkeln zu betrachten.

![Oranger Tropfen, lila Quadrat, gelbes Dreieck, blauer Kreis und rosa Achteck.](docs/assets/guide/shapes.png)

Speichere [sprout.svg](docs/assets/guide/sprout.svg) und öffne die Datei über **+**. Stelle `#25BD88` als Farbe ein und starte **Happy**.

![Der Umriss des Sprösslings bekommt Augen und lächelt.](docs/assets/guide/import.png)

### 17 Vorlagen für Bewegung und Mimik

Aufmerksam den Kopf neigen, verschmitzt zwinkern oder vor Freude hüpfen. Jede Vorlage stimmt Blick, Mimik und Körperbewegung aufeinander ab. Ein Klick genügt, und deine SVG-Figur reagiert.

![Listening, Thinking, Speaking](docs/assets/guide/presets-listen-think-talk.webp)

![Idle, Working, Look Around](docs/assets/guide/presets-idle-work-look.webp)

![Blink, Wink, Nod](docs/assets/guide/presets-blink-wink-nod.webp)

![Curious, Skeptical, Confused](docs/assets/guide/presets-curious-doubt-puzzle.webp)

![Bounce, Spin, Happy](docs/assets/guide/presets-jump-spin-happy.webp)

![Shake Head, Surprised](docs/assets/guide/presets-shake-surprise.webp)

### Die passende Bewegung fehlt? Erstelle sie mit KI.

Beschreibe die Geste links im Chat und sieh dir das Ergebnis rechts auf der Zeichenfläche an. Lass die Figur eine halbe Sekunde länger nach links schauen. Wie wirkt die Geste jetzt?

![Beispiel für Chat und Zeichenfläche in OpenCode — Schau zuerst mit den Augen nach links. Dreh dich zurück und nicke. Schau 0,5 s länger nach links.](docs/assets/guide/agent-de.webp)

<p align="center"><sub>Beispiel für Chat und Zeichenfläche in OpenCode</sub></p>

<details>
<summary>Beide Prompts zum Ausprobieren</summary>

**01 · Quick glance**

> Erstelle eine zwei Sekunden lange Schleife namens Quick glance. Schau zuerst mit den Augen nach links und drehe dann den Kopf. Schau wieder nach vorn und nicke einmal. Spiele die Bewegung mit der aktuellen Figur ab.

**02 · Long glance**

> Speichere eine zweite Version als Long glance. Lass den Kopf eine halbe Sekunde länger nach links gedreht. Behalte das Tempo beim Nicken bei und kürze die Pause am Ende.

Für genau diese Bewegungen gib dem Agenten die Keyframes von [Quick glance](docs/assets/guide/quick-glance.json) und [Long glance](docs/assets/guide/long-glance.json) und lass ihn beide mit `save_motion` speichern.

</details>

#### Kompatible KI-Agenten

- **[OpenCode](https://opencode.ai/docs/skills/)** — Auf dem Desktop getestet. Mit dem Plugin öffnet `/avatar` die Zeichenfläche.
- **[Codex](https://developers.openai.com/codex/skills/) · [Claude Code](https://code.claude.com/docs/en/skills) · [Cursor](https://cursor.com/docs/context/skills) · [Gemini CLI](https://geminicli.com/docs/cli/skills/)** — Installiere den Skill und erlaube lokale Node.js-Befehle.

### Exportiere deine Animation

Exportiere eine Schleife für einen Prototyp oder nutze **React** oder das **Web SDK** für deine App. Beide Pakete enthalten eine Offline-Vorschau und einen eigenständigen Player.

<p align="center"><img src="docs/assets/guide/export.png" width="740" alt="Im Exportmenü ist ein transparentes PNG mit 1024 × 1024 Pixeln ausgewählt."></p>

## Einsatzbeispiele

**Zeige, wann der Sprachassistent zuhört.** Verbinde den Player mit dem Gesprächsverlauf. Verwende `listen` bei offenem Mikrofon, `think` nach der Frage, `talk` während der gesprochenen Antwort und danach wieder `idle`.

| Einsatz | Beispiel |
| --- | --- |
| Interaktive Website | Die Figur schaut beim Öffnen der Hilfe hervor und nickt, sobald eine Frage eingeht. |
| Statusanzeige | Nutze **Working** beim Hochladen, **Happy** bei Erfolg und **Confused** beim Hinweis auf einen erneuten Versuch. |
| Soziale Medien | Exportiere ein Zwinkern als GIF oder füge einer Produktankündigung ein kurzes MP4 hinzu. |

## Erste Schritte

Du brauchst [Node.js 22+](https://nodejs.org/), einen aktuellen Browser und einen KI-Agenten, der lokale Befehle ausführen kann.

**1. Installiere den Skill im Projektverzeichnis**

```bash
npx skills add javaon0120/avatar-animator-skill --skill avatar-animator
```

**2. Öffne die Zeichenfläche in einer neuen Sitzung im selben Projekt**

> Öffne Avatar Animator und zeige mir die Zeichenfläche.

Falls sich der Browser nicht öffnet, rufe die lokale URL auf, die der Agent zurückgibt.

**3. Erstelle in derselben Sitzung deine erste Geste**

> Lass den orangefarbenen Tropfen nach oben schauen, zweimal blinzeln und dann vor Freude ein wenig hüpfen. Speichere die Bewegung als Hello und spiele sie in einer Schleife ab.

## Dokumentation

[Skill-Referenz auf Englisch](skills/avatar-animator/SKILL.md) · [Anleitung auf Chinesisch](skills/avatar-animator/README.md) · [skills.sh](https://skills.sh/javaon0120/avatar-animator-skill/avatar-animator) · [Problem melden](https://github.com/javaon0120/avatar-animator-skill/issues)

<details>
<summary>Kompatible Clients und lokale Einrichtung</summary>

Der Agent muss den Skill laden und Node.js auf dem Rechner ausführen können, auf dem der Browser läuft. Über den MCP-Server `persona` kann er die Werkzeuge direkt aufrufen. Das separate OpenCode-Plugin bietet auch `/avatar`. Entwürfe bleiben im Browser. Angeforderte Einstellungen und Vorschaubilder können Teil der Sitzung werden.

</details>

<details>
<summary>Exportformate und Browserunterstützung</summary>

| Ziel | Auswahl unter Export |
| --- | --- |
| Standbild | **PNG** für das aktuelle Bild mit Transparenz oder **SVG** für den ursprünglichen Umriss. |
| Animation | **GIF** als Schleife und **MP4** mit weißem Hintergrund. **WebM** erhält die Transparenz. |
| App | Öffne bei **Web SDK** oder **React** die Datei `index.html` offline und ordne Zuständen Bewegungen wie `idle`, `think` und `nod` zu. |
| Sicherung | **JSON** speichert Einstellungen und eigene Bewegungen. |

Der Videoexport hängt von den verfügbaren Encodern im Browser ab.

</details>

<details>
<summary>Kann ich das Studio ohne KI ausprobieren?</summary>

```bash
git clone https://github.com/javaon0120/avatar-animator-skill.git
cd avatar-animator-skill
node skills/avatar-animator/persona-mcp/server.mjs --ensure
```

Öffne die angezeigte URL und wähle **Thinking** unter der Zeichenfläche.

</details>

<details>
<summary>Welche SVGs eignen sich am besten?</summary>

Verwende eine einzelne Silhouette auf transparentem Hintergrund. Lass wie bei [sprout.svg](docs/assets/guide/sprout.svg) in der Mitte Platz für die Augen.

</details>

**Lizenz** — Für das Gesamtprojekt ist derzeit keine Lizenz angegeben. Für Abhängigkeiten gelten die [Hinweise zu Drittanbietern](skills/avatar-animator/persona-mcp/THIRD-PARTY.txt).
