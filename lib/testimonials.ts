/**
 * Client quotes and results for the homepage.
 *
 * Empty on purpose: the section stays hidden until we have real quotes, with
 * the client's written permission on file. Never add a made-up or paraphrased
 * quote here. Numbers must come from the client's own data.
 */
export type Testimonial = {
  quote: string;
  name: string;
  role: string;
  /** Optional, evidenced result, e.g. "Booked calls doubled in four months". */
  result?: string;
};

export const testimonials: Testimonial[] = [];
