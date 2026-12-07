#!/bin/bash
job_id="$SLURM_JOB_ID"
crate="/var/lib/slurm-ro-crate/crates/${job_id}/ro-crate-metadata.json"
[ -f "$crate" ] && curl -s -m 5 -T "$crate" "http://fuseki:3030/ds/data?graph=urn:job:${job_id}"
exit 0
