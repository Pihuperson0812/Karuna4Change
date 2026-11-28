# Karuna Foundation website

## Put it online (GitHub Pages)
1. Create a GitHub account (owner's, or yours for now) and a new public repository named `karuna-site`.
2. Click Add file, then Upload files, drag in everything in this folder, and click Commit.
3. Settings, then Pages, then Source: "Deploy from a branch", branch `main`, folder `/ (root)`, Save.
4. After a minute the site is live at `username.github.io/karuna-site`.

## Turn on the questions feature (free Firebase)
1. Go to console.firebase.google.com with the OWNER's Google account. Create a project.
2. Build, then Firestore Database, then Create database (production mode).
3. Build, then Authentication, then Get started, then enable Email/Password, then Users, then Add user. Email: the `adminEmail` value in `firebase-config.js` (it can be made up, it never receives mail). Password: the long owner password.
4. Firestore, then Rules, paste the block below, and Publish.
5. Project settings, then "Your apps", then the web icon, register an app, and copy the config into `firebase-config.js` (edit the file on GitHub with the pencil icon).
6. Authentication, then Settings, then Authorized domains, then add `username.github.io`.
7. The owner answers questions at `/admin.html`.

```
rules_version = '2';
service cloud.firestore { match /databases/{db}/documents {
  match /questions/{id} {
    allow read: if true;
    allow create: if request.resource.data.status == 'pending' && request.resource.data.question.size() < 300 && !('answer' in request.resource.data);
    allow update, delete: if request.auth != null;
  } } }
```

## Edit later
- People: `members.html`. Name, links, tagline: `site.js`. Colors: top of `style.css`.
