#!/bin/bash
cd /vercel/share/v0-project
git config --global --add safe.directory /vercel/share/v0-project
git fetch origin main
git checkout main
git pull origin main
