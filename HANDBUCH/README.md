**Deutsch** | [English](./README.en.md)

# PSOURCE Toolkit – Kurzüberblick

> Dies ist die kompakte Produkt- und Modulübersicht. Das ausführliche Benutzerhandbuch mit Schritt-für-Schritt-Anleitungen findest Du in [HANDBUCH.md](./HANDBUCH.md) oder auf [Englisch](./MANUAL.md).

Das PSOURCE Toolkit bündelt Branding- und Verwaltungsfunktionen für ClassicPress-Websites und Netzwerke. Die verfügbaren Menüpunkte und Module richten sich nach dem aktuellen Website-Kontext und den vergebenen Berechtigungen.

## Einstieg und Zuständigkeiten

Öffne im Verwaltungsbereich **CP Toolkit → Übersicht**. In der Netzwerkverwaltung erreichst Du die netzwerkweiten Einstellungen; auf einer einzelnen Website siehst Du nur die Module, die für diese Website freigegeben sind. Netzwerkadministratoren verwalten die Freigaben unter **CP Toolkit → Einstellungen → Berechtigungen**.

Auf der Übersicht findest Du:

- die Zahl der aktiven Module im aktuellen Kontext,
- die Modulsuche,
- häufig verwendete Module und ihre Bearbeitungslinks,
- die Modulgruppen mit Links zu den jeweiligen Einstellungen.

![Übersicht auf Website-Ebene](./bilder/01-uebersicht.png)

Die Abbildung zeigt fünf auf dieser Website aktive Module. Die Netzwerkverwaltung kann einen anderen Stand anzeigen.

## Module aktivieren und deaktivieren

### Mehrere Module auf einmal

1. Öffne **CP Toolkit → Übersicht** in der Netzwerkverwaltung.
2. Klicke auf **Alle Module verwalten**.
3. Aktiviere oder deaktiviere die Kontrollkästchen der gewünschten Module. Mit **Alle** kannst Du eine ganze Gruppe auswählen; bei einer gemischten Auswahl zeigt das Gruppenfeld einen Zwischenzustand.
4. Klicke auf **Änderungen speichern**, um die Auswahl anzuwenden. **Abbrechen** schließt den Dialog ohne Änderungen.

![Dialog zum Verwalten aller Module](./bilder/05-module-verwalten.png)

Die Sammelverwaltung betrifft den Netzwerkstatus der Module. Änderungen daran können Funktionen auf mehreren Websites beeinflussen.

### Ein einzelnes Modul

1. Öffne die passende Modulgruppe, zum Beispiel **Frontend** oder **Dienstprogramme**.
2. Wähle das Modul in der linken Liste aus.
3. Verwende **Aktivieren** oder **Deaktivieren** im Modulbereich. Der Statuswechsel ist getrennt vom Speichern der Moduleinstellungen.

Auf einer einzelnen Website kann ein Websiteadministrator nur freigegebene Module verwenden. Wenn ein benötigtes Modul fehlt, prüfe die netzwerkweiten Berechtigungen.

## Modulgruppen

Die Netzwerkverwaltung dieses Entwicklungsstands enthält 32 einzeln verwaltbare Module. Die Verfügbarkeit und der Aktivierungsstatus können je nach Installation abweichen.

| Gruppe | Module |
| --- | --- |
| **Admin-Bereich** | Admin-Leiste, Admin-Fußzeile, Admin-Menü, Admin-Nachricht, Farbschemata, Benutzerdefinierte CSS, Hilfeinhalt, Customizer |
| **Widgets** | Dashboard-Widgets, Dashboard-Feeds, Meta-Widget |
| **Frontend** | Anmeldebildschirm anpassen, Benutzerregistrierung, DB-Fehlerseite, Webseiten-Statusseiten, Header-Inhalt, Fußzeileninhalt, Cookie-Hinweis, Autorenbox, Blog-Beschreibung zur Blog-Erstellung, Dokument |
| **E-Mails** | E-Mail-Absender, E-Mail-Vorlage, Multisite-Registrierungs-E-Mails, SMTP, E-Mail-Protokolle |
| **Dienstprogramme** | Bilder, Seiten Generator, Textersetzung, Webseiten-Modus, Kommentarsteuerung, Tracking-Codes |

Die Import- und Exportfunktionen erscheinen zusätzlich auf der Übersicht. Sie sind separate Werkzeuge und werden nicht in die Zahl der 32 Module oder in die Sammelauswahl eingerechnet.

## Einstellungen verwenden

Öffne ein Modul über den Bearbeitungsstift auf der Übersicht oder über seine Modulgruppe. Passe die gewünschten Felder an und klicke auf **Änderungen speichern**. Viele Module ordnen ihre Optionen in Bereichen oder Akkordeons, zum Beispiel **Inhalt**, **Design**, **Farben** und **Benutzerdefinierte CSS**.

**Kopiere Einstellungen** überträgt ausgewählte Einstellungsbereiche; kontrolliere vor dem Bestätigen Quelle, Ziel und ausgewählte Bereiche. **Zurücksetzen** setzt den jeweiligen Bereich zurück und sollte nur bewusst verwendet werden.

### Frontend

Die Frontend-Gruppe umfasst unter anderem die Gestaltung des Anmeldebildschirms, Registrierungsoptionen, Fehler- und Statusseiten, Inhalte in Kopf- und Fußzeilen, den Cookie-Hinweis sowie Autorenboxen. Beim Anmeldebildschirm kannst Du beispielsweise eine Vorlage, Sprache, Logo, Hintergrund und Meldungen konfigurieren.

![Frontend-Module und Anmeldebildschirm-Einstellungen](./bilder/02-frontend.png)

### Dienstprogramme

Die Dienstprogramme bündeln Werkzeuge wie Bilder, Textersetzung und Kommentarsteuerung sowie Webseiten-Modus und Tracking-Codes. Der Webseiten-Modus bietet **Online**, **Demnächst** und **Wartung**. In Multisite-Netzwerken kannst Du – abhängig vom Modul – festlegen, ob die Einstellung für alle oder nur ausgewählte Websites gilt.

Prüfe vor dem Aktivieren eines Wartungs- oder Vorschauzustands die Ziel-Websites. Tracking-Codes wirken auf die Website und sollten nur mit den vorgesehenen Codes und Berechtigungen hinterlegt werden.

![Dienstprogramme mit Webseiten-Modus und Tracking-Codes](./bilder/03-dienstprogramme.png)

## Weitere Dokumentation

- [Entwicklerdokumentation](./ENTWICKLUNG.md)
- [Development guide (English)](./DEVELOPMENT.md)

## Netzwerkübersicht und aktueller Prüfstand

Die Netzwerkübersicht zeigt die Modulgruppen und den jeweiligen Aktivierungsstatus. Beim Erstellen dieser Dokumentation waren 27 von 32 Modulen netzwerkweit aktiv. Dashboard-Feeds, Meta-Widget, E-Mail-Absender, Header-Inhalt und Fußzeileninhalt waren deaktiviert. Dieser Status ist nur eine Momentaufnahme und kann sich ändern.

![Netzwerkweite Modulübersicht](./bilder/04-netzwerk-uebersicht.png)

## Hinweise

- **Aktivieren/Deaktivieren** ändert den Modulstatus; **Änderungen speichern** speichert die Einstellungen des geöffneten Moduls.
- Netzwerkweite Änderungen können mehrere Websites betreffen. Prüfe deshalb den Netzwerk- oder Website-Kontext, bevor Du speicherst.
- Die Screenshots stammen aus der lokalen Entwicklerumgebung und zeigen Beispielkonfigurationen. Sie enthalten keine Zugangsdaten.
- Chatfenster und ein unabhängiger Administrationshinweis wurden nur für die Screenshots ausgeblendet; ihre Plugin-Einstellungen wurden nicht verändert.
