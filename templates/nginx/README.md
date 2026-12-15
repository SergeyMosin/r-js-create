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

Update r-js
```bash
curl -fsSL "https://raw.githubusercontent.com/SergeyMosin/r-js/master/dist/r.min.mjs" -o "html/js/r.min.mjs" && echo "$fileName fetch OK" || echo "$fileName fetch FAILED" >&2
```
