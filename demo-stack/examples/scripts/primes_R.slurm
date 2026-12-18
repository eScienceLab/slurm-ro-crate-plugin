#!/bin/bash
#SBATCH --job-name=primes-R
#SBATCH --time=00:03:00
#SBATCH --ntasks=1
#SBATCH --cpus-per-task=1

module load hdf5/1.12.2

SIZE=${1:-small}

echo "R prime benchmark"
echo "Size: $SIZE"
echo "Node: $(hostname)"
echo "CPUs: $SLURM_CPUS_PER_TASK"

Rscript /examples/src/primes.R "$SIZE"
