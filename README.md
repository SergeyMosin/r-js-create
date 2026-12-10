# @rjs-dev/create

Scaffold a new [r-js](https://github.com/SergeyMosin/r-js) project.

**r-js** is a state-first, no-build, data-driven JavaScript mini-framework. It uses HTML as its API, with reactive JavaScript objects driving DOM updates.

## Usage

```bash
npm create @rjs-dev
```

## Options

| Option | Description |
|---|---|
| `-n, --nginx` | Set up and use nginx (Docker) instead of Vite |
| `-h, --help` | Show this help message |
| `-v, --version` | Show package version |

## Examples

Create a project interactively:

```bash
npm create @rjs-dev
```

Create a project named `my-app`:

```bash
npm create @rjs-dev my-app
```

Use nginx (Docker) instead of Vite:

```bash
npm create @rjs-dev my-app -- --nginx
```

## Learn more

- [r-js GitHub repository](https://github.com/SergeyMosin/r-js)

## License

MIT