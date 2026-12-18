#!/bin/bash
#SBATCH --job-name=primes-py
#SBATCH --time=00:03:00
#SBATCH --ntasks=1
#SBATCH --cpus-per-task=1

module load gcc/12.2.0

SIZE=${1:-small}

echo "Python prime benchmark"
echo "Size: $SIZE"
echo "Node: $(hostname)"
echo "CPUs: $SLURM_CPUS_PER_TASK"

python3 /examples/src/primes.py "$SIZE"