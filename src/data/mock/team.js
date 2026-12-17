import { ASSET_MANIFEST } from "@/data/asset-manifest";
import { zepContact } from "@/data/zep";

export const MOCK_OWNER_PROFILE = {
  name: "[ZEP_OWNER_NAME]",
  role: "[ZEP_OWNER_TITLE]",
  statement: `Leadership profile and founding vision supplied by ZEP Construction (${zepContact.city}).`,
  portrait: ASSET_MANIFEST.studioDetail,
  isPlaceholderProfile: true,
};

export const MOCK_TEAM = [
  {
    id: "zep-team-01",
    name: "[ZEP_DIRECTOR_NAME_01]",
    role: "Leadership",
    bio: `Site supervision, material coordination, and execution planning in ${zepContact.city}.`,
    portrait: ASSET_MANIFEST.studioDetail,
    isPlaceholderProfile: true,
  },
];
