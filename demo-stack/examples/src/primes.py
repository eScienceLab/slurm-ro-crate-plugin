
import time
import sys

DURATIONS = {
    "small": 5,
    "medium": 20,
    "large": 120,
}

def crunch(duration):
    start = time.perf_counter()
    n = 100_000
    total_primes = 0

    while time.perf_counter() - start < duration:
        # Sieve of Eratosthenes
        sieve = bytearray(b"\x01") * (n + 1)
        sieve[0:2] = b"\x00\x00"

        for i in range(2, int(n**0.5) + 1):
            if sieve[i]:
                sieve[i*i:n+1:i] = b"\x00" * (((n - i*i) // i) + 1)

        total_primes += sum(sieve)
        n += 10_000

    elapsed = time.perf_counter() - start

    print(f"Finished in {elapsed:.1f}s")
    print(f"Primes counted across runs: {total_primes:,}")
    print(f"Final search limit: {n:,}")


if __name__ == "__main__":
    size = sys.argv[1].lower() if len(sys.argv) > 1 else "small"

    if size not in DURATIONS:
        print("Usage: python crunch.py [small|medium|large]")
        sys.exit(1)

    crunch(DURATIONS[size])
