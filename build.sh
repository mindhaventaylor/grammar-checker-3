#!/bin/bash
pnpm run build
if [ $? -eq 0 ]; then
  echo "Build successful!"
  ls -la .next/
else
  echo "Build failed!"
  exit 1
fi
