[Deutsch](./README.md) | **English**

# PSOURCE Toolkit – Quick Guide

> This is a compact product and module overview. The detailed, step-by-step user manual is available in [English](./MANUAL.md) and [German](./HANDBUCH.md).

PSOURCE Toolkit brings branding and administration features to ClassicPress websites and networks. Available menus and modules depend on the current site context and assigned permissions. The screenshots show the German-language administration interface.

## Getting started and responsibilities

Open **CP Toolkit → Overview** in the administration area. Network administration provides network-wide settings; on an individual site, you see only the modules enabled for that site. Network administrators manage access under **CP Toolkit → Settings → Permissions**.

The overview shows:

- the number of active modules in the current context,
- module search,
- frequently used modules and their edit links,
- module groups with links to their settings.

![Single-site overview](./bilder/01-uebersicht.png)

This screenshot shows five modules active on this site. The network overview may show a different count.

## Activating and deactivating modules

### Managing several modules at once

1. Open **CP Toolkit → Overview** in network administration.
2. Click **Manage all modules**.
3. Select or clear the checkboxes for the modules you want. **All** selects an entire group; a mixed selection is shown as an indeterminate state.
4. Click **Save changes** to apply the selection. **Cancel** closes the dialog without applying changes.

![Dialog for managing all modules](./bilder/05-module-verwalten.png)

Bulk management changes the network status of modules and may affect functionality on multiple sites.

### Managing one module

1. Open the appropriate module group, such as **Frontend** or **Utilities**.
2. Select the module in the left-hand list.
3. Use **Activate** or **Deactivate** in the module area. Changing a module's status is separate from saving its settings.

On an individual site, a site administrator can use only the modules that have been enabled for that site. If a module is missing, check the network permissions.

## Module groups

The network administration in this development version contains 32 individually manageable modules. Availability and activation status may differ by installation.

| Group | Modules |
| --- | --- |
| **Administration** | Admin bar, admin footer, admin menu, admin notice, color schemes, custom CSS, help content, Customizer |
| **Widgets** | Dashboard widgets, dashboard feeds, Meta widget |
| **Frontend** | Customize login screen, user registration, database error page, website status pages, header content, footer content, cookie notice, author box, blog description during site creation, document |
| **Emails** | Email sender, email template, multisite registration emails, SMTP, email logs |
| **Utilities** | Images, page generator, text replacement, website mode, comment control, tracking codes |

Import and export tools also appear on the overview. They are separate tools and are not included in the count of 32 modules or in bulk selection.

## Working with settings

Open a module using its edit icon on the overview or through its module group. Change the required fields and click **Save changes**. Many modules organize options into sections or accordions, such as **Content**, **Design**, **Colors**, and **Custom CSS**.

**Copy settings** transfers selected settings sections; check the source, destination, and selected sections before confirming. **Reset** restores the current settings section to its defaults and should be used deliberately.

### Frontend

The Frontend group includes login screen design, registration options, error and status pages, header and footer content, cookie notices, and author boxes. For example, the login screen settings let you configure a template, language, logo, background, and messages.

![Frontend modules and login screen settings](./bilder/02-frontend.png)

### Utilities

Utilities include images, text replacement, comment control, website mode, and tracking codes. Website mode offers **Online**, **Coming soon**, and **Maintenance**. In multisite networks, depending on the module, you can apply settings to all sites or selected sites.

Before enabling maintenance or a preview state, check the target sites. Tracking codes affect the site and should be added only with the intended code and permissions.

![Utilities with website mode and tracking codes](./bilder/03-dienstprogramme.png)

## Further documentation

- [German development guide](./ENTWICKLUNG.md)
- [English development guide](./DEVELOPMENT.md)

## Network overview and current snapshot

The network overview shows module groups and their activation status. When this documentation was prepared, 27 of 32 modules were active network-wide. Dashboard feeds, the Meta widget, email sender, header content, and footer content were inactive. This is only a snapshot and may change.

![Network-wide module overview](./bilder/04-netzwerk-uebersicht.png)

## Notes

- **Activate/Deactivate** changes a module's status; **Save changes** saves the settings of the open module.
- Network-wide changes can affect multiple sites. Check whether you are in network or site administration before saving.
- The screenshots come from the local development environment and show example configurations. They contain no credentials.
- Chat windows and an unrelated administration notice were hidden only for the screenshots; their plugin settings were not changed.
