/** Publish only verified company work with approved photography. */
export interface Project {
  title: string;
  location: string;
  service: string;
  description: string;
  status: 'Completed' | 'Ongoing';
  image: string;
  imageAlt: string;
}
export const projects: Project[] = [];
