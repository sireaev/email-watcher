# Email watcher

This is a project for catching email from ChatGPT prompt. (https://chatgpt.com)

## Getting Started

### Prerequisites

Make sure you have [Node.js](https://nodejs.org/) (version 18+ or 20+) installed on your machine.

### Setup

1. Open terminal and go to project root folder :

    ```sh
    cd email-watcher
    ```

2. Install the dependencies:

    ```sh
    npm install
    ```

## Development

To start the development server:

```sh
npm run dev
```

This will start the Vite development server and open your default browser.

## Build 

To create a production build:

```sh
npm run build
```

This will generate the build files in the `build` directory.

## Load Extension in Chrome

1. Open Chrome and navigate to `chrome://extensions/`.
2. Enable "Developer mode" using the toggle switch in the top right corner.
3. Click "Load unpacked" and select the `build` directory.

Your React app should now be loaded as a Chrome extension!

## Project Structure

- `public/`: Contains the `manifest.json`.
- `vite.config.ts`: Vite configuration file.
- `tsconfig.json`: TypeScript configuration file.
- `ModalRoot.tsx`: Contains modal interface for issues and history.
- `IssuesContext.tsx`: Uses ContextAPI from React.
- `ContentScript`: Contains all the scripts required to load in the page and watch for submit.
