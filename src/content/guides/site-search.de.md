Um auf GitHub zu suchen, musstest du bisher zuerst GitHub öffnen und dann das dortige Suchfeld verwenden. Mit Lumno überspringst du die Startseite: Gib das Kürzel der Website ein, drücke `Tab`, gib deinen Suchbegriff ein und drücke die Eingabetaste, um direkt zu den Ergebnissen zu gelangen. Fragen an eine KI funktionieren genauso.

## Seitensuche verwenden {#how}

1. Drücke auf einer beliebigen Seite `⌘ ⇧ K`.
2. Gib ein Seitenkürzel ein, zum Beispiel `gh`.
3. Drücke `Tab`. Links im Suchfeld wird GitHub angezeigt.
4. Gib deinen Suchbegriff ein und drücke die Eingabetaste.

![Das Suchfeld zeigt links GitHub; nach der Eingabe command palette wird angeboten, GitHub nach command palette zu durchsuchen](sitesearch "gh eingeben und Tab drücken, um direkt auf GitHub zu suchen")

Um zur normalen Suche zurückzukehren, drücke `Esc`.

## Seitensuche mit der Leertaste {#space-key}

Wenn dir `Tab` nicht liegt, stelle in den Einstellungen von Lumno unter General → Shortcut Settings „Site search key“ auf „Space“. Dann gilt:

- Gib ein Seitenkürzel ein und drücke die Leertaste, um die Seitensuche zu starten; `Tab` vervollständigt dann nur noch Vorschläge.
- Drückst du direkt danach `⌫`, bekommst du deinen eingegebenen Text zurück und kannst einen normalen Satz weiterschreiben, der mit einem Kürzel beginnt.
- Ist ein Suchbereich gewählt, öffnet die Leertaste im leeren Suchfeld das Suchbereich-Panel. Steht schon Text im Feld, tippt sie ein Leerzeichen, und `Tab` öffnet das Panel.
- Ein Leerzeichen, das du beim Auswählen von Zeichen in einer Eingabemethode drückst, ist davon nicht betroffen.

## Mit einer festen Suchmaschine starten {#prefill}

Nutzt du immer dieselbe Suchmaschine oder eine deiner eigenen Suchen, wähle sie in den Einstellungen von Lumno unter General → Search Result Settings bei „Search engine set in the search box“. Neue Tabs und die Befehlsleiste öffnen sich dann mit ihr links im Suchfeld, sodass du gleich lostippen kannst. Standard ist „None (default search engine)“.

![Das Suchfeld des neuen Tabs öffnet sich mit einem Google-Tag links, noch ohne Eingabe](nt-prefill "Eine voreingestellte Suchmaschine im Suchfeld")

- Drücke `⌫` im leeren Suchfeld, um sie zu entfernen und deine Standardsuchmaschine zu verwenden.
- Eine vollständige Webadresse, die du unter der gewählten Suchmaschine eingibst, öffnet sich direkt; die Suche danach steht in der zweiten Zeile.
- Schaltest du an derselben Stelle „Reopen the search box with the last site search“ ein, öffnet sich das nächste Suchfeld mit der Seitensuche oder Sammelsuche, mit der du zuletzt gesucht hast. Bloß in eine Seitensuche zu wechseln, ohne zu suchen, wird nicht gemerkt; entfernst du sie aus dem Suchfeld oder schaltest du die Option aus, wird sie vergessen. Diese Option hat Vorrang vor der voreingestellten Suchmaschine.

## Seitenkürzel {#shortcuts}

Lumno enthält 53 integrierte Suchkürzel. Eine Auswahl findest du in der folgenden Tabelle. Wenn du ein Kürzel nicht mehr weißt, kannst du auch den Namen der Website eingeben, zum Beispiel `github` oder `youtube`.

| Website | Kürzel |
| --- | --- |
| GitHub | `gh` |
| YouTube | `yt` |
| Stack Overflow | `sf` |
| MDN | `mdn` |
| npm | `npm` |
| Hugging Face | `hf` |
| Reddit | `rd` |
| X | `tw` |
| Wikipedia | `wk` |
| Google Scholar | `gs` |
| Google Maps | `maps` |

## Eine KI fragen {#ai}

Gib das Kürzel der KI ein, drücke `Tab`, formuliere deine Frage und drücke die Eingabetaste. Lumno öffnet die Web-App der KI und sendet die Frage für dich ab.

| KI | Kürzel |
| --- | --- |
| ChatGPT | `gpt` |
| Gemini | `gm` |
| Perplexity | `pplx` |
| DeepSeek | `ds` |
| Kimi | `kimi` |
| Ant Afu | `af` |

![Das Suchfeld zeigt links ChatGPT mit einer Frage nach Alternativen zu Arcs Befehlsleiste, bereit, ChatGPT zu öffnen](ai "gpt eingeben und Tab drücken, um die Frage an ChatGPT zu senden")

## Die Lumno-Hilfe fragen {#help-center}

Du weißt nicht, wie etwas funktioniert? Frag direkt im Suchfeld: Gib `lm` oder `lumno` ein, drücke `Tab` und schreib deine Frage. Bis zu sechs passende Hilfeseiten erscheinen, jeweils mit dem Abschnitt, der passt. Wähle eine aus und drücke die Eingabetaste, um die Seite an dieser Stelle zu öffnen. Mit der obersten Zeile suchst du stattdessen auf der Website der Hilfe.

Da Lumno bei dir auf Englisch angezeigt wird, sucht es in den englischen Hilfeseiten; stell deine Frage daher am besten auf Englisch, etwa „change a shortcut“. Deine Frage wird nur in deinem Browser abgeglichen; Lumno lädt lediglich das Verzeichnis der Hilfeseiten herunter.

## Im Suchbereich-Panel auswählen {#scope-panel}

Drücke bei leerem Suchfeld zweimal `Tab`, um das Suchbereich-Panel zu öffnen. Suchmaschinen, Seitensuchen und KI sind dort nach Kategorien gruppiert. Wähle mit den Pfeiltasten aus oder gib einen Begriff ein, um die Liste zu filtern.

![Das Suchbereich-Panel mit gruppierten Suchmaschinen und Seitensuchen](modemenu "Das Suchbereich-Panel")

## Suchquellen anordnen {#order}

Die Suchquellen, die du am häufigsten nutzt, kannst du nach vorne holen:

- Ziehe im Suchbereich-Panel ein Symbol, um es innerhalb seiner Gruppe zu verschieben. Bewege den Mauszeiger auf die Überschrift einer Gruppe und klicke auf die Schaltfläche zum Verschieben nach oben oder unten, um die ganze Gruppe zu verschieben.
- Ziehe in den Einstellungen von Lumno unter „Search sources“ die Schlagwörter oben, um die Reihenfolge der Gruppen im Panel zu ändern, und die Einträge in den Listen darunter, um die Reihenfolge innerhalb jeder Gruppe zu ändern. Auch die Optionen unter „Visible Result Types“ lassen sich ziehen, um die Reihenfolge von offenen Tabs, Lesezeichen, Verlauf und anderen Ergebnissen zu ändern.

Wenn du dich verschoben hast, drücke `⌘ Z` zum Rückgängigmachen und `⌘ ⇧ Z` zum Wiederherstellen. Die Reihenfolge wird über deinen Browser synchronisiert.

## Eigene Suche hinzufügen {#custom}

Das Intranet deines Unternehmens oder häufig genutzte Dokumentationsseiten kannst du in den Einstellungen von Lumno als eigene Suche hinzufügen und ihnen ein leicht zu merkendes Kürzel geben.

Du kannst außerdem 2 bis 10 Quellen zu einer Sammelsuche zusammenfassen: Du gibst den Suchbegriff einmal ein, und die Ergebnisse öffnen sich gleichzeitig in mehreren Tabs, die in einer Tabgruppe zusammengefasst werden.
