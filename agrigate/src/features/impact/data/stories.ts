import { images } from "@/config/images";
import type { ImageAsset } from "@/types";

export interface FieldStory {
  id: string;
  title: string;
  image: ImageAsset;
  /** When set, the card links to the video. */
  videoUrl?: string;
}

export const fieldStories: FieldStory[] = [
  {
    id: "story-1",
    title: "A farmer using Agrigate sensors in the field",
    image: images.impact.storyPreview,
  },
  { id: "story-2", title: "Smarter farming with Agrigate", image: images.impact.storyPreview },
  { id: "story-3", title: "Growing together with Agrigate", image: images.impact.storyPreview },
];
