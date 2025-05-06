export const getPublicOrganizationsGeodataEndpoint = (query?: string) =>
  "https://christopher-j-m.github.io/gg-sdg-data/sdg_data.json";

export const getPublicOrganizationsSearchEndpoint = (query: string) => {
  const queryString = new URLSearchParams({ query }).toString();

  return `/data/organizations/search?${queryString}`;
};

export const getPublicOrganizationEndpoint = (id: string) =>
  getPublicOrganizationsGeodataEndpoint();
