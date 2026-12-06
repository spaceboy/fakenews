# [Fake news!](https://spaceboy.github.io/fakenews/)

[Česky](#česky) | [English](#english)

---

## Česky

### Popis aplikace

**Fake news!** je statická webová aplikace (HTML + CSS + JavaScript, bez backendu) pro vytváření
náhledů tiskových / zpravodajských článků. V editoru lze upravit nadpis, podnadpis, datum, perex,
text článku a obrázek. Výsledek se zobrazuje přímo na plátně a funkce aplikace jsou:

- **Editor** – úprava článku a živý náhled na plátně,
- **Náhled obrázku** – zobrazení vytvořeného článku jako obrázku,
- **Uložení obrázku** – export plátna do obrázku (knihovna `dom-to-image`),
- **Načtení článku** – nahrání dříve uloženého článku ze souboru (kontrola MIME typu souboru),
- **Příklady** – předdefinované ukázkové články,
- **Nápověda & kredity** – záložka s nápovědou.

Aplikace je jen pro zábavu a ukázku; vytvořené články jsou smyšlené.

### Požadavky

- nainstalovaný [Docker](https://docs.docker.com/get-docker/),
- Linux / macOS shell (nebo WSL / Git Bash ve Windows) pro skripty `build.sh` a `run.sh`.

### Spuštění v Docker kontejneru (lokálně)

Aplikaci servíruje webový server `nginx` (obraz `nginx:alpine`), do kterého se zkopíruje složka `www`.

**Pomocí skriptů:**

```bash
./build.sh   # sestaví Docker obraz "fakenews"
./run.sh     # spustí kontejner "spaceboy-fakenews" na portu 8080
```

**Nebo ručně:**

```bash
docker build -t fakenews .
docker rm -f spaceboy-fakenews 2>/dev/null
docker run -d -p 8080:80 --name spaceboy-fakenews fakenews
```

Poté otevřete v prohlížeči: <http://localhost:8080>

**Zastavení a odstranění kontejneru:**

```bash
docker rm -f spaceboy-fakenews
```

> Pokud skripty nejdou spustit, přidejte jim právo spuštění: `chmod +x build.sh run.sh`.
> Pokud je port 8080 obsazený, změňte v `run.sh` (nebo v příkazu `docker run`) první číslo v `-p 8080:80`.
> Po změně souborů ve složce `www` je nutné obraz znovu sestavit (`./build.sh`) a kontejner znovu spustit (`./run.sh`).

### Struktura projektu

```
Dockerfile   # nginx:alpine + kopie složky www
build.sh     # sestavení Docker obrazu
run.sh       # (re)start kontejneru na portu 8080
www/         # samotná aplikace (index.html, js/, css/, gfx/)
```

---

## English

### Description

**Fake news!** is a static web application (HTML + CSS + JavaScript, no backend) for creating
previews of press / news articles. In the editor you can edit the headline, subheadline, date,
perex, article text and image. The result is shown directly on a canvas. Features:

- **Editor** – article editing with a live preview on the canvas,
- **Image preview** – shows the created article as an image,
- **Save image** – exports the canvas to an image (`dom-to-image` library),
- **Load article** – uploads a previously saved article from a file (file MIME type is checked),
- **Examples** – predefined sample articles,
- **Help & credits** – help tab.

The application is for fun and demonstration only; the created articles are fictional.

### Requirements

- installed [Docker](https://docs.docker.com/get-docker/),
- Linux / macOS shell (or WSL / Git Bash on Windows) for the `build.sh` and `run.sh` scripts.

### Running in a Docker container (locally)

The application is served by the `nginx` web server (`nginx:alpine` image) with the `www` folder copied in.

**Using the scripts:**

```bash
./build.sh   # builds the Docker image "fakenews"
./run.sh     # starts the container "spaceboy-fakenews" on port 8080
```

**Or manually:**

```bash
docker build -t fakenews .
docker rm -f spaceboy-fakenews 2>/dev/null
docker run -d -p 8080:80 --name spaceboy-fakenews fakenews
```

Then open in your browser: <http://localhost:8080>

**Stopping and removing the container:**

```bash
docker rm -f spaceboy-fakenews
```

> If the scripts cannot be executed, make them executable: `chmod +x build.sh run.sh`.
> If port 8080 is already in use, change the first number in `-p 8080:80` (in `run.sh` or in the `docker run` command).
> After changing files in `www`, rebuild the image (`./build.sh`) and restart the container (`./run.sh`).

### Project structure

```
Dockerfile   # nginx:alpine + copy of the www folder
build.sh     # builds the Docker image
run.sh       # (re)starts the container on port 8080
www/         # the application itself (index.html, js/, css/, gfx/)
```
