export interface OnlineCityRoute {
  key: "pereira";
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
] as const;
