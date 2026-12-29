import { EMAIL } from "../contact";
import { LegalPage } from "./LegalPage";

export function Confidentialite() {
  return (
    <LegalPage title="Politique de confidentialité">
      <section>
        <h2>Responsable de vos données</h2>
        <p>
          Dr Marie-Madeleine Junes, Selarl GTVB, 4 rue André Lebourblanc, 78590 Noisy-le-Roi. Pour
          toute question : <a href={`mailto:${EMAIL}`}>{EMAIL}</a>.
        </p>
      </section>

      <section>
        <h2>Le formulaire de contact</h2>
        <p>
          Il transmet votre nom, votre email, votre message et, si vous l'indiquez, votre numéro de
          téléphone. Ces informations servent uniquement à vous répondre, ce qui constitue l'intérêt
          légitime du cabinet. Sans nom, email ou message, la demande ne peut pas être envoyée.
        </p>
        <p>
          <strong>N'indiquez pas d'informations médicales dans votre message.</strong> Elles seront
          abordées en consultation ou par téléphone.
        </p>
      </section>

      <section>
        <h2>Qui reçoit vos données</h2>
        <p>
          Votre message est lu par le Dr Junes. Il n'est ni vendu, ni utilisé à des fins
          publicitaires. Deux prestataires techniques interviennent :
        </p>
        <ul>
          <li>Cloudflare, qui héberge le site et achemine le message ;</li>
          <li>Google, qui fournit la messagerie Gmail du cabinet.</li>
        </ul>
        <p>
          Ces sociétés américaines peuvent traiter des données hors de l'Union européenne. Ces
          transferts sont encadrés par le Data Privacy Framework ou par les clauses contractuelles
          types de la Commission européenne.
        </p>
      </section>

      <section>
        <h2>Durée de conservation</h2>
        <p>
          Les messages sont supprimés au plus tard 12 mois après le dernier échange. Le site
          lui-même n'en garde aucune copie.
        </p>
      </section>

      <section>
        <h2>Cookies et données techniques</h2>
        <p>
          Ce site ne dépose aucun cookie et n'utilise aucun outil de mesure d'audience ou de
          publicité. Votre adresse IP est traitée par Cloudflare pour afficher le site, le protéger
          et limiter les envois abusifs du formulaire.
        </p>
      </section>

      <section>
        <h2>Prise de rendez-vous</h2>
        <p>
          Les boutons de rendez-vous ouvrent le site de Doctolib, qui applique sa propre politique
          de confidentialité.
        </p>
      </section>

      <section>
        <h2>Vos droits</h2>
        <p>
          Vous pouvez demander l'accès à vos données, leur rectification, leur effacement ou la
          limitation de leur utilisation, et vous opposer à leur traitement, en écrivant à{" "}
          <a href={`mailto:${EMAIL}`}>{EMAIL}</a>. Si la réponse ne vous satisfait pas, vous pouvez
          adresser une réclamation à la{" "}
          <a href="https://www.cnil.fr/fr/plaintes" target="_blank" rel="noopener">
            CNIL
          </a>
          .
        </p>
      </section>
    </LegalPage>
  );
}
