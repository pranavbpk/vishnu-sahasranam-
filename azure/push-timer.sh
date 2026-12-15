#!/usr/bin/env bash
# Phone reminders: reliable 15-minute timer (build 597). Paste into Azure Cloud Shell (Bash), signed in as pranavazurelab.
# Why: GitHub's 15-min schedule only ran 1-2 times a day, so reminders were missed.
# What it makes:
#   1. App setting PUSH_RUN_KEY on the Static Web App (a random secret).
#   2. Logic App "la-sahasranama-reminders" (Consumption, Australia East) that every 15 min calls
#      POST https://<your app>/api/push/run with header x-run-key. The app's own server then sends due reminders.
# Cost: about 2,900 runs a month, a few cents (AUD 0.10-0.30). Covered by the AUD 10 budget alerts.
# Safe to run again: it replaces the key and the Logic App.
set -euo pipefail
RG=rg-sahasranama-guru; SWA=swa-sahasranama-guru; LA=la-sahasranama-reminders; LOC=australiaeast

HOST=$(az staticwebapp show -n $SWA -g $RG --query defaultHostname -o tsv)
KEY=$(openssl rand -hex 24)
echo "App: https://$HOST"

az staticwebapp appsettings set -n $SWA -g $RG -o none --setting-names PUSH_RUN_KEY="$KEY"
echo "1/3 PUSH_RUN_KEY saved on the Static Web App"

az extension add --name logic --upgrade -y -o none 2>/dev/null || true
cat > ~/la-def.json <<JSON
{
  "definition": {
    "\$schema": "https://schema.management.azure.com/providers/Microsoft.Logic/schemas/2016-06-01/workflowdefinition.json#",
    "contentVersion": "1.0.0.0",
    "triggers": {
      "Every_15_minutes": { "type": "Recurrence", "recurrence": { "frequency": "Minute", "interval": 15 } }
    },
    "actions": {
      "Send_due_reminders": {
        "type": "Http",
        "inputs": {
          "method": "POST",
          "uri": "https://$HOST/api/push/run",
          "headers": { "x-run-key": "$KEY", "content-type": "application/json" },
          "body": {},
          "retryPolicy": { "type": "fixed", "count": 2, "interval": "PT30S" }
        },
        "runAfter": {}
      }
    },
    "outputs": {}
  }
}
JSON
az logic workflow create -g $RG -n $LA -l $LOC --definition ~/la-def.json \
  --tags env=prod owner=pranav project=sahasranama -o none
rm -f ~/la-def.json
echo "2/3 Logic App $LA created (every 15 min)"

echo "3/3 Waiting 60 s for the app setting, then one dry run (prints, sends nothing)..."
sleep 60
curl -s -X POST "https://$HOST/api/push/run?dry=1" -H "x-run-key: $KEY" -H "content-type: application/json" -d '{}'; echo
echo
echo "Done. Expect {\"ok\":true,\"phones\":N,...}. Check runs: portal > $LA > Run history (green ticks every 15 min)."
echo "Never paste the key into chat or the code."
