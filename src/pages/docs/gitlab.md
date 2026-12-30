---
layout: ../../layouts/MarkdownLayout.astro
title: Creating a Private GitLab Repository and Setting Up HTTPS Access
---




## Connect with OAuth

In GitSy, connect GitLab.com and authorize in your browser. GitSy requests `read_api` to list accessible projects and `write_repository` for synchronization; choose a project with write access. If access expires or is revoked, reconnect the same account. Manual HTTPS with a personal token or SSH are alternatives, including for compatible self-hosted servers.

## Creating a Private Repository

1. Go to [GitLab](https://gitlab.com) and sign in to your account
2. Click the "+" button in the top navigation bar and select "New project"
3. Enter your project name and description
4. Select "Private" under "Visibility Level"
5. Click "Create project"

![](/images/gitlab_create_repository.png)

## Setting Up HTTPS Access

1. Generate a Personal Access Token:
   - Click on your profile picture in the top right
   - Go to "Preferences"
   - In the left sidebar, click "Access Tokens"
   - Enter a name for the token (e.g., "HTTPS Access")
   - Select "read_repository" and "write_repository" scopes
   - Click "Create personal access token"
   - Copy the generated token immediately (you won't be able to see it again)

![](/images/gitlab_create_token_properties.png)

2. Using the token for HTTPS access:
   - When cloning or pushing to your repository, use this format:

   `https://gitlab.com/YOUR_USERNAME/YOUR_PROJECT.git`

![](/images/gitlab_test_notes.png)


   - Replace:
     - `YOUR_USERNAME` with your GitLab username     
     - `YOUR_PROJECT` with your project name

![](/images/gitlab_use_credentials.png)

## Important Notes

- Keep your Personal Access Token secure and never share it
- The token has access to your repositories based on the scopes you selected
- You can revoke tokens at any time in your GitLab settings if needed
- Consider using a password manager to store your token securely
- GitLab tokens expire after 1 year by default

## Example Commands

- Clone a repository:

```bash
git clone https://gitlab.com/YOUR_USERNAME/YOUR_PROJECT.git
```

- Push to a repository:

```bash
git push https://gitlab.com/YOUR_USERNAME/YOUR_PROJECT.git
```
