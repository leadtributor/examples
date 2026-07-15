# Demo: Migrate existing leads to the "Leadquelle" / "Kampagne" fields

This example is a **framework script** for migrating your existing leads to the new
lead source ("Leadquelle") and campaign ("Kampagne") form fields, which power the
Lead-Performance report. You adapt one function to your data, run a dry run, review
the output, and then let the script update your leads via the leadtributor Public API.

Three migration styles are included as ready-made strategies:

- **Copy from an existing field** — your form already carries the information in a
  plain text field (e.g. type `text:singleline`) and you want to move it into the
  new typed fields, optionally normalizing spellings via a mapping table.
- **Derive from other fields** — the value does not exist yet but can be inferred,
  e.g. from the lead's creation date ("everything created in spring belongs to the
  spring campaign"), or from any combination of form fields.
- **CSV roundtrip** — the mapping lives in people's heads rather than in rules:
  export your leads, let marketing/sales fill in the values in Excel, and feed the
  enriched CSV back into the script.

## Prerequisites

1. The fields **Leadquelle** and **Kampagne** have been added to your lead form.
2. An API key: create one in the leadtributor.cloud Web-UI at
   https://leadtributor.cloud/#/settings/api
3. Node.js 18 or newer.

## How to use it?

1. Run `npm install` in this directory.
2. Open `index.mjs` and adapt the **CUSTOMIZE HERE** block:
   - `LEADSOURCE_FIELD` / `CAMPAIGN_FIELD` — the field labels exactly as they
     appear in *your* lead form.
   - Pick and adapt a strategy (`copyFromExistingField`, `deriveFromCreatedAt`,
     or write your own) and wire it up in `deriveValues`.
   - Optionally fill the `VALUE_MAP` to normalize free-text spellings
     (`"web"` → `"Website"`, …).
3. **Dry run** (default — nothing is written):

   ```bash
   API_KEY=<your-api-key> node index.mjs
   ```

   Review the `WOULD update …` output carefully.
4. **Live run**:

   ```bash
   API_KEY=<your-api-key> DRY_RUN=false node index.mjs
   ```

### CSV roundtrip

For the CSV strategy, prepare a semicolon-separated file with a header row and the
columns `leadId`, `leadSource` and/or `campaign` (empty cells are ignored):

```csv
leadId;leadSource;campaign
161fe19f-a23d-45cb-8895-41b0bf9f3100;Website;Frühjahrsaktion 2026
0b2f…;Messe;
```

Then pass it via the `CSV_FILE` environment variable — dry run first, as always:

```bash
API_KEY=<your-api-key> CSV_FILE=./mapping.csv node index.mjs
```

## Good to know

- **Idempotent & resumable:** leads that already have a value in the target fields
  are never overwritten. You can safely re-run the script after an interruption or
  after refining your strategy — it only fills the gaps.
- **Field lists are replaced as a whole:** the Public API updates a lead's field
  list in its entirety. The script therefore always sends the complete `interest`
  field list (your existing fields plus the new values) — keep this in mind if you
  modify the update logic.
- **Pace:** leads are processed sequentially with a small delay, which keeps the
  script far below the API rate limits even for large datasets. Expect roughly
  4–5 leads per second.
- **Scope:** the script walks *all* leads of your account. To migrate only a
  subset (e.g. only recent leads), return `null` from `deriveValues` for anything
  you want to leave untouched — skipped leads are never modified.
