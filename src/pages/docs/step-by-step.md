---
layout: ../../layouts/MarkdownLayout.astro
title: About Application
---


### Getting Started


![](/images/gitsy_context_menu.jpg)

![](/images/gitsy_create_folder.jpg)

![](/images/gitsy_credentials.jpg)

![](/images/gitsy_delete_project.jpg)

![](/images/gitsy_options_menu.jpg)

![](/images/gitsy_projects_list.jpg)

![](/images/gitsy_use_folder.jpg)

- Install the program
- Create a new project
- Connect GitHub.com or GitLab.com with OAuth, or configure a repository URL with a personal access token or SSH key
- Select an empty folder for synchronization
- Click continue

### Synchronization

- In Settings, choose startup synchronization: never, ask if stale, if stale, or always. For stale modes choose 15 minutes, 1, 6, or 24 hours. By default GitSy asks before synchronizing projects that have not synced for one hour.

- Synchronization can be forced by clicking "Synchronize" from the context menu

- Conflicts must be resolved manually. The program is intended for note synchronization, so it won't be a problem to keep the text you consider more correct.

## Repository Deletion

- Select "Delete" from the context menu
- When deleting, it's important to understand that only the local copy will be deleted, the server copy will remain and you can restore it at any time
- Before deletion, it's recommended to synchronize your local version with the server version

