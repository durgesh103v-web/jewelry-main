# jewellery-erp-desktop

An Electron application with React and TypeScript

## Recommended IDE Setup

- [VSCode](https://code.visualstudio.com/) + [ESLint](https://marketplace.visualstudio.com/items?itemName=dbaeumer.vscode-eslint) + [Prettier](https://marketplace.visualstudio.com/items?itemName=esbenp.prettier-vscode)

## Project Setup

### Install

```bash
$ npm install
```

### Development

```bash
$ npm run dev
```

### Build

```bash
# For windows
$ npm run build:win

# For macOS
$ npm run build:mac

# macOS Intel only
$ npm run build:mac:x64

# macOS Apple Silicon only
$ npm run build:mac:arm64

# macOS Intel and Apple Silicon universal app
$ npm run build:mac:universal

# For Linux
$ npm run build:linux
```

## Publish a GitHub release

Push a version tag to build and publish Windows and universal macOS packages:

```bash
$ git tag v1.0.2
$ git push origin v1.0.2
```

You can also run the **Build and publish GitHub release** workflow manually and enter the existing release tag.

### Windows uninstall behavior

Uninstalling the Windows app removes its local app data, including the database, backups, and saved login information. Back up any data you need before uninstalling.
