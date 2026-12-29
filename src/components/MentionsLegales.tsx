import { Link } from "react-router";
import { EMAIL, PHONE_HREF, PHONE_LABEL } from "../contact";
import { PAGES } from "../pages";
import { LegalPage } from "./LegalPage";

export function MentionsLegales() {
  return (
    <LegalPage title="Mentions légales">
      <section>
        <h2>Éditeur du site</h2>
        <p>
          Dr Marie-Madeleine Junes, chirurgien-dentiste
          <br />
          Selarl GTVB, 4 rue André Lebourblanc, 78590 Noisy-le-Roi
        </p>
        <p>
          Téléphone : <a href={PHONE_HREF}>{PHONE_LABEL}</a>
          <br />
          Email : <a href={`mailto:${EMAIL}`}>{EMAIL}</a>
        </p>
        <p>
          SIRET : 344 827 134 00059
          <br />
          RPPS : 10000176585
        </p>
        <p>Directrice de la publication : Dr Marie-Madeleine Junes</p>
      </section>

      <section>
        <h2>Profession réglementée</h2>
        <p>
          Titre professionnel : chirurgien-dentiste, diplôme obtenu en France. Inscription au
          tableau de l'Ordre national des chirurgiens-dentistes, conseil départemental des Yvelines.
        </p>
        <p>
          La profession est soumise au code de déontologie des chirurgiens-dentistes (articles
          R.&nbsp;4127-201 et suivants du code de la santé publique), consultable sur le site de{" "}
          <a href="https://www.ordre-chirurgiens-dentistes.fr" target="_blank" rel="noopener">
            l'Ordre national des chirurgiens-dentistes
          </a>
          .
        </p>
      </section>

      <section>
        <h2>Hébergement</h2>
        <p>
          Cloudflare, Inc.
          <br />
          101 Townsend Street, San Francisco, CA 94107, États-Unis
          <br />
          Téléphone : +1 650 319 8930
          <br />
          <a href="https://www.cloudflare.com/fr-fr/" target="_blank" rel="noopener">
            www.cloudflare.com
          </a>
        </p>
      </section>

      <section>
        <h2>Contenu du site</h2>
        <p>
          Les informations de ce site sont générales. Elles ne remplacent pas une consultation :
          seul un examen permet de poser un diagnostic et de proposer un traitement adapté.
        </p>
        <p>
          Les textes et les photographies ne peuvent pas être reproduits sans autorisation
          préalable.
        </p>
      </section>

      <section>
        <h2>Données personnelles</h2>
        <p>
          L'utilisation des données envoyées par le formulaire de contact est décrite dans la{" "}
          <Link to={PAGES.confidentialite.path}>politique de confidentialité</Link>.
        </p>
      </section>
    </LegalPage>
  );
}
