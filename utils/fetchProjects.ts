import { Project } from "@/typings";
import { sanityClient } from "@/sanity";
import { groq } from "next-sanity";

const query = groq`
  *[_type == "project"] | order(coalesce(order, 999) asc) {
    ...,
    technologies[]->
  }
`;

export const fetchProjects = async () => {
  const projects: Project[] = await sanityClient.fetch(query);

  return projects;
};
