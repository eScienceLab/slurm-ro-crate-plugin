ARG SLURM_VERSION=26.05.6
ARG ROCKY_VERSION=10
FROM giovtorres/slurm-docker:${SLURM_VERSION}-rl${ROCKY_VERSION}

# Install build deps and some demo tools
RUN dnf -y install --setopt=install_weak_deps=False cmake gcc-c++ curl environment-modules openmpi openmpi-devel R R-core && dnf clean all

# Copy plugin source and build
COPY ./lib /usr/local/src/slurm-ro-crate-plugin/lib
COPY ./CMakeLists.txt /usr/local/src/slurm-ro-crate-plugin
COPY ./slurm-ro-crate-plugin.cpp /usr/local/src/slurm-ro-crate-plugin
RUN cmake -S /usr/local/src/slurm-ro-crate-plugin -B /tmp/plugin-build -DBUILD_TESTING=OFF \
    && cmake --build /tmp/plugin-build \
    && cmake --install /tmp/plugin-build \
    && rm -rf /tmp/plugin-build /usr/local/src/slurm-ro-crate-plugin

# Configure cluster to use plugin
COPY demo-stack/plugstack.conf /etc/slurm/plugstack.conf
COPY demo-stack/cgroup.conf /etc/slurm/cgroup.conf

# Transfer crate data to fuseki on job end
COPY demo-stack/epilog-slurmctld.sh /usr/local/bin/ro-crate-epilog.sh
RUN chmod +x /usr/local/bin/ro-crate-epilog.sh \
    && echo 'EpilogSlurmctld=/usr/local/bin/ro-crate-epilog.sh' >> /etc/slurm/slurm.conf
