---
layout: ../../layouts/MarkdownLayout.astro
title: Creating a GitHub Repository and Setting Up HTTPS Access
---


## Connect with OAuth

In GitSy, connect GitHub.com and follow the device-code instructions in your browser. Install or configure the GitHub App for the repositories you want to use, then select a repository with write access. If access is revoked or expires, reconnect the same account. Manual HTTPS with a personal token or SSH are alternatives.

## Creating a Repository

1. Go to [GitHub](https://github.com) and sign in to your account
2. Click the "+" icon in the top right corner and select "New repository"
3. In the repository name field, enter your desired repository name
4. Select "Private" under "Repository visibility"
5. Click the "Create repository" button

![](/images/github_create_repository.png)

## Setting Up HTTPS Access

1. Generate a Personal Access Token (PAT):
   - Click on your profile picture in the top right
   - Go to "Settings"
   - In the sidebar, click "Developer settings"
   - Click "Personal access tokens" > "Tokens (classic)"
   - Click "Generate new token (classic)"
   - Give your token a descriptive name
   - Select "repo" scope under "Repository access"
   - Click "Generate token"
   - Copy the generated token immediately (you won't be able to see it again) 

![](/images/github_create_token.png)
![](/images/github_create_token_properties.png)

1. Using the token for HTTPS access:
   - When cloning or pushing to your repository, use this format:
   `
   https://github.com/YOUR_USERNAME/YOUR_REPOSITORY.git
   `

![](/images/github_test_notes.png)

   - Replace:
     - `YOUR_USERNAME` with your GitHub username
     - `YOUR_REPOSITORY` with your repository name

Use your username and project url to access your repository.

Use your personal access token as password for remote access. Please note, do not use your github password for accessing your repository - it will not work!

![](/images/github_use_credentials.png)

## Important Notes

- Keep your Personal Access Token secure and never share it
- The token has full access to your repositories based on the scopes you selected
- You can revoke tokens at any time in your GitHub settings if needed
- Consider using a password manager to store your token securely

