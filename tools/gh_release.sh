#!/usr/bin/env bash
set -euo pipefail

# Privacy-safe GitHub Release helper (never prints token or private text)
# Requires GITHUB_TOKEN and GITHUB_REPOSITORY in env.

API="https://api.github.com"
UPLOADS="https://uploads.github.com"

gh_api() {
  local method="$1"
  local url="$2"
  shift 2
  curl -sS -f -X "$method" \
    -H "Authorization: Bearer ${GITHUB_TOKEN}" \
    -H "Accept: application/vnd.github+json" \
    -H "X-GitHub-Api-Version: 2022-11-28" \
    "$@" \
    "$url"
}

find_release_id() {
  local rel_name="$1"
  local page=1
  while [ "$page" -le 5 ]; do
    local resp
    resp=$(gh_api GET "${API}/repos/${GITHUB_REPOSITORY}/releases?per_page=100&page=${page}")
    local id
    id=$(echo "$resp" | jq -r --arg n "$rel_name" '.[] | select(.name == $n) | .id' | head -n 1)
    if [ -n "$id" ]; then
      echo "$id"
      return 0
    fi
    local count
    count=$(echo "$resp" | jq 'length')
    if [ "$count" -lt 100 ]; then
      break
    fi
    page=$((page + 1))
  done
  return 1
}

ensure_draft_release() {
  local rel_name="$1"
  local existing
  if existing=$(find_release_id "$rel_name"); then
    echo "$existing"
    return 0
  fi
  local resp
  resp=$(gh_api POST "${API}/repos/${GITHUB_REPOSITORY}/releases" \
    -d "{\"tag_name\":\"${rel_name}\",\"name\":\"${rel_name}\",\"draft\":true,\"prerelease\":false}")
  echo "$resp" | jq -r '.id'
}

download_asset() {
  local rel_id="$1"
  local asset_name="$2"
  local dest="$3"
  local assets
  assets=$(gh_api GET "${API}/repos/${GITHUB_REPOSITORY}/releases/${rel_id}/assets?per_page=100")
  local asset_id
  asset_id=$(echo "$assets" | jq -r --arg n "$asset_name" '.[] | select(.name == $n) | .id' | head -n 1)
  if [ -z "$asset_id" ]; then
    echo "Asset not found: ${asset_name} in release ${rel_id}" >&2
    return 1
  fi
  curl -sS -f -L \
    -H "Authorization: Bearer ${GITHUB_TOKEN}" \
    -H "Accept: application/octet-stream" \
    -H "X-GitHub-Api-Version: 2022-11-28" \
    "${API}/repos/${GITHUB_REPOSITORY}/releases/assets/${asset_id}" \
    -o "$dest"
  echo "Downloaded asset ${asset_name} (id=${asset_id})"
}

upload_asset() {
  local rel_id="$1"
  local file_path="$2"
  local asset_name="$3"
  local mime="${4:-application/octet-stream}"

  # Delete existing asset with same name for idempotency
  local assets
  assets=$(gh_api GET "${API}/repos/${GITHUB_REPOSITORY}/releases/${rel_id}/assets?per_page=100")
  local old_id
  old_id=$(echo "$assets" | jq -r --arg n "$asset_name" '.[] | select(.name == $n) | .id' | head -n 1)
  if [ -n "$old_id" ]; then
    gh_api DELETE "${API}/repos/${GITHUB_REPOSITORY}/releases/assets/${old_id}" >/dev/null
  fi

  local resp
  resp=$(curl -sS -f -X POST \
    -H "Authorization: Bearer ${GITHUB_TOKEN}" \
    -H "Accept: application/vnd.github+json" \
    -H "X-GitHub-Api-Version: 2022-11-28" \
    -H "Content-Type: ${mime}" \
    --data-binary @"${file_path}" \
    "${UPLOADS}/repos/${GITHUB_REPOSITORY}/releases/${rel_id}/assets?name=${asset_name}")
  local new_id
  new_id=$(echo "$resp" | jq -r '.id')
  local size
  size=$(echo "$resp" | jq -r '.size')
  echo "Uploaded asset ${asset_name} (id=${new_id}, bytes=${size})"
}

cmd="${1:-}"
shift || true
case "$cmd" in
  find_release_id) find_release_id "$@" ;;
  ensure_draft_release) ensure_draft_release "$@" ;;
  download_asset) download_asset "$@" ;;
  upload_asset) upload_asset "$@" ;;
  *)
    echo "Usage: $0 {find_release_id|ensure_draft_release|download_asset|upload_asset} ..." >&2
    exit 2
    ;;
esac
