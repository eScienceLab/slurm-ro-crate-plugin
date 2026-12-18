#!/bin/bash
#SBATCH --job-name=primes-mpi
#SBATCH --time=00:03:00
#SBATCH --ntasks=4
#SBATCH --cpus-per-task=1

module load mpi/openmpi-x86_64
module load gcc/9.3.0

SIZE=${1:-small}

echo "R MPI prime benchmark"
echo "Size: $SIZE"
echo "Node: $(hostname)"
echo "MPI tasks: $SLURM_NTASKS"

srun python3 /examples/src/primes.py "$SIZE"
