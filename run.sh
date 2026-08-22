#!/bin/bash
echo "Zastavuji a mažu starý kontejner 'spaceboy-fakenews' (pokud existuje)."
docker rm -f spaceboy-fakenews 2>/dev/null

echo "Spouštím nový kontejner."
docker run -d -p 8080:80 --name spaceboy-fakenews fakenews
echo "Aplikace byla spuštěna! Otevřete adresu http://localhost:8080"