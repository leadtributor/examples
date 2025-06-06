import axios from "axios";

export function createApiClient(API_PARAMS) {
    return  axios.create({
        baseURL: API_PARAMS.LEADTRIBUTOR_URL,
        headers: { Authorization: API_PARAMS.API_KEY }
    });
}