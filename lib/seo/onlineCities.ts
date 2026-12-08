export interface OnlineCityRoute {
  key: "pereira" | "armenia" | "cali" | "medellin" | "bogota";
  name: string;
  department: string;
  path: string;
}

export const ONLINE_CITY_ROUTES: readonly OnlineCityRoute[] = [
  {
    key: "pereira",
    name: "Pereira",
    department: "Risaralda",
    path: "/psicologo-online-pereira",
  },
  {
    key: "armenia",
    name: "Armenia",
    department: "Quindío",
    path: "/psicologo-online-armenia",
  },
  {
    key: "cali",
    name: "Cali",
    department: "Valle del Cauca",
    path: "/psicologo-online-cali",
  },
  {
    key: "medellin",
    name: "Medellín",
    department: "Antioquia",
    path: "/psicologo-online-medellin",
  },
  {
    key: "bogota",
    name: "Bogotá",
    department: "Bogotá D. C.",
    path: "/psicologo-online-bogota",
  },
] as const;
