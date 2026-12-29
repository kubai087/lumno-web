[Arc](https://arc.net/) wurde am 22. Dezember 2026 eingestellt, Arc für Mac und Windows funktioniert nicht mehr. Ist Arc noch auf deinem Computer installiert, kannst du deine Daten weiterhin in Dia importieren oder exportieren. Deinstalliere Arc erst, wenn du damit fertig bist. Lumno orientiert sich an mehreren Bedienkonzepten von Arc, darunter die Befehlsleiste, der Wechsel zwischen den letzten Tabs, das Wiederherstellen angehefteter Tabs nach einem Neustart und automatisches Bild-im-Bild für Videos. In Chrome, Dia und Edge kannst du sie nach der Installation weiter nutzen.

Lumno ist ein unabhängiges Open-Source-Projekt und steht in keiner Verbindung zu Arc oder The Browser Company.

## Zeitplan der Einstellung von Arc {#timeline}

- **22. Oktober**: Arc hat die Einstellung angekündigt. Neue Arc-Konten lassen sich nicht mehr anlegen.
- **23. November**: Arc Search für iOS und Android hat seine KI-Funktionen verloren; Anmelden und Synchronisieren sind nicht mehr möglich.
- **15. Dezember**: Letzter Tag, um eine Kopie der persönlichen Daten deines Arc-Kontos oder deren Löschung anzufordern. Die Frist ist abgelaufen.
- **22. Dezember**: Arc für Mac und Windows wurde eingestellt; Anmeldung und Updates gibt es nicht mehr. Alle Konten wurden deaktiviert, und die zugehörigen persönlichen Daten werden innerhalb von 30 Tagen gelöscht. Arc Search für Android wurde am selben Tag eingestellt, die iOS-App funktioniert weiter als einfacher Browser.

Die auf deinem Computer gespeicherten Arc-Daten werden durch die Einstellung nicht gelöscht. Alle Details findest du auf [arc.net](https://arc.net/) und in Arcs Artikel [Arc Sunset: Key Dates and What to Expect](https://resources.arc.net/hc/en-us/articles/44412972248471).

## Daten nach der Einstellung exportieren {#export}

- **Wechsel zu Dia**: Ein Export ist nicht nötig. Installiere Dia und wähle den Import aus Arc. Spaces, angeheftete Tabs, Ordner, Lesezeichen, Verlauf, Passwörter und Erweiterungen werden übernommen, aus Spaces werden Profile in Dia. Lass Arc installiert, bis der Import abgeschlossen ist. Siehe [Move from Arc to Dia](https://resources.arc.net/hc/en-us/articles/44413129117591).
- **Wechsel zu einem anderen Browser**: Öffne Arc. Auf dem Bildschirm ohne Anmeldung kannst du deine Daten weiterhin exportieren. Du bekommst eine Linkliste und keine Lesezeichendatei; die Links, die du behalten willst, öffnest du im neuen Browser selbst oder legst sie als Lesezeichen an. Siehe [arc.net](https://arc.net/).

Easels und Boosts lassen sich nicht exportieren und werden auch nicht in Dia übernommen.

## Lumno in Arc genutzt? {#lumno-settings}

Lumno speichert seine Einstellungen in dem Browser, in dem es installiert ist. Aus dem eingestellten Arc lassen sie sich nicht mehr exportieren. Hast du deine [Einstellungen früher exportiert](../sync/#export), importiere die Datei, nachdem du Lumno im neuen Browser installiert hast. War die [WebDAV-Synchronisierung](../sync/) eingeschaltet, verbinde dich mit demselben Server, um Einstellungen, Symbole und Hintergründe zurückzuholen. Andernfalls musst du Lumno neu einrichten.

Dia übernimmt zwar die Erweiterung, aber möglicherweise nicht die Einstellungen von Lumno. Prüfe sie nach dem Import.

## Den nächsten Browser wählen {#choose}

| Browser | Was er mit Arc gemeinsam hat | Mit Lumno |
| --- | --- | --- |
| Dia | Vom selben Team, mit Seitenleiste, angehefteten Tabs und Tab-Umschalter; importiert direkt aus Arc | Befehlsleiste funktioniert, neuer Tab noch nicht verfügbar |
| Chrome, Edge | Keine Seitenleiste und keine Spaces, dafür die größte Auswahl an Erweiterungen | Alles funktioniert |
| [Zen Browser](https://zen-browser.app/) | Basiert auf Firefox, mit Seitenleiste, Arbeitsbereichen und geteilter Ansicht, Arc sehr ähnlich | Installation über Firefox-Add-ons, einige Funktionen eingeschränkt |
| [Vivaldi](https://vivaldi.com/) | Seitenleiste, Arbeitsbereiche und geteilte Ansicht | Alles funktioniert |

Details zu jedem Browser findest du unter [Browserkompatibilität](../browser-compatibility/).

## Arc und Lumno im Vergleich {#mapping}

| Arc | Lumno |
| --- | --- |
| `⌘ T` öffnet die Befehlsleiste | `⌘ ⇧ K` öffnet die Befehlsleiste; du kannst das Kürzel auf `⌘ T` ändern |
| Aus der Befehlsleiste zu einem offenen Tab wechseln | Ein Ergebnis mit „Opened“ auswählen und die Eingabetaste drücken |
| `⌃ Tab` wechselt zwischen den letzten Tabs | `⌥ Q` öffnet den Tab-Umschalter |
| `⌘ ⇧ C` kopiert die URL | Auf der Erweiterungsseite ein Tastenkürzel für „Copy Current Page URL“ festlegen |
| Angeheftete Tabs bleiben nach einem Neustart erhalten | In den Einstellungen von Lumno „Restore Pinned Tabs After Restart“ aktivieren |
| Videos wechseln beim Tabwechsel ins Bild-im-Bild | [Automatisches Bild-im-Bild](../auto-pip/), standardmäßig aktiviert |
| Geteilte Ansicht neben der aktuellen Seite | In der Befehlsleiste `⌥ ↩` drücken oder in der [Link-Vorschau](../link-preview/) auf „In geteilter Ansicht öffnen“ klicken (Chrome 155 oder neuer) |
| Neuer Tab | Lumnos neuer Tab (in Dia noch nicht verfügbar) |

## So wechselst du {#steps}

1. [Installiere Lumno](../install/): für Chrome und Dia über den Chrome Web Store, für Edge über die Edge-Add-ons.
2. Öffne `chrome://extensions/shortcuts` und lege „Open command bar“ auf `⌘ T`, wie in Arc und [Zen](https://zen-browser.app/). Weitere Informationen findest du unter [Tastenkürzel](../keyboard-shortcuts/#change). In Dia musst du `⌘ T` zuerst freigeben (siehe unten).
3. Drücke `⌘ T` und probiere aus, [Tabs, Lesezeichen und Verlauf zu durchsuchen](../search-tabs-bookmarks-history/).
4. Um zwischen den zuletzt verwendeten Seiten zu wechseln, drücke `⌥ Q` und öffne den [Tab-Umschalter](../tab-switcher/).

Dias eigene Tastenkürzel haben Vorrang. Öffne in Dia daher zuerst Settings → Shortcuts und ändere „New Tab“ von `⌘ T` auf eine andere Taste. Weitere Informationen findest du unter [Browserkompatibilität](../browser-compatibility/#dia). Wenn das Tastenkürzel in Dia nicht funktioniert, ändere auf der Erweiterungsseite den Bereich von „In Dia“ zu „Global“.

## Arc-Funktionen, die Lumno nicht bieten kann {#limits}

Seitenleiste und Spaces hängen vom Browser selbst ab und lassen sich nicht über eine Erweiterung hinzufügen. Auch die geteilte Ansicht stammt vom Browser: Wo er sie bietet (derzeit Chrome 155 oder neuer), kann Lumno Ergebnisse der Befehlsleiste und Link-Vorschauen in geteilter Ansicht öffnen. Siehe [Browserkompatibilität](../browser-compatibility/#split-view). Wenn du auf Seitenleiste und Spaces angewiesen bist, wähle Dia, Zen oder Vivaldi aus der Tabelle oben. Weitere Informationen findest du unter [Was Lumno nicht kann](../limitations/).
