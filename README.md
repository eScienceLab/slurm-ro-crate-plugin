# Slurm RO-Crate Plugin

This repository contains a Slurm plugin (SPANK) which enables the automatic generation of RO-Crate metadata for jobs submitted to a Slurm workload manager. The plugin captures job information and outputs it in the RO-Crate format.

The intention is to focus on the gathering of 'green metrics' and in particular to support aspects of applying for green standard certification such as the following requirement of GreenDiSC:

```
## Inventory of computing workflow hotspots

There is an inventory of the biggest resource users (e.g. based on number of jobs, longest jobs, highest total CPU time, most memory used) on the RCI. It can be individual users with particularly high usage, or the most popular widely used pipelines.
```

## Prerequisites

* CMake >= 3.24
* A C++20 compiler
* Slurm development headers (`libslurm-dev` on Debian/Ubuntu)

## Repo structure

The repository is structured as follows:

- **slurm-ro-crate-plugin.cpp** Source code for the SPANK plugin
- **demo-stack**: A docker compose stack for testing the plugin with a Slurm queue and Sampo-UI web interface
- **lib** Bundled third-party headers
- **tests** Integration tests for the plugin
- **reference** Reference material for the plugin
- **build** Build directory for compiling the plugin (empty by default)

## Installation
To compile the Slurm RO-Crate plugin, follow these steps:

```bash
cmake -S . -B build
cmake --build build
```

To install the plugin, run the following command:

```bash
sudo cmake --install build
```

Then configure the Slurm instance to load the plugin by adding the following line to the `plugstack.conf` file

```diff
+ required /usr/local/lib/slurm/slurm-ro-crate-plugin.so output_dir=/tmp/spank-crates
```

## Demo Stack

The demo stack is a docker compose setup that includes a Slurm workload manager and the Sampo-UI web interface for visualising RO-Crate metadata. To run the demo stack, execute the following command:

```bash
cd demo-stack
docker compose up --build -d
```

To view the Sampo-UI interface, open your web browser and navigate to `http://localhost:3006`. This will be empty at first.

To begin populating the database and visualizing RO-Crate metadata, submit a job to the Slurm queue using the `sbatch` command. Some examples;

```bash
docker compose exec slurm bash
> srun hostname 
> sbatch --wrap=$'module load python'
> sbatch /examples/scripts/primes_R.slurm
```

The RO-Crate metadata will be generated and stored in the output directory. You can then refresh the Sampo-UI interface to see the newly generated metadata.

### Demo stack structure

The demo stack has the following components:
- **slurm**: The Slurm workload manager, which handles job scheduling and execution.
- **fuseki**: An Apache Jena Fuseki server that serves as a SPARQL endpoint for storing and querying RO-Crate metadata.
- **sampo-ui**: A web interface for visualizing RO-Crate metadata stored in the Fuseki server.
