import { Link } from 'react-router-dom';
import { useSynchro } from '../connexion/useConnexion.js';
import Icone from './Icone.jsx';

export default function IndicateurConnexion() {
  const { enLigne, enAttente, conflits, enCours, erreur } = useSynchro();
  return (
    <Link to="/synchronisation" className={`indicateur ${enLigne ? 'en-ligne' : 'hors-ligne'}`}>
      {/* L'annonce vit dans le lien : un rôle « status » sur le lien lui-même lui ferait perdre son nom. */}
      <span className="indicateur-etat" role="status" aria-live="polite">
        <Icone nom={enLigne ? 'enLigne' : 'horsLigne'} />
        <span>{enLigne ? (enCours ? 'Synchronisation' : 'En ligne') : 'Hors ligne'}</span>
        <span className="separateur" aria-hidden="true">·</span>
        <span>{enAttente === 0 ? 'Rien en attente' : `${enAttente} en attente`}</span>
        {conflits > 0 && (
          <>
            <span className="separateur" aria-hidden="true">·</span>
            <span className="indicateur-conflits">
              {conflits} conflit{conflits > 1 ? 's' : ''}
            </span>
          </>
        )}
        {enLigne && erreur && enAttente > 0 && (
          <>
            <span className="separateur" aria-hidden="true">·</span>
            <span className="indicateur-conflits">Envoi interrompu</span>
          </>
        )}
      </span>
    </Link>
  );
}
