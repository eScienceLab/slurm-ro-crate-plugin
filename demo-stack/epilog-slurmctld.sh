#!/bin/bash
job_id="$SLURM_JOB_ID"
crate="/var/lib/slurm-ro-crate/crates/${job_id}/ro-crate-metadata.json"
if [ ! -f "$crate" ]; then
  echo "ro-crate-epilog: no crate for job ${job_id} at ${crate}" >&2
  exit 1
fi
fuseki_password="$(cat /run/secrets/fuseki_admin_password 2>/dev/null)"
curl -sSf -m 5 -u "admin:${fuseki_password}" -H "Content-Type: application/ld+json" -T "$crate" "http://fuseki:3030/ds/data?graph=urn:job:${job_id}"
