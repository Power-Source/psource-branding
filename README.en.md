<div align="center">

<img src="./assets/images/happy1@2x.png" alt="Nerdy Mac Nerd, the PSOURCE Toolkit mascot" width="112">

# PSOURCE Toolkit

**Your brand. Your dashboard. Your ClassicPress.**

A white-label and branding toolkit for login pages, administration, emails, and multisite networks.

<a href="./HANDBUCH/HANDBUCH.md">Read the detailed user manual (German)</a>

</div>

[Deutsch](README.md) | **English**

[![Version](https://img.shields.io/badge/Version-1.0.6-2271b1?style=flat-square)](readme.txt)
![PHP](https://img.shields.io/badge/PHP-8.0%2B-777bb4?style=flat-square&logo=php&logoColor=white)
![WordPress](https://img.shields.io/badge/WordPress-up%20to%207.1.0-21759b?style=flat-square&logo=wordpress&logoColor=white)
![ClassicPress](https://img.shields.io/badge/ClassicPress-2.7.0-03768e?style=flat-square)
[![License](https://img.shields.io/badge/License-GPL--2.0--or--later-2ea44f?style=flat-square)](https://www.gnu.org/licenses/gpl-2.0.html)

---

## An experience that reflects your brand

From the first login to system emails, PSOURCE Toolkit helps you create a consistent experience across your website or network. Customize logos, colors, menus, and content without modifying your installation's core files.

The plugin is designed for website owners, agencies, and multisite administrators who want to offer their users a tailored administration interface.

> In the dashboard, you will find the plugin under **CP Toolkit**. In the source code, you will also encounter the names `PSToolkit` and `psource-branding`.

## A look inside the toolkit

These screenshots highlight the main administration areas. The interface shown is in German. Select an image to open the full-size view.

<table>
<tr>
<td width="50%" valign="top">
<a href="./assets/images/showcase/overview.jpg"><img src="./assets/images/showcase/overview.jpg" alt="Dashboard overview with frequently used modules" width="440"></a>
<p><strong>Everything at a glance</strong><br><sub>Frequently used modules and quick access to settings.</sub></p>
</td>
<td width="50%" valign="top">
<a href="./assets/images/showcase/site-mode.jpg"><img src="./assets/images/showcase/site-mode.jpg" alt="Website mode settings" width="440"></a>
<p><strong>Design status pages</strong><br><sub>Configure online, coming-soon, and maintenance modes in one place.</sub></p>
</td>
</tr>
<tr>
<td width="50%" valign="top">
<a href="./assets/images/showcase/network.jpg"><img src="./assets/images/showcase/network.jpg" alt="Network-wide module overview" width="440"></a>
<p><strong>Manage multisite</strong><br><sub>Review modules and settings across the network.</sub></p>
</td>
<td width="50%" valign="top">
<a href="./assets/images/showcase/module-manager.jpg"><img src="./assets/images/showcase/module-manager.jpg" alt="Dialog for managing modules in bulk" width="440"></a>
<p><strong>Manage modules in bulk</strong><br><sub>Activate or deactivate multiple features in one step.</sub></p>
</td>
</tr>
</table>

## Features

The toolkit includes more than 30 modules. Available options depend on factors such as your installation type and assigned permissions.

| Area | Capabilities |
| --- | --- |
| **Login & registration** | Customize the login screen, adjust images and colors, and configure registration features. |
| **Administration** | Customize the admin bar, menus, footer, color schemes, help content, and custom CSS rules. |
| **Dashboard & widgets** | Configure dashboard widgets, add custom feeds, and align the Meta widget with your branding. |
| **Emails** | Customize sender details and HTML templates, configure SMTP, and use email logs. |
| **Frontend** | Configure header and footer content, a cookie notice, an author box, and status pages. |
| **Maintenance & tools** | Manage maintenance and coming-soon modes, text replacement, comment controls, and tracking codes. |
| **Multisite & settings** | Manage network defaults and override permissions, and import or export configurations. |

The complete module definitions are available in [`etc/config.php`](./etc/config.php).

## Requirements

- **PHP 8.0 or newer**
- A **ClassicPress or WordPress installation**
- Administrative permissions; appropriate multisite permissions for network-wide settings

The plugin metadata lists WordPress **4.6** as the minimum version and **7.1** as the last tested version. These details do not confirm that every combination of CMS, PHP, and third-party software versions has been tested. Try updates in a staging environment first.

**Node.js and npm are only required for development and testing**, not for running the plugin.

## Installation

1. Download a suitable package from [Releases](https://github.com/Power-Source/psource-branding/releases), or copy the repository contents into:

   ```text
   wp-content/plugins/psource-branding/
   ```

2. Activate **PSOURCE Toolkit** in the plugin administration screen.
3. If needed, activate the plugin network-wide for your multisite installation.
4. Open **CP Toolkit** and configure the modules you want to use.

The JavaScript libraries used at runtime are included in the repository. You do not need to run `npm install` on your web server.

### Your first branding setup

1. **Back up:** Create a backup and, where possible, start on a test installation.
2. **Design:** Begin with the login page, logo, color scheme, and admin footer.
3. **Organize:** Tailor admin menus and dashboard content to your users' tasks.
4. **Communicate:** Configure the sender, email template, and SMTP if needed. Check delivery with a test email.
5. **Review:** Test the interface using the actual user roles you support and on mobile devices.
6. **Reuse:** Export your configuration for other installations.

> **Multisite tip:** Set your network defaults first, then decide which settings individual sites may override.

## Development documentation

Contributor setup, tests, builds, and bundled-library maintenance are covered in the [development guide](./HANDBUCH/DEVELOPMENT.md).

## Support and contributing

- **Report a bug:** [GitHub Issues](https://github.com/Power-Source/psource-branding/issues)
- **Propose changes:** [Pull Requests](https://github.com/Power-Source/psource-branding/pulls)
- **More projects:** [Power-Source on GitHub](https://github.com/Power-Source)
- **Plugin documentation:** [PSOURCE Toolkit](https://psource.eimen.net/wiki/psource-toolkit-dokumentation/)

For a useful bug report, include your plugin, CMS, and PHP versions, the affected modules, any relevant multisite context, and reproducible steps. Remove credentials and personal information from logs and screenshots.

## License

The PHP plugin header and plugin readme declare **GNU GPL Version 2**. Bundled third-party libraries are subject to their respective license notices, such as the [DOMPurify license](./external/dompurify/LICENSE).

Note for contributors: the `license` field in [`package.json`](./package.json) currently specifies `ISC`, which differs from the PHP plugin's license declaration.

---

<div align="center">

**PSOURCE Toolkit** · Developed by [PSOURCE](https://github.com/Power-Source)

A tailored experience starts long before the frontend.

</div>
