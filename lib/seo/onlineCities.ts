export interface OnlineCityRoute {
  key: "pereira" | "cali";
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
    key: "cali",
    name: "Cali",
    department: "Valle del Cauca",
    path: "/psicologo-online-cali",
  },
] as const;
