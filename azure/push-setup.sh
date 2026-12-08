#!/usr/bin/env bash
# Phone reminders: one-time Azure setup. Paste into Azure Cloud Shell (Bash), signed in as pranavazurelab.
set -euo pipefail
RG=rg-sahasranama-guru; SWA=swa-sahasranama-guru; ST=stsahasranamaguru$RANDOM
az storage account create -n $ST -g $RG -l australiaeast --sku Standard_LRS --kind StorageV2 \
  --min-tls-version TLS1_2 --allow-blob-public-access false \
  --tags env=prod owner=pranav project=sahasranama-guru -o none
CONN=$(az storage account show-connection-string -n $ST -g $RG -o tsv)
npx --yes web-push generate-vapid-keys --json > ~/vapid.json
PUB=$(python3 -c "import json;print(json.load(open('$HOME/vapid.json'))['publicKey'])")
PRI=$(python3 -c "import json;print(json.load(open('$HOME/vapid.json'))['privateKey'])")
az staticwebapp appsettings set -n $SWA -g $RG -o none --setting-names \
  PUSH_TABLE_CONN="$CONN" VAPID_PUBLIC="$PUB" VAPID_PRIVATE="$PRI" VAPID_SUBJECT="mailto:pranavazurelab@gmail.com"
echo; echo "Storage account: $ST (done, app settings saved)"
echo "Now add these 3 GitHub secrets (repo > Settings > Secrets and variables > Actions > New repository secret):"
echo; echo "PUSH_TABLE_CONN"; echo "$CONN"
echo; echo "VAPID_PUBLIC"; echo "$PUB"
echo; echo "VAPID_PRIVATE"; echo "$PRI"
echo; echo "Keep ~/vapid.json private. Never paste these into chat or the code."
