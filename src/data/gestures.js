export const gestures = [
    {
        id: 'E', name: { fr: 'Émergence', en: 'Emergence' }, symbol: 'δ',
        desc: { fr: 'Le surgissement du neuf. La capacité à varier.', en: 'The uprising of the new. The capacity to vary.' },
        color: 'text-warning', bgColor: 'bg-amber-50', borderColor: 'border-warning',
        role: { fr: "Introduire de l'énergie dans le système. Briser la symétrie.", en: "Introducing energy. Breaking symmetry." },
        danger: { fr: "Si E est trop fort sans Maintien, le système part en chaos (bruit blanc, psychose).", en: "Chaos (white noise) if too strong without Maintenance." },
        example: { fr: "Une idée géniale sous la douche, une mutation génétique, une insurrection.", en: "A brilliant idea in the shower, a genetic mutation." }
    },
    {
        id: 'M', name: { fr: 'Maintien', en: 'Maintenance' }, symbol: 'κ',
        desc: { fr: 'La résistance au temps. La mémoire.', in: 'Resistance to time. Memory.' },
        color: 'text-accent', bgColor: 'bg-blue-50', borderColor: 'border-accent',
        role: { fr: "Stabiliser la forme. Créer de la durée et de l'identité.", in: "Stabilizing form. Creating duration and identity." },
        danger: { fr: "Si M est trop fort, le système se sclérose (dogmatisme, bureaucratie, mort).", in: "Sclerosis (dogmatism, bureaucracy) if too strong." },
        example: { fr: "La mémoire à long terme, les institutions, la masse d'un objet.", in: "Long-term memory, institutions, mass." }
    },
    {
        id: 'P', name: { fr: 'Propagation', en: 'Propagation' }, symbol: 'j',
        desc: { fr: 'La transmission spatiale. L\'extension.', in: 'Spatial transmission. Extension.' },
        color: 'text-highlight', bgColor: 'bg-purple-50', borderColor: 'border-highlight',
        role: { fr: "Étendre l'influence. Universaliser la forme localement viable.", in: "Extending influence. Universalizing viable form." },
        danger: { fr: "Si P domine, le système devient viral, colonial ou totalitaire.", in: "Viral or totalitarian behavior if dominant." },
        example: { fr: "La lumière, la mode, la pédagogie, l'évangélisation.", in: "Light, fashion, pedagogy, evangelization." }
    },
    {
        id: 'R', name: { fr: 'Résidu', en: 'Residue' }, symbol: '[R]',
        desc: { fr: 'Ce qui reste et structure. La limite.', in: 'What remains and structures. The limit.' },
        color: 'text-danger', bgColor: 'bg-red-50', borderColor: 'border-danger',
        role: { fr: "Limiter et ancrer le réel. Rappeler que tout ne peut pas être dit.", in: "Limiting and anchoring reality. Reminding that not everything can be said." },
        danger: { fr: "Si R est nié, le système perd contact avec le réel (délire, bulle financière).", in: "Delirium or bubbles if denied." },
        example: { fr: "La gravité, la souffrance, la fatigue, les déchets nucléaires.", in: "Gravity, suffering, fatigue, waste." }
    }
];

export const operationalTensions = [
    { id: 'E-M', fr: 'Émergence vs Maintien', en: 'Emergence vs Maintenance', tension: { fr: 'Crise de l\'identité : le nouveau ($\delta$) menace toujours la mémoire existante ($\kappa$). Le Maintien juste doit absorber l\'Émergence sans se dissoudre.', en: 'Identity crisis: the new ($\delta$) always threatens existing memory ($\kappa$). Just Maintenance must absorb Emergence without dissolving.' }, pathology: { fr: 'Si $\\kappa > \\delta$: Dogmatisme. Si $\\delta > \\kappa$: Psychose/Chaos.', en: 'If $\\kappa > \\delta$: Dogmatisme. If $\\delta > \\kappa$: Psychosis/Chaos.' }, pathId: 'M' },
    { id: 'P-R', fr: 'Propagation vs Résidu', en: 'Propagation vs Residue', tension: { fr: 'Crise du Réel : la volonté d\'universaliser une forme ($j$) est confrontée à l\'irréductible limite locale ($[R]$). La Propagation viable s\'arrête au Résidu d\'autrui.', en: 'Reality Crisis: the will to universalize a form ($j$) is confronted with the irreducible local limit ($[R]$). Viable Propagation stops at the other\'s Residue.' }, pathology: { fr: 'Si $j > [R]$: Totalitarisme. Si $[R] > j$: Fragmentation/Isolation.', en: 'If $j > [R]$: Totalitarism. If $[R] > j$: Fragmentation/Isolation.' }, pathId: 'P' },
    { id: 'E-R', fr: 'Émergence vs Résidu', en: 'Emergence vs Residue', tension: { fr: 'Crise de la Liberté : l\'acte de création ($\delta$) doit intégrer la contrainte ($[R]$). Le $g_0$ (le vide fondateur) est la fusion de ces deux forces.', en: 'Freedom Crisis: the act of creation ($\delta$) must integrate the constraint ($[R]$). The $g_0$ (founding void) is the fusion of these two forces.' }, pathology: { fr: 'Si $\\delta$ nie $[R]$: Délire. Si $[R]$ nie $\\delta$: Stagnation/Dépression.', en: 'If $\\delta$ denies $[R]$: Delusion. If $[R]$ denies $\\delta$: Stagnation/Depression.' }, pathId: 'R' },
    { id: 'M-P', fr: 'Maintien vs Propagation', en: 'Maintenance vs Propagation', tension: { fr: 'Crise du Partage : la forme est-elle si rigide ($\kappa$) qu\'elle ne peut plus être transmise ($j$), ou si fluide ($j$) qu\'elle perd toute identité ($\kappa$)?', en: 'Sharing Crisis: Is the form so rigid ($\kappa$) it can no longer be transmitted ($j$), or so fluid ($j$) it loses all identity ($\kappa$)?', }, pathology: { fr: 'Si $\\kappa > j$: Culte Secret/Stérilité. Si $j > \\kappa$: Dissolution/Bruit.', en: 'If $\\kappa > j$: Secret Cult/Sterility. If $j > \\kappa$: Dissolution/Noise.' }, pathId: 'E' }
];

export const coreTensions = [
    { id: 'Vol 0 - Vol 6', fr: 'Axiome vs Vide', en: 'Axiom vs Void', desc: { fr: "Le gradient terminal : l'Axiome (g₀) est la genèse du manque, le Vide (H¹≠0) en est l'aboutissement reconnu. Viabilité = Habiter la question sans la saturer.", in: "The terminal gradient: the Axiom (g₀) is the genesis of lack, the Void (H¹≠0) is its recognized culmination. Viability = Inhabiting the question without saturating it." }, icon: "git-commit-horizontal" },
    { id: 'Vol 1 - Vol 2', fr: 'Physique vs Cognition', en: 'Physics vs Cognition', desc: { fr: "L'Isomorphisme : le monde est une pensée et la pensée est un monde. L'Esprit Topologique n'est qu'une instance de la Loi Physique.", in: "Isomorphism: the world is a thought and thought is a world. The Topological Mind is just an instance of Physical Law." }, icon: "code" },
    { id: 'Vol 3 - Vol 4', fr: 'Société vs Résonance', en: 'Society vs Resonance', desc: { fr: "L'Action Éthique : comment le collectif maintient sa structure (H¹=0) par l'application d'Opérateurs de Rigueur (Droit, $\\kappa$).", in: "Ethical Action: how the collective maintains its structure (H¹=0) by applying Rigour Operators (Law, $\\kappa$)." }, icon: "users" }
];
