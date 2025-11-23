# moddable-sandbox

## Lint, Format

```sh
npm install
npm run lint
npm run format
```

## Apps

### JavaScript apps

- circle
- circle-button
- circle-timer
- circle-timer-random
- scsnowman

```sh
cd path
mcconfig -d -m -p esp32/m5stack
```

### TypeScript apps

- circle_ts
- scsnowman_ts

```sh
cd path
npm install
npm run build
mcpack mcconfig -d -m -p esp32/m5stack
```

Type checking:

```sh
npm run type-check
```