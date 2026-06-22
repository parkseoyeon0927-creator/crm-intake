# BMA CRM Intake

Freeform text → structured CRM entry, submitted directly to `CRM_Master`.

## Live page
https://parkseoyeon0927-creator.github.io/crm-intake

---

## Setup (one-time, ~5 minutes)

### 1. Deploy the Apps Script

1. Open your designated Google Sheet: https://docs.google.com/spreadsheets/d/1TsKBCl2k6R_wlWFvotg2Y8IJwhwUP1zDELmfFI88kB4
2. Click **Extensions → Apps Script**
3. Delete any existing code in `Code.gs`
4. Paste the contents of `apps-script/Code.gs` from this repo
5. Click **Save**, then **Deploy → New deployment**
   - Type: **Web app**
   - Execute as: **Me**
   - Who has access: **Anyone**
6. Click **Deploy** → copy the **Web app URL**

### 2. Wire the URL into the intake page

Option A — Edit `index.html` directly:
- Open `index.html` in this repo
- Find the line: `const ENDPOINT = window.CRM_ENDPOINT || 'PASTE_YOUR_APPS_SCRIPT_URL_HERE';`
- Replace `PASTE_YOUR_APPS_SCRIPT_URL_HERE` with your Apps Script URL
- Commit the change — GitHub Pages will auto-update

Option B — Set it without editing HTML (advanced):
- Set `window.CRM_ENDPOINT` via a config snippet before the main script

### 3. That's it

Visit https://parkseoyeon0927-creator.github.io/crm-intake, fill out a contact, and it will write directly into `CRM_Master`.

---

## Fields written to CRM_Master

| Field | Source |
|---|---|
| contact_id | email > phone > normalized name |
| full_name | Form input |
| email | Form input |
| phone | Form input |
| company | Form input |
| pipeline | Dropdown (Inbound/Outbound/Investor/Unassigned) |
| priority | Dropdown |
| relationship_type | Dropdown |
| interaction_date | Date picker (defaults to today) |
| summary | Form input / auto-parsed |
| open_threads | Form input |
| commitments | Form input |
| action_items | Form input / auto-parsed |
| next_action_due | Date picker |
| notes | Form input |
| freetext_input | Original free-text |
| source | `crm-intake-form` |
| submitted_at | Auto timestamp |

## Deduplication

The Apps Script checks `contact_id` (primary email) against existing rows. If a match is found, the row is updated in place. If not, a new row is appended.
