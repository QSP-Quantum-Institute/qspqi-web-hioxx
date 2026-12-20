# qspqi-web-hioxx

Calculadora HIOXX del QSP Quantum Institute. Solo se muestra dentro del iframe del portal.

## Despliegue

Merge a `main` corre GitHub Actions: `npm test`, `npm run build`, y publica GitHub Pages. En PRs solo corre test y build.

Sitio: https://qsp-quantum-institute.github.io/qspqi-web-hioxx/

En el repo: Settings → Pages → Source = **GitHub Actions**.

### Secretos y variables

Settings → Secrets and variables → Actions. No commitear valores.

| Nombre | Dónde | Uso |
|--------|--------|-----|
| `HIOXX_JWT_SECRET` | secret | HMAC HS256. **El mismo valor** que en `qspqi-web-main`. Queda en el bundle (SPA estático). |
| `VITE_ALLOWED_PARENT_ORIGIN` | variable | Origen del portal. Default: `https://qsp-quantum-institute.github.io` |

Local (vía launcher `docker-compose`): `VITE_HIOXX_JWT_SECRET` y `VITE_ALLOWED_PARENT_ORIGIN`.
