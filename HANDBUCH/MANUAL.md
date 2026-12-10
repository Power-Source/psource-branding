[Deutsch](./HANDBUCH.md) | **English**

# PSOURCE Toolkit – User Manual

This manual explains how to use PSOURCE Toolkit in ClassicPress and WordPress. It is intended for network administrators, site administrators, and people responsible for an installation's branding or outgoing email.

Available modules and settings depend on the installed version, whether the installation is a single site or a network, and the permissions assigned to the user. The screenshots are snapshots from the local development environment; displayed statuses may change. The interface shown in the screenshots is in German.

## Contents

1. [Before you start](#1-before-you-start)
2. [Understanding the interface](#2-understanding-the-interface)
3. [Common workflows](#3-common-workflows)
4. [Modules by area](#4-modules-by-area)
5. [Additional network tools](#5-additional-network-tools)
6. [Recommended setup workflows](#6-recommended-setup-workflows)
7. [Troubleshooting](#7-troubleshooting)
8. [Final and security checklist](#8-final-and-security-checklist)

## 1. Before you start

### Requirements

- PSOURCE Toolkit must be installed and activated.
- Network-wide settings require network administrator permissions.
- Site administrators see only enabled modules and can override network settings only when explicitly allowed.
- Back up the installation before making major changes. A test installation is especially useful when changing login, menu, maintenance, or email features.

### Network or individual site?

First check which administration area you are using. Network administration changes defaults for the entire network; site administration applies only to the selected site.

| Administration area | Typical tasks |
| --- | --- |
| **Network Admin → CP Toolkit** | Enable modules network-wide, set network defaults, and manage permissions and overrides |
| **Site Admin → CP Toolkit** | Configure enabled modules for one site and, if permitted, save settings that differ from network defaults |

A module can be active network-wide without having its settings configured appropriately. Conversely, saving settings does not activate a module.

## 2. Understanding the interface

### Overview and module groups

Open **CP Toolkit → Overview**. It shows the modules active in the current context, search, frequently used modules, and the groups **Administration**, **Widgets**, **Emails**, **Frontend**, and **Utilities**.

![Single-site overview](./bilder/01-uebersicht.png)

The active-module count applies to the current context. Network and site overviews may therefore show different counts.

### Module status and settings

- **Activate/Deactivate** turns a module's functionality on or off.
- **Save changes** saves the settings of the open module.
- **Copy settings** transfers selected settings to another destination.
- **Reset** restores the current settings section to its defaults. Read the confirmation dialog before proceeding.
- Bulk management changes the status of several modules at once. It does not configure those modules.

### Opening a module

1. Select the appropriate group on the overview or use module search.
2. Click the module name or its edit icon.
3. Check whether the page shows network or site settings.
4. Change only the required fields and click **Save changes**.
5. Check the result where it should appear: in administration, on the website, or in an email that has actually been sent.

## 3. Common workflows

### Activating one module

1. Open **CP Toolkit → Overview** in the appropriate administration area.
2. Open the module group and select the module.
3. Click **Activate** if the module is disabled.
4. Open its settings, save them, and check the result using an appropriate user role.

If the module is missing from site administration, it may not be enabled network-wide or may not be available to site administrators.

### Managing multiple modules across the network

1. Open **Network Admin → CP Toolkit → Overview**.
2. Click **Manage all modules**.
3. Select the checkboxes for the modules you want. The **All** group checkbox selects or clears an entire group; a mixed selection is shown as an indeterminate state.
4. Review the selection across all groups. The list can be scrolled inside the dialog.
5. Click **Save changes** at the bottom of the dialog. **Cancel** closes the dialog without applying the selection.
6. Open each newly activated module and configure it.

![Bulk management of module status](./bilder/05-module-verwalten.png)

Bulk management applies network-wide and may change functionality on multiple sites. Review the selection carefully before saving.

### Granting site administrators access

1. In network administration, open **CP Toolkit → Settings → Permissions**.
2. Choose which user roles or individual users may access Toolkit settings.
3. Under the site controls, select which network defaults site administrators may override.
4. Save the settings.
5. Sign in with an affected site account and check which modules and options are actually visible.

Modules intended to be network-wide or limited to the main site cannot necessarily be overridden by site administrators.

### Copying settings

1. Open the module whose configuration you want to use as a template.
2. Click **Copy settings**.
3. Choose the source, destination, and settings sections to transfer.
4. Review the selection before confirming the copy.
5. Open the destination and check the result. Images and URLs may need to be reviewed for the destination installation.

### Exporting configuration

1. Open **CP Toolkit → Settings → Export**.
2. Decide whether to include debug information. It may contain details about the site, themes, and installed plugins.
3. Click **Export** and store the generated JSON file securely.
4. Before sharing it, check the file for confidential or personal information. Email and SMTP settings may also be included.

### Importing configuration

1. Back up the destination installation, then open **CP Toolkit → Settings → Import**.
2. Select a valid JSON file from a trusted export.
3. Review the module selection. Importing can activate modules and overwrite their saved settings.
4. Confirm the import only when the destination site, modules, and effects are clear.
5. Afterwards, check logos, backgrounds, email delivery, tracking codes, and network-related settings in particular.

Do not import an unknown configuration file. Store backups and export files outside publicly accessible directories.

### Resetting settings or deleting data

The Reset button inside a module affects the settings section shown there. **CP Toolkit → Settings** also provides options to reset Toolkit settings and delete stored site data.

Deleting data or resetting the entire configuration may not be reversible. Back up first and read the complete confirmation dialog.

## 4. Modules by area

The following 32 modules make up the groups in bulk management. Availability depends on the installation and network defaults. Individual settings may vary by version.

### Administration

#### Admin bar

Changes the administration bar logo and menu items. Existing items can be hidden or reordered, and custom links can be added. Keep account, logout, and important administration routes accessible, and test the bar with affected roles.

#### Admin footer

Displays custom text at the bottom of administration pages. Keep the message brief and relevant to the administrators who will see it; check links and appearance in different administration areas.

#### Admin menu

Customizes the administration menu for user roles or individual users. Before hiding a menu item, make sure the affected role can still reach the functions it needs; test changes with a test account.

#### Admin notice

Displays a custom message on administration pages. Use it for a brief maintenance or support notice, for example, and check readability and audience after saving.

#### Color schemes

Controls which administration color schemes users can select, which scheme is the default, and whether a scheme is enforced. An enforced scheme overrides individual choices; check contrast and readability.

#### Custom CSS

Adds CSS to the administration area. Network CSS may affect multiple sites. Prefer narrowly scoped selectors, avoid changing security-sensitive controls, and check the result at different screen sizes and user roles.

#### Help content

Changes existing help content and adds help topics or a help sidebar. Check the help text on every page where it should appear.

#### Customizer

Enables additional network-level CSS customization through the sites' theme customization tool. The module is network-related, so decide which administrators may add their own CSS there.

### Widgets

#### Dashboard widgets

Removes unwanted default widgets, customizes the dashboard welcome message, or adds custom text widgets. Test the dashboard for all relevant roles; some widgets are visible only to users with specific permissions.

#### Dashboard feeds

Replaces dashboard feeds with the intended custom feeds. Use reachable, trusted feed URLs and check that the content is appropriate for dashboard users.

#### Meta widget

Customizes the ClassicPress Meta widget to match the site branding, including its site link. Activate the module, then check the widget in the active theme and on the public site.

### Emails

#### Email sender

Sets the default sender name and address for outgoing ClassicPress email. Use a valid address on your own domain and send a test message.

#### Email template

Wraps outgoing email in one of the supplied or a custom HTML template. Check the logo, colors, links, plain-text rendering, and mobile readability across several email types.

#### Multisite registration emails

Customizes emails for new users, new sites, and welcome messages in a multisite network. Test the entire registration and activation workflow, not only the text preview.

#### SMTP

Routes outgoing email through a configured SMTP server. Enter server details according to the mail provider's instructions, protect credentials, and check delivery, logs, and spam classification using test addresses.

#### Email logs

Shows information about sent email, such as recipients and delivery history, and allows the log to be exported. Use logs for troubleshooting and consider retention, access, and privacy.

### Frontend

#### Customize login screen

Designs the login screen with templates and sections for language, logo and background, messages, form, error messages, links, colors, and CSS.

![Login screen settings](./bilder/02-frontend.png)

Start with a template, then adjust the logo and background, and only afterwards change colors and CSS. Test login, error messages, and logout in a private browser window so a faulty design does not block access.

#### User registration

Configures registration and can restrict user or blog signups using signup codes. Since this setting is managed network-wide, test registration with a new test account and avoid changing several access restrictions at once.

#### Database error page

Provides a custom page for when ClassicPress cannot connect to the database. The error cannot be reliably simulated by saving settings; review the design and content in advance and document how to restore the default message.

#### Website status pages

Creates custom pages for deleted, inactive, archived, or spam-marked sites in a network. Check each status and make sure the message does not reveal confidential internal information to visitors.

#### Header content

Adds content to the header of network websites. Changes may appear on many sites. Use only reviewed content or code and check the output in the source and on several sites.

#### Footer content

Adds content to site footers, such as embeds or legal notices. Avoid duplicate scripts and test that the theme renders the expected footer.

#### Cookie notice

Displays a cookie notice to visitors. Match the text, display, and behavior to the cookies actually used and the site's privacy requirements; a notice alone does not replace legal review or technical consent management.

#### Author box

Displays information such as the author name, Gravatar, biography, and social profiles at the end of posts. Check the output with different authors and post formats.

#### Blog description during site creation

Adds a tagline field to multisite blog registration. The module is network-related; check the registration form and saved description using a test blog.

#### Document

Changes the default display of entries. Check the output with a test post and on the public site before applying the setting for all users.

### Utilities

#### Images

Sets a favicon and can adjust image-size limits for user roles. Raising a Toolkit limit does not override lower web-server or PHP limits, so also check the actual upload size.

#### Page generator

Changes the generator information and generator link for ClassicPress. Removing or changing this information does not replace regular updates or other security measures.

#### Text replacement

Replaces text in administration and/or on the public site. Start with one easy-to-check replacement and review all affected pages to avoid unintended matches.

#### Website mode

Switches between **Online**, **Coming soon**, and **Maintenance**, and can apply the mode to all or selected sites in a network.

![Website mode and related design sections](./bilder/03-dienstprogramme.png)

First configure the content and appearance of the information page. Then choose the mode and, in a network, the target sites. Check the public view as a logged-out visitor and restore **Online** when the work is complete.

#### Comment control

Disables comments for posts, pages, or the whole site; additional rules may use IP addresses. Review the selection by content type and remember that disabling comments does not automatically delete existing comments.

#### Tracking codes

Adds tracking code to designated locations such as the header or end of the page, and can control its use based on conditions. Use only code from the intended provider, avoid duplicate insertion, and consider consent and privacy requirements.

## 5. Additional network tools

The following tools appear under **CP Toolkit → Settings**. They are separate from the 32 modules in bulk management.

### Permissions

Controls which roles or individual users may change Toolkit settings and which network defaults sites may override. Grant only the permissions needed and test them with an account of each relevant role.

### Accessibility

Enables the accessibility improvements available in the plugin. Afterwards, test keyboard operation and sufficient contrast; enabling this feature is not a complete accessibility audit.

### Data and uninstall

Controls whether settings and log data are retained when the plugin is uninstalled. The network also has a tool for deleting Toolkit data on subsites. This deletion is extensive; back up first and review the action carefully.

### Import and export

Creates JSON backups and restores selected modules from them. Export files are configuration data and may contain sensitive information; handle them like credentials and review them before sharing.

## 6. Recommended setup workflows

### Setting up a network and enabling subsites

1. Export the initial configuration and create a backup.
2. Enable only the required modules in network administration.
3. Configure network defaults for the logo, administration, email, and site design.
4. Open **Settings → Permissions** and grant only specific override permissions.
5. Sign in with a site test account and check both the available modules and the public result.

### Setting up branding and the login screen

1. Decide on the logo, colors, support address, and preferred language.
2. Open **Frontend → Customize login screen** and choose a template.
3. Adjust the logo, background, and messages; change form colors only after checking the preview.
4. Save and test a successful login, an incorrect login attempt, and logout.
5. Check the page on mobile devices and with keyboard navigation.

### Enabling maintenance for selected sites

1. In network administration, open **Utilities → Website mode**.
2. Customize the information page and its appearance.
3. Select **Selected sites** and add only the intended targets.
4. Enable **Maintenance** or **Coming soon** and test the public view without an administrator account.
5. Remove the target sites or restore **Online** when maintenance is complete.

### Setting up email delivery

1. Under **Email sender**, set a valid name and sender address.
2. If required, enter the provider's credentials under **SMTP**.
3. Customize the appearance under **Email template**.
4. Send test messages from more than one workflow, such as registration and password reset.
5. Check delivery, appearance, spam folders, and **Email logs**.

## 7. Troubleshooting

| Symptom | Check |
| --- | --- |
| A module is missing on a subsite | Is it active network-wide? Is it enabled under **Settings → Permissions**? Is it restricted to the network or main site? |
| A change does not appear | Did you click **Save changes**? Are you in the right network/site context? Check cache, theme, and conflicting plugins. |
| Visitors see the wrong status page | Check the mode, selected target sites, activation, and the view as a logged-out visitor. |
| Emails are not delivered | Check the sender address, SMTP settings, provider restrictions, and email logs. Send a new test message. |
| Logo or background is missing | Check that the image exists on the destination installation and its URL is reachable. After importing, you may need to select the media again. |
| CSS has no effect or breaks the page | Check whether it is admin or frontend CSS, whether the selector matches the active theme, and whether there is a syntax error. Temporarily remove only the most recent rule. |
| Import is rejected | Check the JSON file, plugin compatibility, file size, and whether it contains Toolkit modules. Do not start with an unknown or incomplete file. |
| Access is lost after a menu change | Sign in with a network administrator account and restore the required menu item. Do not hide logout or recovery routes. |

For a bug report, note the module, administration area, user role, and exact reproduction steps. Remove passwords, email addresses, private URLs, and other confidential information from screenshots and logs.

## 8. Final and security checklist

- [ ] Check the network or site context before each change.
- [ ] Create a backup or export before major work.
- [ ] Enable only the modules that are needed.
- [ ] Save settings and check them publicly or with a test account.
- [ ] Limit roles and override permissions to what is necessary.
- [ ] Restore **Online** after maintenance is complete.
- [ ] Treat email, tracking, and import/export data as confidential.
- [ ] Hide chat windows, the chat button, account name, and unrelated administration notices only for documentation screenshots.

## Screenshots

The screenshots come from the local development environment. The network overview showed 27 of 32 network modules active when captured. Chat and administration notices were hidden only for the screenshots; plugin settings and network module status were not changed for the captures.
