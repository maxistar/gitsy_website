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

- Git conflicts can occur when the same file changes in more than one place. GitSy has no interactive conflict-resolution screen; inspect and resolve conflicts with Git tools when needed.

## Removing a Project

- Select "Delete" from the context menu
- Removing a project from GitSy removes its entry from the app. It does not delete the selected folder or the remote Git repository
- If you want the latest remote changes in the selected folder, synchronize before removing the project

