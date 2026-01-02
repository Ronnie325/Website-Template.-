# GitHub Upload Instructies

Aangezien Git niet geïnstalleerd is op dit systeem, kun je de bestanden op twee manieren naar GitHub uploaden:

## Methode 1: Via GitHub Website (Eenvoudigst)

1. **Ga naar je repository:**
   - Open https://github.com/Ronnie325/Webshop in je browser

2. **Upload bestanden:**
   - Klik op "Add file" > "Upload files"
   - Sleep alle 4 bestanden naar het upload venster:
     - `index.html`
     - `style.css`
     - `script.js`
     - `README.md`
   - Of klik op "choose your files" en selecteer ze

3. **Commit de bestanden:**
   - Scroll naar beneden
   - Vul een commit message in, bijvoorbeeld: "Initial webshop template"
   - Klik op "Commit changes"

4. **Klaar!**
   - Je webshop is nu online op GitHub

## Methode 2: Git Installeren en Pushen

Als je Git wilt installeren:

1. **Download Git:**
   - Ga naar https://git-scm.com/download/win
   - Download en installeer Git voor Windows

2. **Open PowerShell in deze map:**
   - Rechtermuisklik in de map > "Open in Terminal" of "Open PowerShell here"

3. **Voer deze commando's uit:**

```powershell
# Initialiseer git repository
git init

# Voeg alle bestanden toe
git add .

# Maak eerste commit
git commit -m "Initial webshop template - premium e-commerce layout"

# Voeg GitHub repository toe als remote
git remote add origin https://github.com/Ronnie325/Webshop.git

# Push naar GitHub (main branch)
git branch -M main
git push -u origin main
```

4. **Authenticatie:**
   - Je wordt mogelijk gevraagd om in te loggen
   - Gebruik je GitHub username en een Personal Access Token (PAT)
   - Een PAT kun je maken op: https://github.com/settings/tokens

## GitHub Pages Activeren (Optioneel)

Om je webshop live te zetten op GitHub Pages:

1. Ga naar repository settings
2. Klik op "Pages" in het linker menu
3. Bij "Source" selecteer "main" branch
4. Klik op "Save"
5. Je webshop is nu live op: `https://ronnie325.github.io/Webshop/`

## Bestanden in deze map:

- ✅ `index.html` - Hoofd HTML bestand
- ✅ `style.css` - Alle styling
- ✅ `script.js` - JavaScript functionaliteit  
- ✅ `README.md` - Documentatie
- 📄 `GITHUB_UPLOAD.md` - Dit bestand

---

**Tip:** Als je regelmatig met Git wilt werken, is het aan te raden om Git te installeren. Het maakt toekomstige updates veel eenvoudiger!
