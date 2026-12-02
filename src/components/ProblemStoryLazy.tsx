'use client';

import dynamic from 'next/dynamic';

/* ProblemStory est le seul composant qui utilise encore framer-motion : on le charge dans un
   morceau de code séparé, pour que la bibliothèque ne pèse pas sur le chargement initial.
   Le rendu serveur est conservé : le texte reste présent dans le HTML. */
const ProblemStory = dynamic(() => import('./ProblemStory'));

export default function ProblemStoryLazy() {
  return <ProblemStory />;
}
