<div align="center">

<img src="./assets/images/happy1@2x.png" alt="Nerdy Mac Nerd, das PSOURCE-Toolkit-Maskottchen" width="112">

# PSOURCE Toolkit

**Deine Marke. Dein Dashboard. Dein ClassicPress.**

White-Label- und Branding-Toolkit für Anmeldeseiten, Administration, E-Mails und Multisite-Netzwerke.

<a href="./HANDBUCH/HANDBUCH.md">Zum ausführlichen Benutzerhandbuch</a>

</div>

**Deutsch** | [English](README.en.md)

[![Version](https://img.shields.io/badge/Version-1.0.6-2271b1?style=flat-square)](readme.txt)
![PHP](https://img.shields.io/badge/PHP-8.0%2B-777bb4?style=flat-square&logo=php&logoColor=white)
![WordPress](https://img.shields.io/badge/WordPress-bis%207.1.0-21759b?style=flat-square&logo=wordpress&logoColor=white)
![ClassicPress](https://img.shields.io/badge/ClassicPress-2.7.0-03768e?style=flat-square)
[![Lizenz](https://img.shields.io/badge/Lizenz-GPL--2.0--or--later-2ea44f?style=flat-square)](https://www.gnu.org/licenses/gpl-2.0.html)

---

## Ein Auftritt, der zu Dir passt

Vom ersten Login bis zur System-E-Mail: PSOURCE Toolkit hilft Dir, eine konsistente Oberfläche für Deine Webseite oder Dein Netzwerk zu gestalten. Passe Logos, Farben, Menüs und Inhalte an, ohne dafür die Core-Dateien Deiner Installation zu verändern.

Das Plugin richtet sich an Webseitenbetreiber, Agenturen und Multisite-Administratoren, die ihren Nutzern eine individuell gestaltete Verwaltungsoberfläche anbieten möchten.

> Im Dashboard findest Du das Plugin unter **CP Toolkit**. Im Quellcode begegnen Dir außerdem die Bezeichnungen `PSToolkit` und `psource-branding`.

## Einblicke in das Toolkit

Die Screenshots zeigen die wichtigsten Bereiche der Administration. Wähle ein Bild aus, um den Ausschnitt in voller Größe zu öffnen.

<table>
<tr>
<td width="50%" valign="top">
<a href="./assets/images/showcase/overview.jpg"><img src="./assets/images/showcase/overview.jpg" alt="Dashboard-Übersicht mit häufig genutzten Modulen" width="440"></a>
<p><strong>Alles im Blick</strong><br><sub>Häufig genutzte Module und schneller Zugriff auf Einstellungen.</sub></p>
</td>
<td width="50%" valign="top">
<a href="./assets/images/showcase/site-mode.jpg"><img src="./assets/images/showcase/site-mode.jpg" alt="Einstellungen für den Webseiten-Modus" width="440"></a>
<p><strong>Statusseiten gestalten</strong><br><sub>Online-, Demnächst- und Wartungsmodus zentral konfigurieren.</sub></p>
</td>
</tr>
<tr>
<td width="50%" valign="top">
<a href="./assets/images/showcase/network.jpg"><img src="./assets/images/showcase/network.jpg" alt="Netzwerkweite Modulübersicht" width="440"></a>
<p><strong>Multisite verwalten</strong><br><sub>Module und Einstellungen im Netzwerk strukturiert überblicken.</sub></p>
</td>
<td width="50%" valign="top">
<a href="./assets/images/showcase/module-manager.jpg"><img src="./assets/images/showcase/module-manager.jpg" alt="Dialog zur gebündelten Verwaltung von Modulen" width="440"></a>
<p><strong>Module gesammelt verwalten</strong><br><sub>Mehrere Funktionen in einem Schritt aktivieren oder deaktivieren.</sub></p>
</td>
</tr>
</table>

## Funktionen

Das Toolkit bündelt mehr als 30 Module. Welche Optionen verfügbar sind, hängt unter anderem vom Installationstyp und den vergebenen Berechtigungen ab.

| Bereich | Möglichkeiten |
| --- | --- |
| **Login & Registrierung** | Anmeldebildschirm gestalten, Bilder und Farben anpassen sowie Registrierungsfunktionen konfigurieren. |
| **Admin-Bereich** | Admin-Leiste, Menüs, Fußzeile, Farbschemata, Hilfeinhalte und eigene CSS-Regeln anpassen. |
| **Dashboard & Widgets** | Dashboard-Widgets konfigurieren, eigene Feeds einbinden und das Meta-Widget an das Branding anpassen. |
| **E-Mails** | Absenderangaben und HTML-Vorlagen gestalten, SMTP einrichten und E-Mail-Protokolle nutzen. |
| **Frontend** | Header- und Fußzeileninhalte, Cookie-Hinweis, Autorenbox und Statusseiten konfigurieren. |
| **Wartung & Werkzeuge** | Wartungs- und Coming-soon-Modus, Textersetzung, Kommentarsteuerung und Tracking-Codes verwalten. |
| **Multisite & Einstellungen** | Netzwerkvorgaben und Überschreibungsrechte steuern sowie Konfigurationen importieren und exportieren. |

> **Bedienungsanleitung:** Das [ausführliche PSOURCE Toolkit Benutzerhandbuch](./HANDBUCH/HANDBUCH.md) beschreibt die Einrichtung, alle Module, Multisite-Rechte und typische Arbeitsabläufe Schritt für Schritt.

Die vollständige Moduldefinition findest Du in [`etc/config.php`](./etc/config.php).

## Voraussetzungen

- **PHP 8.0 oder neuer**
- Eine **ClassicPress- oder WordPress-Installation**
- Administrative Berechtigungen; für netzwerkweite Einstellungen entsprechende Multisite-Rechte

Die Plugin-Metadaten nennen WordPress **4.6** als Mindestversion und **7.1** als zuletzt getestete Version. Diese Angaben sind keine Bestätigung, dass jede Kombination aus CMS-, PHP- und Drittanbieter-Version getestet wurde. Prüfe Updates zunächst in einer Staging-Umgebung.

**Node.js und npm sind nur für Entwicklung und Tests erforderlich**, nicht für den normalen Plugin-Betrieb.

## Installation

1. Lade ein passendes Paket aus den [Releases](https://github.com/Power-Source/psource-branding/releases) herunter oder kopiere den Repository-Inhalt in:

   ```text
   wp-content/plugins/psource-branding/
   ```

2. Aktiviere **PSOURCE Toolkit** in der Plugin-Verwaltung.
3. Aktiviere das Plugin bei Bedarf netzwerkweit für Deine Multisite-Installation.
4. Öffne **CP Toolkit** und richte die gewünschten Module ein.

Mit dem [PSOURCE Manager](https://github.com/Power-Source/ps-update-manager) kannst Du Plugins des PSOURCE-Ökosystems zentral installieren, verwalten und aktualisieren.

Die für den Betrieb eingebundenen JavaScript-Bibliotheken liegen im Repository. Auf dem Webserver ist dafür kein `npm install` notwendig.

### Dein erster Branding-Durchlauf

1. **Sichern:** Erstelle ein Backup und arbeite nach Möglichkeit zunächst auf einer Testinstallation.
2. **Gestalten:** Beginne mit Anmeldeseite, Logo, Farbschema und Admin-Fußzeile.
3. **Strukturieren:** Passe Admin-Menüs und Dashboard-Inhalte an die Aufgaben Deiner Nutzer an.
4. **Kommunizieren:** Konfiguriere Absender, E-Mail-Vorlage und gegebenenfalls SMTP. Prüfe den Versand mit einer Test-E-Mail.
5. **Überprüfen:** Teste die Oberfläche mit den tatsächlich verwendeten Benutzerrollen und auf mobilen Geräten.
6. **Wiederverwenden:** Exportiere Deine Konfiguration für weitere Installationen.

> **Multisite-Tipp:** Lege zuerst die Netzwerkvorgaben fest und entscheide anschließend, welche Einstellungen auf Unterseiten überschrieben werden dürfen.

## Entwicklerdokumentation

Hinweise zu Entwicklungsumgebung, Tests, Builds und eingebundenen Bibliotheken findest Du in der [Entwicklerdokumentation](./HANDBUCH/ENTWICKLUNG.md).

## Support und Mitmachen

- **Fehler melden:** [GitHub Issues](https://github.com/Power-Source/psource-branding/issues)
- **Änderungen vorschlagen:** [Pull Requests](https://github.com/Power-Source/psource-branding/pulls)
- **Weitere Projekte:** [Power-Source auf GitHub](https://github.com/Power-Source)
- **Plugin-Dokumentation:** [PSOURCE Toolkit](https://psource.eimen.net/wiki/psource-toolkit-dokumentation/)

Für einen hilfreichen Fehlerbericht nenne Deine Plugin-, CMS- und PHP-Version, die betroffenen Module, gegebenenfalls den Multisite-Kontext und nachvollziehbare Schritte zur Reproduktion. Entferne Zugangsdaten und personenbezogene Informationen aus Logs und Screenshots.

## PSOURCE unterstützen

Du möchtest die Weiterentwicklung und Pflege der PSOURCE-Plugins unterstützen? Auf der [PSOURCE-Unterstützungsseite](https://psource.eimen.net/spendenaktionen/psource-unterstuetzen/) findest Du die Möglichkeiten.

## Lizenz

Der PHP-Plugin-Header und die Plugin-Readme deklarieren **GNU GPL Version 2**. Für eingebundene Drittanbieter-Bibliotheken gelten die jeweiligen Lizenzhinweise, beispielsweise die [DOMPurify-Lizenz](./external/dompurify/LICENSE).

Hinweis für Mitwirkende: Das Feld `license` in [`package.json`](./package.json) nennt derzeit abweichend `ISC`; es ist nicht die Lizenzangabe des PHP-Plugins.

---

<div align="center">

**PSOURCE Toolkit** · Entwickelt von [PSOURCE](https://github.com/Power-Source)

Eine individuelle Oberfläche beginnt nicht erst im Frontend.

</div>
