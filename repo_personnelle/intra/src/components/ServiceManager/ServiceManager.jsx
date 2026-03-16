// Fichier: ServiceBuilder.jsx
// Objectif : Identifier et créer ComposantA, ComposantB et ComposantC
// Structure visuelle à décoder : A(BCB), A(BC), A(CC)
import './ServiceManager.css'
import { ComponentA } from '../Composant/A/ComponentA';
import {ComponentB} from '../Composant/B/ComponentB';
import {ComponentC} from '../Composant/C/ComponentC';

export default function ServiceBuilder() {
  return (
    <div className="container" style={{ padding: '30px' }}>

      {/* --- PREMIER BLOC : A ( B C B ) --- */}
      <ComponentA>
        <ComponentB></ComponentB>
        <ComponentC></ComponentC>
        <ComponentB></ComponentB>
      </ComponentA>

      {/* --- DEUXIÈME BLOC : A ( B C ) --- */}
      <ComponentA>
        <ComponentB></ComponentB>
        <CompnentC></CompnentC>
      </ComponentA>

      {/* --- TROISIÈME BLOC : A ( C C ) --- */}
      <ComponentA>
        <CompnentC></CompnentC>
        <CompnentC></CompnentC>
      </ComponentA>

    </div>
  );
}