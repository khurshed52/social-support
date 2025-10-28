# Social Support App

A web application designed to enhance social support interactions
through intuitive UI components and AI-assisted suggestions.

------------------------------------------------------------------------

## 🚀 Quick Start

Follow the steps below to set up and run the project locally:

### 1️⃣ Install dependencies

``` bash
npm install
```

### 2️⃣ Start the development server

``` bash
npx ng serve --open
```

The app will automatically open in your default browser at
`http://localhost:4200/`.

------------------------------------------------------------------------

## 📸 Screenshots

Personal Information Step\
![Screenshot 1](Image%2017-10-2025%20at%203.41%20PM.jpeg)

Family & Financial Info Step\
![Screenshot 2](Image%2017-10-2025%20at%203.41%20PM%20(1).jpeg)

Situations Step\
![Screenshot 3](Image%2017-10-2025%20at%203.41%20PM%20(2).jpeg)

------------------------------------------------------------------------

## 📌 Project Overview

-   Built with **Angular**
-   UI components powered by **ng-zorro-antd**
-   Multilingual support handled by **ngx-translate**
-   Optional **OpenAI** integration for smart suggestions

------------------------------------------------------------------------

## 💡 AI Suggestions (Optional)

To enable OpenAI-powered features:

1.  Open the file:

        src/environments/environment.ts

2.  Add your **OpenAI API key** under the appropriate variable.

Once added, the AI suggestion module will activate automatically where
supported.

------------------------------------------------------------------------

## 📂 Folder Structure

    src/
     ├── app/
     │   ├── core/
     │   ├── pages/
     │   └── shared/
     ├── assets/
     │   └── i18n/  
     └── environments/

------------------------------------------------------------------------

## 🔧 Scripts

  Command                 Description
  ----------------------- ----------------------------------
  `npm install`           Install project dependencies
  `npx ng serve --open`   Start local dev server
  `ng build`              Build the project for production

------------------------------------------------------------------------

## 🌍 Internationalization

Translation files can be found in:

    /src/assets/i18n/

------------------------------------------------------------------------

## ✅ Requirements

-   Node.js (LTS recommended)
-   Angular CLI (latest recommended)
-   Internet connection if AI features are enabled

------------------------------------------------------------------------