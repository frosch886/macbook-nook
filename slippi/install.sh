#!/bin/sh
set -e

base=https://github.com/project-slippi/slippi-launcher/releases/latest/download
tmp=$(mktemp -d)
trap 'rm -rf "$tmp"' EXIT

version=$(curl -fsSL "$base/latest-mac.yml" | awk '/^version:/ {print $2}')
curl -fL "$base/Slippi-Launcher-$version-arm64-mac.zip" -o "$tmp/slippi.zip"
ditto -xk "$tmp/slippi.zip" "$tmp/app"
codesign --verify --deep --strict "$tmp/app/Slippi Launcher.app"
ditto "$tmp/app/Slippi Launcher.app" "/Applications/Slippi Launcher.app"
