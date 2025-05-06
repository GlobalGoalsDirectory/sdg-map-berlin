import { useMemo } from "react";
import usePublicOrganizationsGeodata from "./usePublicOrganizationsGeodata";

const useOrganizationIframe = (id: string | null) => {
  // TODO: Create dedicated API endpoint for fetching a single organization
  // Currently, we re-use the same global geodata endpoint to fetch all
  // organizations and then manually loop through the orgs to find the match by
  // ID
  const { organizations, isLoading, isError } =
    usePublicOrganizationsGeodata("");

  const organization = useMemo(() => {
    return organizations?.find((o) => o.id === id);
  }, [organizations, id]);

  return {
    organization,
    isLoading,
    isError,
  };
};

export default useOrganizationIframe;
