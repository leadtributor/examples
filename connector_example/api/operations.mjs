export async function createLead(lead, apiClient) {
    return await apiClient.post('/leads', lead)
        .then(response => ({leadId: response.data['id']}));
}

export async function assignLeadToSalesPartner(leadId, salesPartnerId, apiClient) {
    await apiClient.post(`/leads/${leadId}/commissions`, {salesPartnerId});
}

export async function distributeLeadOnMarketplace(leadId, marketId, apiClient) {
    await apiClient.post(`/markets/${marketId}/brokerages`, {leadId});
}