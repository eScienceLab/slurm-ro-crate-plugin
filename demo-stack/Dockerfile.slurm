ARG SLURM_VERSION=26.05.6
ARG ROCKY_VERSION=10
FROM giovtorres/slurm-docker:${SLURM_VERSION}-rl${ROCKY_VERSION}

RUN dnf -y install cmake gcc-c++ && dnf clean all

COPY . /usr/local/src/slurm-ro-crate-plugin
RUN cmake -S /usr/local/src/slurm-ro-crate-plugin -B /tmp/plugin-build -DBUILD_TESTING=OFF \
    && cmake --build /tmp/plugin-build \
    && cmake --install /tmp/plugin-build \
    && rm -rf /tmp/plugin-build /usr/local/src/slurm-ro-crate-plugin

COPY demo-stack/plugstack.conf /etc/slurm/plugstack.conf
COPY demo-stack/cgroup.conf /etc/slurm/cgroup.conf
