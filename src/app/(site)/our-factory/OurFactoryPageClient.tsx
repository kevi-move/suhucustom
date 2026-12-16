"use client";
import { Factory, MapPin } from "lucide-react";
import { factories, factorySubtitle } from "@/lib/ourFactory";
import { CMSProvider } from "@/contexts/CMSContext";
import { useAuth } from "@/contexts/AuthContext";
import { EditableText } from "@/components/cms/EditableText";
import { EditableImage } from "@/components/cms/EditableImage";
import { PageEditToolbar } from "@/components/cms/PageEditToolbar";
import FactoryGallery from "./FactoryGallery";
import styles from "./factory.module.css";

export default function OurFactoryPageClient({ displayContent, englishContent, modeEnabled }: {
  displayContent: Record<string, unknown>;
  englishContent: Record<string, unknown>;
  modeEnabled: boolean;
}) {
  const { isAdmin } = useAuth();
  const canEdit = isAdmin && modeEnabled;
  return (
    <CMSProvider pageSlug="/our-factory" initialContent={englishContent} displayContent={displayContent} modeEnabled={canEdit}>
      <FactoryContent />
      {canEdit && <PageEditToolbar />}
    </CMSProvider>
  );
}

function FactoryContent() {
  return (
    <div className={styles.page}>
      <section className={styles.hero} aria-labelledby="factory-heading">
        <div className={styles.heroBackground}><EditableImage path="hero.image" src="/our-factory/banner.svg" alt="Manufacturing network" /></div>
        <div className={styles.heroInner}>
          <h1 id="factory-heading"><EditableText path="hero.title" value="OUR MANUFACTURING NETWORK" /></h1>
          <p><EditableText path="hero.subtitle" value={factorySubtitle} /></p>
        </div>
      </section>
      <div className={styles.network}>
        {factories.map((factory) => (
          <section key={factory.id} className={styles.factory} aria-labelledby={`${factory.id}-heading`}>
            <div className={styles.details}>
              <h2 id={`${factory.id}-heading`}><Factory size={22} aria-hidden="true" /><EditableText path={`factories.${factory.id}.title`} value={factory.title} /></h2>
              <p className={styles.description}><EditableText path={`factories.${factory.id}.description`} value={factory.description} /></p>
              <dl className={styles.location}>
                <dt><MapPin size={20} aria-hidden="true" />Location</dt>
                <dd><EditableText path={`factories.${factory.id}.location`} value="Dongguan Humen" /></dd>
              </dl>
            </div>
            <FactoryGallery factoryId={factory.id} title={factory.title} images={factory.images} />
          </section>
        ))}
      </div>
    </div>
  );
}
