**Deutsch** | [English](./MANUAL.md)

# PSOURCE Toolkit – Benutzerhandbuch

Dieses Handbuch beschreibt die praktische Bedienung des PSOURCE Toolkit in ClassicPress und WordPress. Es richtet sich an Netzwerkadministratoren, Websiteadministratoren und Personen, die das Erscheinungsbild oder die E-Mail-Ausgabe einer Installation betreuen.

Die verfügbaren Module und Einstellungen hängen von der installierten Version, der Installation als Einzelwebsite oder Netzwerk und den vergebenen Berechtigungen ab. Die Screenshots zeigen eine Momentaufnahme der lokalen Entwicklungsumgebung; Statusangaben können sich ändern.

## Inhalt

1. [Vor dem Start](#1-vor-dem-start)
2. [Die Oberfläche verstehen](#2-die-oberfläche-verstehen)
3. [Häufige Arbeitsabläufe](#3-häufige-arbeitsabläufe)
4. [Module nach Bereichen](#4-module-nach-bereichen)
5. [Zusätzliche Netzwerkwerkzeuge](#5-zusätzliche-netzwerkwerkzeuge)
6. [Bewährte Einrichtungsabläufe](#6-bewährte-einrichtungsabläufe)
7. [Fehler finden und beheben](#7-fehler-finden-und-beheben)
8. [Abschluss- und Sicherheitscheckliste](#8-abschluss-und-sicherheitscheckliste)

## 1. Vor dem Start

### Voraussetzungen

- Das PSOURCE Toolkit muss installiert und aktiviert sein.
- Für netzwerkweite Einstellungen brauchst Du die Berechtigung eines Netzwerkadministrators.
- Websiteadministratoren sehen nur freigegebene Module und dürfen Netzwerkeinstellungen nur überschreiben, wenn dies ausdrücklich erlaubt ist.
- Vor größeren Änderungen solltest Du die Installation sichern. Bei Änderungen an Anmelde-, Menü-, Wartungs- oder E-Mail-Funktionen ist eine Testinstallation besonders sinnvoll.

### Netzwerk oder einzelne Website?

Prüfe zuerst, in welchem Verwaltungsbereich Du arbeitest. Die Netzwerkverwaltung ändert Vorgaben für das gesamte Netzwerk; die Websiteverwaltung betrifft nur die ausgewählte Website.

| Verwaltungsbereich | Typische Aufgaben |
| --- | --- |
| **Netzwerkverwaltung → CP Toolkit** | Module netzwerkweit aktivieren, Netzwerkvorgaben festlegen, Berechtigungen und Überschreibungen verwalten |
| **Websiteverwaltung → CP Toolkit** | Freigegebene Module für eine Website konfigurieren und – falls erlaubt – von den Netzwerkvorgaben abweichende Einstellungen speichern |

Ein Modul kann netzwerkweit aktiv sein, ohne dass seine Einstellungen bereits sinnvoll eingerichtet sind. Umgekehrt ersetzt das Speichern von Einstellungen nicht die Aktivierung des Moduls.

## 2. Die Oberfläche verstehen

### Übersicht und Modulgruppen

Öffne **CP Toolkit → Übersicht**. Dort siehst Du die im aktuellen Kontext aktiven Module, die Suche, häufig verwendete Module und die Gruppen **Admin-Bereich**, **Widgets**, **E-Mails**, **Frontend** und **Dienstprogramme**.

![Übersicht auf Website-Ebene](./bilder/01-uebersicht.png)

Die Zahl aktiver Module bezieht sich auf den aktuellen Kontext. Netzwerk- und Websiteübersicht können deshalb unterschiedliche Zahlen anzeigen.

### Modulstatus und Einstellungen

- **Aktivieren/Deaktivieren** schaltet die Funktion des Moduls ein oder aus.
- **Änderungen speichern** speichert die Einstellungen des geöffneten Moduls.
- **Kopiere Einstellungen** überträgt ausgewählte Einstellungen an ein anderes Ziel.
- **Zurücksetzen** setzt den betreffenden Einstellungsbereich auf seine Standardwerte zurück. Lies den Bestätigungsdialog vor dem Fortfahren.
- Die Sammelverwaltung ändert mehrere Modulstatus auf einmal. Sie ersetzt nicht die Einrichtung der einzelnen Module.

### Ein Modul öffnen

1. Öffne auf der Übersicht die passende Gruppe oder verwende die Modulsuche.
2. Klicke auf den Modulnamen oder den Bearbeitungsstift.
3. Prüfe, ob die Seite Netzwerk- oder Websiteeinstellungen zeigt.
4. Ändere nur die benötigten Felder und klicke auf **Änderungen speichern**.
5. Prüfe die Änderung dort, wo sie sichtbar sein soll: im Verwaltungsbereich, auf der Website oder in einer tatsächlich versendeten E-Mail.

## 3. Häufige Arbeitsabläufe

### Ein einzelnes Modul aktivieren

1. Öffne **CP Toolkit → Übersicht** im passenden Verwaltungsbereich.
2. Öffne die Modulgruppe und wähle das Modul.
3. Klicke auf **Aktivieren**, falls das Modul ausgeschaltet ist.
4. Öffne die Einstellungen, speichere sie und prüfe das Ergebnis mit einer passenden Benutzerrolle.

Wenn das Modul in der Websiteverwaltung fehlt, ist es möglicherweise nicht netzwerkweit aktiviert oder für Websiteadministratoren nicht freigegeben.

### Mehrere Module im Netzwerk verwalten

1. Öffne **Netzwerkverwaltung → CP Toolkit → Übersicht**.
2. Klicke auf **Alle Module verwalten**.
3. Wähle die Kontrollkästchen der gewünschten Module. Das Gruppenfeld **Alle** aktiviert oder deaktiviert eine ganze Gruppe; bei einer gemischten Auswahl zeigt es einen Zwischenzustand.
4. Kontrolliere die Auswahl über alle Gruppen hinweg. Die Liste kann innerhalb des Dialogs nach unten gescrollt werden.
5. Klicke am Dialogende auf **Änderungen speichern**. **Abbrechen** schließt den Dialog ohne die Auswahl anzuwenden.
6. Öffne danach die aktivierten Module einzeln und richte sie ein.

![Sammelverwaltung der Modulstatus](./bilder/05-module-verwalten.png)

Die Sammelverwaltung wirkt netzwerkweit und kann Funktionen auf mehreren Websites ändern. Prüfe die Auswahl besonders sorgfältig, bevor Du speicherst.

### Websiteadministratoren Zugriff geben

1. Öffne in der Netzwerkverwaltung **CP Toolkit → Einstellungen → Berechtigungen**.
2. Lege fest, welche Benutzerrollen oder einzelnen Benutzer auf die Toolkit-Einstellungen zugreifen dürfen.
3. Wähle unter den Unterseiten-Steuerelementen die Module aus, deren Netzwerkvorgaben Websiteadministratoren überschreiben dürfen.
4. Speichere die Einstellungen.
5. Melde Dich testweise mit einem betroffenen Websitekonto an und prüfe, welche Module und Optionen tatsächlich sichtbar sind.

Module, die als netzwerkweit oder nur für die Hauptwebsite vorgesehen sind, lassen sich nicht zwangsläufig durch Websiteadministratoren überschreiben.

### Einstellungen kopieren

1. Öffne das Modul, dessen Konfiguration als Vorlage dienen soll.
2. Klicke auf **Kopiere Einstellungen**.
3. Wähle Quelle, Ziel und die zu übertragenden Einstellungsbereiche.
4. Prüfe die Auswahl, bevor Du den Kopiervorgang bestätigst.
5. Öffne das Ziel und kontrolliere das Ergebnis. Bilddateien und URLs können je nach Zielinstallation eine erneute Prüfung erfordern.

### Konfiguration exportieren

1. Öffne **CP Toolkit → Einstellungen → Exportieren**.
2. Entscheide, ob Debug-Informationen enthalten sein sollen. Diese können Angaben zu Website, Themes und installierten Plugins enthalten.
3. Klicke auf **Exportieren** und bewahre die erzeugte JSON-Datei geschützt auf.
4. Prüfe die Datei vor jeder Weitergabe auf vertrauliche oder personenbezogene Angaben. E-Mail- und SMTP-Einstellungen können ebenfalls Teil einer Konfiguration sein.

### Konfiguration importieren

1. Sichere zuerst die Zielinstallation und öffne **CP Toolkit → Einstellungen → Importieren**.
2. Wähle eine gültige JSON-Datei aus einem vertrauenswürdigen Export.
3. Prüfe die angebotene Modulauswahl. Der Import kann Module aktivieren und deren gespeicherte Einstellungen überschreiben.
4. Bestätige den Import erst, wenn Zielwebsite, Module und Auswirkungen klar sind.
5. Kontrolliere anschließend besonders Logos, Hintergründe, E-Mail-Versand, Tracking-Codes und Einstellungen mit Netzwerkbezug.

Importiere keine unbekannte Konfigurationsdatei. Bewahre Sicherung und Exportdatei getrennt von öffentlich erreichbaren Verzeichnissen auf.

### Einstellungen zurücksetzen oder Daten löschen

Die Zurücksetzen-Schaltfläche innerhalb eines Moduls betrifft den dort angezeigten Einstellungsbereich. Unter **CP Toolkit → Einstellungen** gibt es zusätzlich Funktionen zum Zurücksetzen von Toolkit-Einstellungen und zum Löschen gespeicherter Unterseitendaten.

Das Löschen von Daten oder Zurücksetzen der gesamten Konfiguration kann nicht einfach rückgängig gemacht werden. Erstelle vorher eine Sicherung und lies den Bestätigungsdialog vollständig.

## 4. Module nach Bereichen

Die folgenden 32 Module bilden die Gruppen der Sammelverwaltung. Welche davon verfügbar sind, hängt von der Installation und den Netzwerkvorgaben ab. Die einzelnen Einstellungsfelder können sich je nach Version unterscheiden.

### Admin-Bereich

#### Admin-Leiste

Ändert Logo und Menüelemente der Verwaltungsleiste; bestehende Elemente können verborgen oder neu angeordnet und eigene Links hinzugefügt werden. Lass Kontomenü, Abmelden und wichtige Verwaltungswege erreichbar und teste die Leiste mit den betroffenen Rollen.

#### Admin-Fußzeile

Zeigt einen benutzerdefinierten Text am unteren Rand der Verwaltungsseiten. Verwende einen kurzen Hinweis, der für die angesprochenen Administratoren relevant ist, und prüfe Links und Darstellung in verschiedenen Verwaltungsbereichen.

#### Admin-Menü

Passt das Verwaltungsmenü für Benutzerrollen oder einzelne Benutzer an. Vor dem Ausblenden eines Menüpunktes muss klar sein, wie die betroffene Rolle die benötigten Funktionen weiterhin erreicht; prüfe die Änderungen mit einem Testkonto.

#### Admin-Nachricht

Zeigt eine eigene Nachricht auf Verwaltungsseiten. Nutze sie beispielsweise für eine kurze Wartungs- oder Supportinformation und kontrolliere Lesbarkeit und Zielgruppe nach dem Speichern.

#### Farbschemata

Steuert, welche Verwaltungsfarbschemata Benutzer auswählen können, welches Schema Standard ist und ob ein Schema erzwungen wird. Ein erzwungenes Schema übergeht die individuelle Auswahl; achte auf Kontrast und Lesbarkeit.

#### Benutzerdefinierte CSS

Fügt CSS für den Verwaltungsbereich ein. Netzwerk-CSS kann mehrere Unterseiten betreffen. Verwende möglichst eng gefasste Selektoren, ändere keine sicherheitsrelevanten Bedienelemente und prüfe das Ergebnis nach Bildschirmgröße und Benutzerrolle.

#### Hilfeinhalt

Ändert vorhandene Hilfeinhalte und ergänzt Hilfethemen oder eine Hilfeseitenleiste. Prüfe die Hilfetexte auf jeder Seite, auf der sie erscheinen sollen.

#### Customizer

Ermöglicht im Netzwerk zusätzliche CSS-Anpassungen über das Theme-Anpassungswerkzeug der Unterseiten. Das Modul ist netzwerkbezogen; kläre deshalb, welche Administratoren dort eigene CSS-Regeln setzen dürfen.

### Widgets

#### Dashboard-Widgets

Entfernt nicht benötigte Standard-Widgets, passt die Dashboard-Begrüßung an oder ergänzt eigene Text-Widgets. Teste das Dashboard für alle relevanten Rollen; manche Widgets sind nur für bestimmte Berechtigungen sichtbar.

#### Dashboard-Feeds

Ersetzt Dashboard-Feeds durch die vorgesehenen eigenen Feeds. Verwende erreichbare, vertrauenswürdige Feed-Adressen und prüfe, ob die Inhalte für die Dashboard-Benutzer geeignet sind.

#### Meta-Widget

Passt das ClassicPress-Meta-Widget an die Website-Marke an, darunter den Verweis auf die Website. Aktiviere das Modul und kontrolliere anschließend das Widget im aktiven Theme und auf der öffentlichen Website.

### E-Mails

#### E-Mail-Absender

Legt den Standard-Absendernamen und die Absenderadresse für ausgehende ClassicPress-E-Mails fest. Verwende eine gültige Adresse der eigenen Domain und sende eine Testnachricht.

#### E-Mail-Vorlage

Umschließt ausgehende E-Mails mit einer der bereitgestellten oder einer eigenen HTML-Vorlage. Prüfe Logo, Farben, Links, Klartextdarstellung und Lesbarkeit auf Mobilgeräten mit mehreren E-Mail-Arten.

#### Multisite-Registrierungs-E-Mails

Passt die E-Mails für neue Benutzer, neue Websites und Begrüßungen in einem Multisite-Netzwerk an. Prüfe den vollständigen Registrierungs- und Aktivierungsablauf, nicht nur die Vorschau des Textes.

#### SMTP

Leitet ausgehende E-Mails über einen konfigurierten SMTP-Server. Trage Serverdaten nach den Vorgaben des Mailanbieters ein, schütze Zugangsdaten und prüfe anschließend Versand, Protokoll und Spam-Einstufung mit Testadressen.

#### E-Mail-Protokolle

Zeigt Informationen zu versendeten E-Mails, etwa Empfänger und Verlauf, und ermöglicht den Export des Protokolls. Nutze Protokolle zur Fehlersuche und beachte Aufbewahrung, Zugriff und Datenschutz.

### Frontend

#### Anmeldebildschirm anpassen

Gestaltet den Anmeldebildschirm mit Vorlagen sowie Bereichen für Sprache, Logo und Hintergrund, Nachrichten, Formular, Fehlermeldungen, Links, Farben und CSS.

![Einstellungen des Anmeldebildschirms](./bilder/02-frontend.png)

Arbeite zuerst mit einer Vorlage, ändere anschließend Logo und Hintergrund und passe erst danach Farben und CSS an. Teste Anmeldung, Fehlermeldungen und Abmeldung in einem privaten Browserfenster, damit eine fehlerhafte Gestaltung den Zugang nicht blockiert.

#### Benutzerregistrierung

Konfiguriert die Registrierung und kann Benutzer- oder Bloganmeldungen durch Anmeldecodes beschränken. Da die Freigabe netzwerkweit verwaltet wird, prüfe die Registrierung mit einem neuen Testkonto und ändere nicht gleichzeitig mehrere Zugangsbeschränkungen.

#### DB-Fehlerseite

Stellt eine benutzerdefinierte Seite für den Fall bereit, dass ClassicPress keine Verbindung zur Datenbank herstellen kann. Der Fehler lässt sich nicht zuverlässig durch normales Speichern simulieren; kontrolliere Gestaltung und Inhalt daher vorab und dokumentiere die vorgesehene Rückkehr zur Standardmeldung.

#### Webseiten-Statusseiten

Erstellt eigene Seiten für gelöschte, inaktive, archivierte oder als Spam markierte Websites eines Netzwerks. Prüfe jede Statusart und vergewissere Dich, dass die Meldung keine vertraulichen internen Informationen an Besucher ausgibt.

#### Header-Inhalt

Fügt Inhalte in den Kopfbereich der Netzwerkwebsites ein. Änderungen können auf vielen Seiten gleichzeitig erscheinen. Verwende nur geprüfte Inhalte oder Codes und kontrolliere die Ausgabe im Quelltext und auf mehreren Unterseiten.

#### Fußzeileninhalt

Fügt Inhalte in die Fußzeile der Websites ein, beispielsweise Einbettungen oder rechtliche Hinweise. Achte auf doppelte Skripte und teste, ob das Theme die vorgesehene Fußzeile ausgibt.

#### Cookie-Hinweis

Zeigt Besuchern einen Hinweis zur Cookie-Nutzung. Passe Text, Darstellung und Verhalten an die tatsächlichen Cookies und die Datenschutzanforderungen der Website an; ein Hinweis allein ersetzt keine rechtliche Prüfung oder technische Einwilligungsverwaltung.

#### Autorenbox

Zeigt am Ende von Beiträgen Angaben wie Autorname, Gravatar, Beschreibung und soziale Profile. Kontrolliere die Ausgabe bei unterschiedlichen Autoren und Beitragsformaten.

#### Blog-Beschreibung zur Blog-Erstellung

Ergänzt die Multisite-Blogregistrierung um eine Eingabe für den Slogan der neuen Website. Das Modul ist netzwerkbezogen; prüfe das Registrierungsformular und die gespeicherte Beschreibung mit einem Testblog.

#### Dokument

Ändert die Standardanzeige von Einträgen. Prüfe die Ausgabe mit einem Testbeitrag und einem Test auf der öffentlichen Website, bevor Du die Einstellung für alle Benutzer übernimmst.

### Dienstprogramme

#### Bilder

Setzt ein Favicon und kann Bildgrößenbeschränkungen für Benutzerrollen anpassen. Eine Erhöhung im Toolkit hebt keine niedrigeren Grenzen des Webservers oder von PHP auf; prüfe deshalb zusätzlich die tatsächliche Uploadgröße.

#### Seiten Generator

Ändert die Generatorinformationen und den Generatorlink von ClassicPress. Das Entfernen oder Ändern dieser Angaben ersetzt weder regelmäßige Updates noch andere Sicherheitsmaßnahmen.

#### Textersetzung

Ersetzt Texte im Verwaltungsbereich und/oder auf der öffentlichen Website. Beginne mit einer einzelnen, eindeutig prüfbaren Ersetzung und kontrolliere alle betroffenen Seiten, damit keine unbeabsichtigten Treffer entstehen.

#### Webseiten-Modus

Schaltet zwischen **Online**, **Demnächst** und **Wartung** um und kann in Netzwerken auf alle oder ausgewählte Websites angewendet werden.

![Webseiten-Modus und zugehörige Designbereiche](./bilder/03-dienstprogramme.png)

Konfiguriere zuerst Inhalt und Gestaltung der Informationsseite. Wähle dann den Modus und – in einem Netzwerk – die Zielwebsites. Prüfe die öffentliche Ansicht als nicht angemeldeter Besucher und stelle nach Abschluss der Arbeiten wieder **Online** ein.

#### Kommentarsteuerung

Deaktiviert Kommentare für Beiträge, Seiten oder die gesamte Website; weitergehende Regeln können IP-Adressen berücksichtigen. Prüfe die Auswahl nach Inhaltstyp und beachte, dass das Deaktivieren von Kommentaren nicht automatisch bestehende Kommentare löscht.

#### Tracking-Codes

Fügt Tracking-Code an vorgesehenen Stellen wie Kopfbereich oder Seitenende ein und kann dessen Einsatz nach Bedingungen steuern. Verwende nur Codes des vorgesehenen Anbieters, vermeide doppelte Einbindung und berücksichtige Einwilligungs- und Datenschutzanforderungen.

## 5. Zusätzliche Netzwerkwerkzeuge

Die folgenden Werkzeuge erscheinen unter **CP Toolkit → Einstellungen**. Sie gehören nicht zu den 32 Modulen der Sammelverwaltung.

### Berechtigungen

Verwaltet, welche Rollen oder einzelne Benutzer Toolkit-Einstellungen ändern dürfen und welche Netzwerkvorgaben Unterseiten überschreiben können. Gib nur die benötigten Rechte frei und teste sie mit einem Konto der jeweiligen Rolle.

### Barrierefreiheit

Schaltet die im Plugin verfügbaren Verbesserungen der Barrierefreiheit ein. Prüfe die Oberfläche anschließend mit Tastaturbedienung und ausreichendem Kontrast; die Aktivierung ersetzt keinen vollständigen Barrierefreiheitstest.

### Daten und Deinstallation

Legt fest, ob Einstellungen und Protokolldaten bei einer Deinstallation erhalten bleiben. Im Netzwerk gibt es zusätzlich eine Funktion, um Toolkit-Daten auf Unterseiten zu löschen. Diese Löschung ist weitreichend und sollte nur nach Sicherung und ausdrücklicher Prüfung erfolgen.

### Importieren und Exportieren

Erstellt JSON-Sicherungen und stellt ausgewählte Module daraus wieder her. Exportdateien sind Konfigurationsdaten und können sensible Informationen enthalten; behandle sie wie Zugangsdaten und prüfe sie, bevor Du sie teilst.

## 6. Bewährte Einrichtungsabläufe

### Netzwerk einrichten und Unterseiten freigeben

1. Exportiere die Ausgangskonfiguration und lege ein Backup an.
2. Aktiviere in der Netzwerkverwaltung nur die benötigten Module.
3. Richte Netzwerkvorgaben für Logo, Verwaltung, E-Mails und Websitegestaltung ein.
4. Öffne **Einstellungen → Berechtigungen** und gib nur gezielte Überschreibungsrechte frei.
5. Melde Dich mit einem Website-Testkonto an und überprüfe sowohl verfügbare Module als auch das öffentliche Ergebnis.

### Marke und Anmeldebildschirm einrichten

1. Lege Logo, Farbwerte, Supportadresse und gewünschte Sprache fest.
2. Öffne **Frontend → Anmeldebildschirm anpassen** und wähle eine Vorlage.
3. Passe Logo, Hintergrund und Nachrichten an; ändere Formularfarben erst nach einer Sichtprüfung.
4. Speichere und teste eine erfolgreiche Anmeldung, einen falschen Anmeldeversuch und die Abmeldung.
5. Prüfe die Seite auf Mobilgeräten und mit Tastaturbedienung.

### Wartung für ausgewählte Websites

1. Öffne **Dienstprogramme → Webseiten-Modus** in der Netzwerkverwaltung.
2. Passe Informationsseite und Gestaltung an.
3. Wähle **Ausgewählte Webseiten** und füge nur die vorgesehenen Ziele hinzu.
4. Aktiviere **Wartung** oder **Demnächst** und teste die öffentliche Ansicht ohne Administrationskonto.
5. Entferne die Zielwebsites oder stelle **Online** ein, sobald die Wartung beendet ist.

### E-Mail-Versand einrichten

1. Lege unter **E-Mail-Absender** einen gültigen Namen und eine gültige Absenderadresse fest.
2. Konfiguriere bei Bedarf unter **SMTP** die vom Anbieter vorgegebenen Zugangsdaten.
3. Passe unter **E-Mail-Vorlage** das Erscheinungsbild an.
4. Versende Testnachrichten aus mehr als einem Ablauf, etwa Registrierung und Passwortwiederherstellung.
5. Prüfe Eingang, Darstellung, Spam-Ordner und **E-Mail-Protokolle**.

## 7. Fehler finden und beheben

| Symptom | Prüfen |
| --- | --- |
| Ein Modul fehlt auf einer Unterseite | Ist es netzwerkweit aktiv? Ist es unter **Einstellungen → Berechtigungen** freigegeben? Ist es netzwerk- oder hauptseitengebunden? |
| Eine Änderung erscheint nicht | Wurde **Änderungen speichern** geklickt? Bist Du im richtigen Netzwerk-/Websitekontext? Prüfe Cache, Theme und konkurrierende Plugins. |
| Besucher sehen die falsche Statusseite | Prüfe Modus, ausgewählte Zielwebsites, Aktivierung und Ansicht als nicht angemeldeter Besucher. |
| E-Mails kommen nicht an | Prüfe Absenderadresse, SMTP-Serverdaten, Anbieterbeschränkungen und E-Mail-Protokolle. Sende eine neue Testnachricht. |
| Logo oder Hintergrund fehlt | Prüfe, ob das Bild in der Zielinstallation vorhanden ist und die URL erreichbar ist. Nach einem Import kann eine erneute Medienauswahl nötig sein. |
| CSS wirkt nicht oder beschädigt die Seite | Prüfe, ob es Admin- oder Frontend-CSS ist, ob der Selektor zum aktiven Theme passt und ob ein Syntaxfehler vorliegt. Entferne testweise nur die zuletzt ergänzte Regel. |
| Import wird abgewiesen | Prüfe JSON-Datei, Plugin-Kompatibilität, Dateigröße und ob die Datei Toolkit-Module enthält. Beginne nicht mit einer unbekannten oder unvollständigen Datei. |
| Nach einer Menüänderung fehlt der Zugang | Melde Dich mit einem Netzwerkadministratorkonto an und stelle den nötigen Menüpunkt wieder her. Verberge keine Abmelde- oder Wiederherstellungswege. |

Für einen Fehlerbericht notiere Modul, Verwaltungsbereich, Benutzerrolle und genaue Reproduktionsschritte. Entferne Passwörter, E-Mail-Adressen, private URLs und andere vertrauliche Angaben aus Screenshots und Protokollen.

## 8. Abschluss- und Sicherheitscheckliste

- [ ] Netzwerk- oder Websitekontext vor jeder Änderung geprüft
- [ ] Vor größeren Arbeiten Sicherung oder Export erstellt
- [ ] Nur benötigte Module aktiviert
- [ ] Einstellungen gespeichert und öffentlich bzw. mit Testkonto geprüft
- [ ] Rollen und Überschreibungsrechte auf das notwendige Maß beschränkt
- [ ] Wartungsmodus nach Abschluss wieder auf **Online** gestellt
- [ ] E-Mail-, Tracking- und Import-/Exportdaten vertraulich behandelt
- [ ] Chatfenster, Chat-Schaltfläche, Kontoname und ein unabhängiger Administrationshinweis nur für die Dokumentationsbilder verborgen

## Abbildungen

Die Screenshots stammen aus der lokalen Entwicklungsumgebung. Die Netzwerkübersicht zeigt zum Aufnahmezeitpunkt 27 von 32 aktiven Netzwerkmodulen. Die ausgeblendeten Chat- und Administrationshinweise wurden nur während der Aufnahmen verborgen; Plugin-Einstellungen und Netzwerkmodulstatus wurden dafür nicht geändert.
