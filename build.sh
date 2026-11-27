#!/bin/bash
echo "Sestavuji Docker obraz 'fakenews'."
docker build -t fakenews .
echo "Sestavení dokončeno, můžete aplikaci spustit příkazem 'run.sh'."
