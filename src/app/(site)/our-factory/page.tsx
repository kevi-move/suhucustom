import { Factory, MapPin } from "lucide-react";
import { resolvePageMetadata } from "@/lib/resolvePageMetadata";
import { factories, factorySubtitle } from "@/lib/ourFactory";
import FactoryGallery from "./FactoryGallery";
import styles from "./factory.module.css";

export async function generateMetadata() {
  return resolvePageMetadata("/our-factory");
}

export default function OurFactoryPage() {
  return (
    <div className={styles.page}>
      <section className={styles.hero} aria-labelledby="factory-heading">
        <div className={styles.heroInner}>
          <h1 id="factory-heading">OUR MANUFACTURING NETWORK</h1>
          <p>{factorySubtitle}</p>
        </div>
      </section>
      <div className={styles.network}>
        {factories.map((factory) => (
          <section key={factory.id} className={styles.factory} aria-labelledby={`${factory.id}-heading`}>
            <div className={styles.details}>
              <h2 id={`${factory.id}-heading`}><Factory size={22} aria-hidden="true" />{factory.title}</h2>
              <p className={styles.description}>{factory.description}</p>
              <dl className={styles.location}>
                <dt><MapPin size={20} aria-hidden="true" />Location</dt>
                <dd>Dongguan Humen</dd>
              </dl>
            </div>
            <FactoryGallery title={factory.title} images={factory.images} />
          </section>
        ))}
      </div>
    </div>
  );
}
