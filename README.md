# Seznam knih

Jednoduchá Django aplikace pro správu seznamu knih a jejich autorů.

## Spuštění ve Windows

Otevři PowerShell v této složce projektu a spusť:

```powershell
py -m venv .venv
.\.venv\Scripts\python.exe -m pip install -r requirements.txt
```

Nastav tajný klíč pro toto otevřené okno PowerShellu. Klíč se nevkládá do
zdrojového kódu ani do GitHubu:

```powershell
$bytes = New-Object byte[] 50
$rng = [System.Security.Cryptography.RandomNumberGenerator]::Create()
$rng.GetBytes($bytes)
$env:DJANGO_SECRET_KEY = [Convert]::ToBase64String($bytes)
$rng.Dispose()
```

Pak vytvoř databázové tabulky a spusť web:

```powershell
.\.venv\Scripts\python.exe manage.py migrate
.\.venv\Scripts\python.exe manage.py runserver
```

Web poběží na `http://127.0.0.1:8000/`. Databáze `db.sqlite3` se záměrně
neukládá do GitHubu; existující knihy se vytvoří migrací.

## Testy

```powershell
.\.venv\Scripts\python.exe manage.py test books
```

## GitHub

Soubor `.gitignore` vylučuje lokální databázi, prostředí Pythonu a `.env`.
Před zveřejněním zkontroluj `git status` a nikdy do repozitáře nevkládej
tajný klíč ani lokální databázi.

### GitHub Pages

Kořenový `index.html` je statická verze webu určená pro GitHub Pages. Přidané
a odebrané knihy se ukládají do `localStorage` daného prohlížeče; nesynchronizují
se mezi zařízeními ani návštěvníky. Django aplikace v této složce se na GitHub
Pages nespouští.
