Vercel deployment checklist for this project

1) Vercel Project Settings
- Root Directory: client
- Build Command: npm run build
- Output Directory: build
- Framework Preset: Create React App (optional)
- Vercel will detect `client/vercel.json` and apply SPA rewrites.

2) Environment variables (Vercel Dashboard → Settings → Environment Variables)
- Add key: `REACT_APP_API_URL`
  - Value (development): http://<YOUR_LOCAL_IP>:5000  # for local backend
  - Value (production): https://your-api.example.com   # if backend is hosted

3) Local network & backend accessibility
- To find your local IP (Windows PowerShell):
```powershell
ipconfig
```
- Ensure Windows Firewall allows inbound connections on port 5000 for the host.
- Confirm CORS is enabled on your Express server (allow origin from Vercel domain or '*').

4) Build & verify locally
```bash
cd client
npm install
npm run build
# test locally
npx serve -s build -l 5001
# open http://localhost:5001
```

5) Redeploy
- After adding environment variables, trigger a redeploy in Vercel Dashboard or push to GitHub.

6) Useful Vercel CLI commands
```bash
# install CLI (optional)
npm i -g vercel
# view recent deployment logs (replace <project-name>)
vercel logs <project-name> --prod --since 1h
```

7) Troubleshooting
- NOT_FOUND / 404 on deep links: ensure `client/vercel.json` exists and Root Directory is `client` (rewrites to index.html).
- No build output found: verify `client/package.json` has `build` and `client/build` exists after `npm run build`.
- API calls failing: confirm `REACT_APP_API_URL` is set and backend is reachable from Vercel (or use hosted backend).
- Check Build Logs in Vercel Dashboard → Deployments → Latest

8) Quick summary to paste into Vercel settings (copy/paste)
- Root Directory: client
- Build Command: npm run build
- Output Directory: build
- Environment Variable:
  - `REACT_APP_API_URL` = http://<YOUR_LOCAL_IP>:5000

If you want, I can also:
- Create a production backend deployment (Render/Heroku) and update `REACT_APP_API_URL` automatically.
- Walk through inspecting a failing Vercel build log if you paste it here.
