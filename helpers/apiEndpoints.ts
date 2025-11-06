export const getPublicOrganizationsGeodataEndpoint = (query?: string) =>
  "https://christopher-j-m.github.io/gg-sdg-data/sdg_data.json";

export const getPublicOrganizationsSearchEndpoint = (query?: string) =>
  `/data/organizations/geodata.json`;

export const getPublicOrganizationEndpoint = (id: string) =>
  getPublicOrganizationsGeodataEndpoint();
