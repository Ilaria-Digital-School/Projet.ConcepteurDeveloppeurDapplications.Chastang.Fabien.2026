// Definition des types pour les requetes, reponses, handlers et middlewares
export type Req = {
  user?: { nom: string; role: "membre" | "gerante" };
  body?: unknown;
};
export type Rep = { code: number };
export type Handler = (req: Req) => Rep;
export type Middleware = (suivant: Handler) => Handler;

// Qui es-tu ?
export const authentification: Middleware = (suivant: Handler) => (req: Req) =>
  req.user ? suivant(req) : { code: 401 };

// As-tu le droit ?
export const exigerRole: (role: string) => Middleware =
  (role: string) => (suivant: Handler) => (req: Req) =>
    req.user?.role === role ? suivant(req) : { code: 403 };

// Le corps de la requete est-il correct ?
export const validerForme: Middleware = (suivant: Handler) => (req: Req) => {
  const b = req.body as { salle?: unknown; heure?: unknown } | undefined;
  return typeof b?.salle === "string" && typeof b?.heure === "number"
    ? suivant(req)
    : { code: 400 };
};

// Composeur de middlewares : on peut en empiler autant qu'on veut
export const chaine: (...middlewares: Middleware[]) => Middleware =
  (...middlewares: Middleware[]) =>
  (h: Handler) => middlewares.reduceRight((acc, m) => m(acc), h);

// Une route protegee : on l'ecrit une fois, on ne peut plus l'oublier

export const rapport: Handler = chaine(
  authentification,
  exigerRole("gerante"),
)(() => ({ code: 200 }));

export const reserver: Handler = chaine(
  authentification,
  validerForme,
)(() => ({ code: 201 }));

