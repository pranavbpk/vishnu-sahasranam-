#!/usr/bin/env bash
# Email alerts for the reminders timer (build 599). Run in Azure Cloud Shell (Bash), signed in as pranavazurelab:
#   curl -sL https://raw.githubusercontent.com/pranavbpk/vishnu-sahasranam-/main/azure/push-alerts.sh -o push-alerts.sh && bash push-alerts.sh
# (Run it as a file: pasting long scripts into Cloud Shell can drop lines.)
# You get an email only when something is wrong:
#   1. "Reminders - a run failed"  - any run of la-sahasranama-reminders failed in the last hour.
#   2. "Reminders - timer stopped" - fewer than 3 good runs in the last hour (it should run 4 times an hour).
# Azure also emails once when you are added to the alert group, and again when a problem clears ("Resolved").
# No email = it is working. Cost: about AUD 0.30 a month (2 alert rules); emails are free.
# Safe to run again.
set -euo pipefail
EMAIL=${EMAIL:-pranavazurelab@gmail.com}     # change: EMAIL=you@example.com bash push-alerts.sh
RG=rg-sahasranama-guru; LA=la-sahasranama-reminders; AG=ag-sahasranama-alerts
TAGS="env=prod owner=pranav project=sahasranama"

# plain 'az resource' (no Logic Apps extension needed)
LAID=$(az resource show -g $RG -n $LA --resource-type Microsoft.Logic/workflows --query id -o tsv)
echo "Timer: $LA"

az monitor action-group create -g $RG -n $AG --short-name sgalerts \
  --action email owner "$EMAIL" --tags $TAGS -o none
AGID=$(az monitor action-group show -g $RG -n $AG --query id -o tsv)
echo "1/3 Alert group $AG -> $EMAIL (Azure sends a 'you were added' email now)"

az monitor metrics alert create -g $RG -n "Reminders - a run failed" --scopes "$LAID" \
  --condition "total RunsFailed > 0" --window-size 1h --evaluation-frequency 15m \
  --severity 2 --action "$AGID" --tags $TAGS \
  --description "A run of the 15-minute reminders timer failed. Open $LA > Run history to see why." -o none
echo "2/3 Alert: a run failed"

az monitor metrics alert create -g $RG -n "Reminders - timer stopped" --scopes "$LAID" \
  --condition "total RunsSucceeded < 3" --window-size 1h --evaluation-frequency 15m \
  --severity 2 --action "$AGID" --tags $TAGS \
  --description "The reminders timer ran fewer than 3 times in the last hour (expected 4). Check $LA is Enabled." -o none
echo "3/3 Alert: timer stopped"
echo
echo "Done. Check your inbox (and spam) for the Azure 'added to action group' email."
