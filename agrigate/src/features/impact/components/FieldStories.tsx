import Image from "next/image";

import { fieldStories } from "@/features/impact/data/stories";

export function FieldStories() {
  return (
    <section className="impact-container field-stories" aria-labelledby="field-stories-title">
      <div className="field-stories-head">
        <h2 id="field-stories-title">Stories from the Field</h2>
      </div>
      
      <ul className="field-stories-list" tabIndex={0} aria-label="Stories from the field">
        {fieldStories.map(({ id, title, image, videoUrl }) => {
          const picture = <Image {...image} alt={title} sizes="(max-width: 760px) 82vw, 520px" />;
          return (
            <li key={id} className="field-story">
              {videoUrl ? (<a href={videoUrl} target="_blank" rel="noopener noreferrer">{picture}</a>) : (picture)}                                              
            </li>
          );
        })}
      </ul>
    </section>
  );
}
