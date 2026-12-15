// GET /api/conversion-proof — the site's own honest proof block (owner-accounts.md, Conversion parameters):
// proof is {usage, testimonials, showcase} each "live" or "off", plus hidden_outputs. The page renders only the
// blocks whose switch is "live" and never types a count, a comment or a name: the count is read here from the
// site's own D1 record of real (non-probe) completed results in the last 7 days.
import siteConfig from "../lib/site-config.json";

const CONFIG_PROOF = (siteConfig && siteConfig.conversion && siteConfig.conversion.proof) || {};
const SWITCH = (value) => (value === "live" ? "live" : "off");

const PROOF = {
  usage: SWITCH(CONFIG_PROOF.usage),
  testimonials: SWITCH(CONFIG_PROOF.testimonials),
  showcase: SWITCH(CONFIG_PROOF.showcase),
  hidden_outputs: Array.isArray(CONFIG_PROOF.hidden_outputs) ? CONFIG_PROOF.hidden_outputs : [],
};

const WINDOW_DAYS = 7;

const json = (body, status = 200) =>
  new Response(JSON.stringify(body), {
    status,
    headers: {
      "content-type": "application/json; charset=utf-8",
      "cache-control": "no-store",
    },
  });

export async function conversionProof(env) {
  const now = new Date();
  const from = new Date(now.getTime() - WINDOW_DAYS * 24 * 60 * 60 * 1000);

  // Only real results count: an automated browser's events carry probe: 1 (lib/shipsite-events.ts) and are never proof.
  let count = 0;
  let sessions = 0;
  if (PROOF.usage === "live" && env && env.DB) {
    try {
      const row = await env.DB.prepare(
        `SELECT
           SUM(CASE WHEN name = 'task_complete' THEN 1 ELSE 0 END) AS done,
           SUM(CASE WHEN name = 'task_start' THEN 1 ELSE 0 END) AS started
         FROM shipsite_events
          WHERE name IN ('task_complete', 'task_start')
            AND occurred_at >= ?
            AND props NOT LIKE '%"probe":1%'
            AND props NOT LIKE '%"probe": 1%'`
      )
        .bind(from.toISOString())
        .first();
      count = Number(row?.done || 0);
      sessions = Number(row?.started || 0);
    } catch {
      count = 0;
      sessions = 0;
    }
  }

  return json(
    {
      usage: {
        switch: PROOF.usage,
        window_days: WINDOW_DAYS,
        count,
        sessions,
        from: from.toISOString(),
        to: now.toISOString(),
      },
      testimonials: { switch: PROOF.testimonials, items: [] },
      showcase: { switch: PROOF.showcase, items: [] },
      hidden_outputs: PROOF.hidden_outputs,
    },
    200
  );
}
