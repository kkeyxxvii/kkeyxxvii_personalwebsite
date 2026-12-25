#!/bin/sh
# Prints scripts/resume/resume.html to public/Kartikey_Panchal_Resume.pdf with headless Chrome.
cd "$(dirname "$0")/../.."
"/Applications/Google Chrome.app/Contents/MacOS/Google Chrome" --headless=new --disable-gpu --no-pdf-header-footer \
  --allow-file-access-from-files --user-data-dir="${TMPDIR:-/tmp}/resume-chrome" \
  --print-to-pdf="$PWD/public/Kartikey_Panchal_Resume.pdf" "file://$PWD/scripts/resume/resume.html"
