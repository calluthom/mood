#!/bin/bash

# Copy .env.example to .env if .env doesn't exist
copy_env() {
  if [ -f "$1.example" ] && [ ! -f "$1" ]; then
    cp "$1.example" "$1"
    echo "Created $1 from $1.example"
  fi
}

copy_env "apps/api/.env"
copy_env "apps/web/.env.local"
copy_env "packages/database/.env"
