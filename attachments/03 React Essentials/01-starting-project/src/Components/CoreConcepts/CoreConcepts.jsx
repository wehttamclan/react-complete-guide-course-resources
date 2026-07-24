import CoreConcept from "./CoreConcept";
import { coreConcepts } from '../../data.js';

export default function CoreConcepts() {
  return (
    <section id="core-concepts" className="made-up-class">
      <ul>
        {coreConcepts.map((concept) => (
          <CoreConcept key={concept.title} {...concept} />
        ))}
      </ul>
    </section>
  );
}