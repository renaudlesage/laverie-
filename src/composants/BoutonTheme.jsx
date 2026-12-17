import { createContext, useContext } from 'react';
import Icone from './Icone.jsx';

export const ThemeContext = createContext(null);

// Affichage : Auto (suit l'appareil), Clair (plein soleil) ou Sombre (QG de nuit).
// Le bouton montre le choix en cours ; un toucher passe au suivant.
const LIBELLE = { auto: 'Auto', clair: 'Clair', sombre: 'Sombre' };

export default function BoutonTheme() {
  const { choix, basculer } = useContext(ThemeContext);
  return (
    <button
      type="button"
      className="bouton bouton-discret"
      onClick={basculer}
      title={`Affichage : ${LIBELLE[choix]}. Auto suit l’appareil, Clair ou Sombre au choix.`}
    >
      <Icone nom={choix} />
      <span className="libelle-icone">{LIBELLE[choix]}</span>
    </button>
  );
}
