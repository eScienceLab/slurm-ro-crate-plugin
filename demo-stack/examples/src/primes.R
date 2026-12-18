
args <- commandArgs(trailingOnly = TRUE)

durations <- c(
  small = 5,
  medium = 20,
  large = 120
)

size <- if (length(args) > 0) tolower(args[1]) else "small"

if (!size %in% names(durations)) {
  stop("Usage: Rscript crunch.R [small|medium|large]")
}

crunch <- function(duration) {
  start <- proc.time()[["elapsed"]]
  n <- 100000
  total_primes <- 0

  repeat {
    # Sieve of Eratosthenes
    sieve <- rep(TRUE, n + 1)
    sieve[1:2] <- FALSE

    for (i in 2:floor(sqrt(n))) {
      if (sieve[i]) {
        sieve[seq(i * i, n, by = i)] <- FALSE
      }
    }

    total_primes <- total_primes + sum(sieve)
    n <- n + 10000

    elapsed <- proc.time()[["elapsed"]] - start

    if (elapsed >= duration) break
  }

  cat(sprintf("Finished in %.1f seconds\n", elapsed))
  cat(sprintf("Primes counted across runs: %s\n",
              format(total_primes, big.mark = ",")))
  cat(sprintf("Final search limit: %s\n",
              format(n, big.mark = ",")))
}

crunch(durations[[size]])
