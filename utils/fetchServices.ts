import { Service } from "@/typings";
import { sanityClient } from "@/sanity";
import { groq } from "next-sanity";

const query = groq`
  *[_type == "service"] | order(coalesce(order, 999) asc)
`;

export const fetchServices = async () => {
  const services: Service[] = await sanityClient.fetch(query);
  return services;
};
