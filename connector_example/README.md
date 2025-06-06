# Demo: Connector example
This example demonstrates two things:
1) How to create a new lead in leadtributor.cloud.
2) How to conditionally distribute the newly created lead on a marketplace or assign it to a specific sales partner,
based on some criteria.

## How to use it?
1. Create an api key using the leadtributor.cloud Web-UI: https://leadtributor.cloud/#/settings/api
2. Put your api key into the **API_KEY** constant within index.js. Alternatively, you can set API_KEY as a process env variable.
3. Configure the SALESPARTNER_ID and MARKET_ID.
3. **Run** the example using Node.js: node start.