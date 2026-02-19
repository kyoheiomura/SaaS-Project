import { CompetitorReportClient } from "./client";

export default async function CompetitorReportPage({
  params,
}: {
  params: Promise<{ competitor: string }>;
}) {
  const { competitor } = await params;
  return <CompetitorReportClient slug={competitor} />;
}
