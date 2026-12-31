// Real photographs, matched by the label of the picture space they fill. Spaces without one show "Image yet to be added".
// Put the file in public/images and add a line here. "position" picks the part kept when the space is a different shape.
export type Photo = { src: string; alt: string; position?: string };
export const photos: Record<string, Photo> = {
  "Department building": { src: "/images/department-building.jpg", alt: "The Department of Physics building, with its name in Hindi and English above the entrance", position: "41% 30%" },
  "Department from the garden": { src: "/images/department-front.jpg", alt: "The Department of Physics building seen from its garden, with palm trees and shrubs in front", position: "54% 50%" },
};
