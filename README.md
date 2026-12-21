# Prallritter – Spiel-Homepage

Ein-Seiten-Homepage für Prallritter (statisch, keine Skripte, keine Tracker, keine externen Fonts).
Zweck: Homepage-URL für den OAuth-Zustimmungsbildschirm (Google Play Games) + öffentliche Spielseite.

- `index.html` – die komplette Seite (Design im Code)
- `assets/` – Icon, Feature-Grafik, 3 Spiel-Screenshots (aus dem Play-Store-Material)

## Veröffentlichung (Ziel: https://janderjann.github.io/prallritter-homepage/)

1. Neues öffentliches Repo `janderjann/prallritter-homepage` anlegen (leer, ohne README).
2. Deploy-Key der VM mit Schreibrecht eintragen (Settings → Deploy keys), öffentlicher Schlüssel:
   `ssh-ed25519 AAAAC3NzaC1lZDI1NTE5AAAAID8SBm48XHqMEVDiYTHpuN2VJeXDL1yEInioOc23dGsc hatch`
3. Inhalt dieses Ordners (index.html + assets/) auf `main` pushen.
4. Settings → Pages → Source „Deploy from a branch", Branch `main`, Ordner `/ (root)`.
5. Live-URL prüfen, danach die URL in der Google Cloud Console (Projekt „Prallritter" →
   Auth Platform → Branding) als Homepage eintragen und den OAuth-Zustimmungsbildschirm
   auf „Produktion" veröffentlichen.

Stand: 21.12.2026 – Seite fertig gebaut + per Screenshot geprüft; Repo existiert noch nicht
(Anlegen ist nur per Browser möglich). Details: ../reports/homepage_2026-12-21/BERICHT.md
