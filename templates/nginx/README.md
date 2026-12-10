### Docker command/profiles

Start nginx on port http://localhost:8080
```bash
docker compose up -d
# or to auto remove on ctrl-c 
docker compose up ; docker compose --profile "*" down
```

Nginx + livereload/browser-sync on port http://localhost:3000 (control panel: http://localhost:3001)
```bash
docker compose --profile livereload up -d
```

Stop all services
```bash
docker compose --profile "*" down
```
