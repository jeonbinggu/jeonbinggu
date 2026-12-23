import type { Metadata } from "next";
import CaseDetail from "@/components/CaseDetail";
import { nomos, nomosTroubles } from "@/data/nomos";
import { commitLabel, getGithubData } from "@/lib/github";

export const metadata: Metadata = {
  title: "NOMOS",
  description: nomos.lead,
};

export default async function NomosPage() {
  const { nomosCommits } = await getGithubData();

  return (
    <CaseDetail
      project={{
        ...nomos,
        facts: [
          ...nomos.facts,
          { label: "COMMITS", value: commitLabel(nomosCommits) },
        ],
      }}
      troubles={nomosTroubles}
      next={{ href: "/work/omechu", title: "오메추" }}
    />
  );
}
