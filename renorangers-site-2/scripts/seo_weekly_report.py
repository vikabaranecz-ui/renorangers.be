#!/usr/bin/env python3
"""Deterministic, evidence-only Reno Rangers weekly SEO report."""
import json
import os
import subprocess
from datetime import datetime
from pathlib import Path
from zoneinfo import ZoneInfo
from urllib.parse import urlparse

def cell(v):
    return str(v if v is not None else "UNVERIFIED").replace("|", "\\|").replace("\n", " ")

def build(raw, digest):
    gsc = digest.get("gsc") or {}
    if gsc.get("error") or len(gsc.get("scoreboard") or []) != len(raw.get("keyword_targets") or []) or not gsc.get("scoreboard"):
        raise ValueError("Missing or incomplete GSC keyword scoreboard")
    rows = gsc["scoreboard"]
    ads = raw.get("google_ads") or {}
    local = ads.get("antwerp_province")
    demand = {str(r.get("keyword") or "").casefold(): r for r in local} if isinstance(local, list) else {}
    mappings = {}
    for r in (raw.get("gsc") or {}).get("current_query_pages", []):
        mappings.setdefault(str(r.get("query") or "").casefold(), []).append(r)
    near = sorted([r for r in rows if isinstance(r.get("position"), (int,float)) and 5 < r["position"] <= 15 and r.get("impressions",0)>0], key=lambda r:r["impressions"], reverse=True)
    lines = ["## Notification summary", "- Status: MONITOR",
             f"- Goal progress: Top 5 {gsc['top5_raw']}/{len(rows)} (original list {gsc.get('core_top5')}/{gsc.get('core_total')})",
             "- Sprint: Commercial keyword audit — no paid AI",
             "- Result: Evidence report only; no website edits.",
             "- Review PR: None", "- Published: None", "",
             "## KPI and sources",
             f"Top 5 with at least 10 impressions: {gsc['top5_at_least_10_impressions']}/{len(rows)}",
             f"GSC period: {gsc.get('current_period')}",
             "Keyword Planner geography: Antwerp province (not Antwerp city or exact service radius). Advertising competition is not organic difficulty.",
             "GSC absence does not prove no rankings or demand.",
             "", f"## All {len(rows)} target keywords",
             "| Keyword | Expected URL | Observed pages | Position | Impressions | Clicks | Confidence | Antwerp monthly estimate | 3-month trend % |",
             "|---|---|---|---:|---:|---:|---|---:|---:|"]
    for r in rows:
        key = str(r.get("keyword") or "").casefold()
        d = demand.get(key, {})
        observed = sorted(mappings.get(key, []), key=lambda x:x.get("impressions") or 0, reverse=True)
        urls = "; ".join(urlparse(str(x.get("page") or "")).path or "/" for x in observed[:3]) or "not observed"
        vals = [r["keyword"],r.get("expected_url"),urls,r.get("position"),r.get("impressions"),r.get("clicks"),r.get("confidence"),d.get("avg_monthly_searches"),d.get("trend_3m_vs_prior_3m_pct")]
        lines.append("| " + " | ".join(map(cell,vals)) + " |")
    lines += ["", "## Prioritized actions"]
    lines += [f"- Review {cell(r['keyword'])}: average position {r['position']}, {r['impressions']} impressions; verify intent and mapping before editing." for r in near] or ["- No observed near-wins in positions 6–15."]
    lines += ["- Prioritize bathroom, total renovation and contractor service journeys in Antwerp; retain separate architect/partner track.",
              "- Paid-only bathroom landing page remains protected; assess a distinct organic page only when evidence and approval justify it.",
              "- Review calculator and lead attribution. Qualified organic leads, competitor strength, GBP and AI recommendations: NOT MEASURED unless independently verified.",
              "- Effort proposal: commercial 35%, local SEO 25%, authority 20%, GEO 15%, technical 5%.",
              "- No new pages, redirects or production content changes made.",
              "", "## Mapping observations (not proof of cannibalization)", "```json",json.dumps(gsc.get("potential_page_mapping_conflicts"),ensure_ascii=False,indent=2),"```",
              "", "## Local demand opportunities", "```json",json.dumps((digest.get("keyword_planner") or {}).get("antwerp_top_relevant",[])[:15],ensure_ascii=False,indent=2),"```"]
    return "\n".join(lines), near

def main():
    raw=json.loads(Path("seo-weekly-context.json").read_text())
    digest=json.loads(Path("seo-weekly-context-compact.json").read_text())
    body,near=build(raw,digest)
    today=datetime.now(ZoneInfo("Europe/Brussels")).date().isoformat()
    repo=os.environ["GITHUB_REPOSITORY"]
    run=os.environ["GITHUB_RUN_ID"]
    body += f"\n\nEvidence and indexing audit: https://github.com/{repo}/actions/runs/{run}\n"
    report=Path("seo-weekly-report.md")
    report.write_text(body,encoding="utf-8")
    issues=json.loads(subprocess.check_output(["gh","issue","list","--repo",repo,"--state","all","--search",f'"SEO Weekly — {today}" in:title',"--limit","50","--json","title,url"],text=True))
    existing=[i for i in issues if i["title"].startswith(f"SEO Weekly — {today} —")]
    if existing:
        print("Existing issue retained:",existing[0]["url"])
    else:
        subprocess.run(["gh","issue","create","--repo",repo,"--title",f"SEO Weekly — {today} — MONITOR","--body-file",str(report)],check=True)
    gsc=digest["gsc"]
    summary=[f"Reno Rangers SEO — {today}",f"KPI: {gsc['top5_raw']}/{gsc['kpi_total']} Top 5; {gsc['top5_at_least_10_impressions']} with at least 10 impressions","Focus: Commercial keyword audit","Rankings: "+(", ".join(f"{r['keyword']} {r['position']}" for r in near[:3]) or "No observed near-wins"),"Action: Read-only evidence report; no website changes","Result: Analysis only; no paid AI API",f"Evidence: https://github.com/{repo}/actions/runs/{run}"]
    Path("seo-telegram-summary.txt").write_text("\n".join(summary),encoding="utf-8")

if __name__=="__main__":
    main()
