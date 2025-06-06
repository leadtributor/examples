import {createApiClient} from "./api/apiClient.mjs";
import {createLead, distributeLeadOnMarketplace, assignLeadToSalesPartner} from "./api/operations.mjs";

// ### Configuration part ###

// CONFIGURE: your connection to leadtributor.cloud.
const API_PARAMS = {
    LEADTRIBUTOR_URL: process.env['LEADTRIBUTOR_URL'] || 'https://api.ci.leadtributor.cloud',
    API_KEY: process.env['API_KEY'] || ''       // <-- Put your API_KEY here!
}

/** CONFIGURE
 * The sales partner to directly assign leads to.
 * You need to have an active sales partner. Copy its ID from the web app.
 * See: https://leadtributor.cloud/#/sales-partners
 */
const SALESPARTNER_ID = '';

/**
 * The marketplace to distribute leads with.
 * You can copy the ID of your marketplace from its configuration view in the web app.
 * See: https://leadtributor.cloud/#/marketplaces
 */
const MARKET_ID = '';



// ### Logic part ###

// Create the api client to be used to talk to leadtributor.cloud api.
// axios-http will be used in this example.
const apiClient = createApiClient(API_PARAMS);


// Step 1: Load the example lead.
// In a typical connector setup, this data would come from your connected lead input source, like your website.
import lead from './lead.json' with { type: 'json' };


// Step 2: Create the lead in leadtributor.cloud.
// You'll receive a leadId in return.
const {leadId} = await createLead(lead, apiClient);
console.log('Lead created.', leadId);

// Step 3: Decide whether the lead is a 'Parts Inquiry', so it shall be assigned directly to some specific sales partner.
// Otherwise, distribute the lead on a marketplace of yours.
//
// Hint: 'Type of Request' is just an example of a field you might use to decide on. You can name it as you like.
// It just needs to exist in the data which comes from your lead input source (like your website),
// and it should be defined on your lead form in the leadtributor.cloud with this exact name.
// For your form configuration visit: https://leadtributor.cloud/#/settings/form
// The value 'Parts Inquiry' is also just an example. You might choose any value you like.
if (lead['interest']['fields']['Type of Request']?.['value'] === 'Parts Inquiry ') {
    await assignLeadToSalesPartner(leadId, SALESPARTNER_ID, apiClient);
    console.log(`Lead ${leadId} has been directly assigned to sales partner ${SALESPARTNER_ID}.`);
} else {
    await distributeLeadOnMarketplace(leadId, MARKET_ID, apiClient)
    console.log(`Lead ${leadId} has been distributed on marketplace ${MARKET_ID}.`);
}
