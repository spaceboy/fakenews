#!/bin/bash
echo "Sestavuji Docker obraz 'fakenews'."
docker build -t fakenews .
echo "Sestavení dokončeno, můžete aplikaci spusti příkazem 'run.sh'."
