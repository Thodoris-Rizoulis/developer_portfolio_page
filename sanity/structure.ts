import type { StructureResolver } from "sanity/structure";

// https://www.sanity.io/docs/structure-builder-cheat-sheet
export const structure: StructureResolver = (S) =>
  S.list()
    .title("Blog")
    .items([
      S.documentTypeListItem("pageInfo").title("PageInfo"),
      S.documentTypeListItem("service").title("Service"),
      S.documentTypeListItem("experience").title("Experience"),
      S.documentTypeListItem("project").title("Project"),
      S.documentTypeListItem("skill").title("Skill"),
      S.documentTypeListItem("social").title("Social"),
    ]);
