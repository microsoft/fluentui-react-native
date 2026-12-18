#ifndef FURN_FIXTURE_RENDER_STATE_H
#define FURN_FIXTURE_RENDER_STATE_H

#include <stdbool.h>
#include <stdatomic.h>
#include <stdlib.h>

_Static_assert(ATOMIC_LLONG_LOCK_FREE == 2, "Fixture render callbacks require lock-free atomics.");

typedef struct FurnFixtureRenderState {
  atomic_ullong value;
} FurnFixtureRenderState;

enum {
  FurnFixtureRenderPhaseMask = 3,
  FurnFixtureRenderPending = 1,
  FurnFixtureRenderDone = 2,
  FurnFixtureRenderNextGeneration = 4,
};

static inline FurnFixtureRenderState *FurnFixtureRenderCreate(void) {
  FurnFixtureRenderState *state = malloc(sizeof(*state));
  if (state) atomic_init(&state->value, 0);
  return state;
}

static inline void FurnFixtureRenderDestroy(FurnFixtureRenderState *state) {
  free(state);
}

static inline void FurnFixtureRenderBegin(FurnFixtureRenderState *state) {
  unsigned long long prior = atomic_load_explicit(&state->value, memory_order_relaxed);
  unsigned long long generation = (prior & ~(unsigned long long)FurnFixtureRenderPhaseMask) + FurnFixtureRenderNextGeneration;
  atomic_store_explicit(&state->value, generation | FurnFixtureRenderPending, memory_order_relaxed);
}

static inline unsigned long long FurnFixtureRenderSnapshot(FurnFixtureRenderState *state) {
  return atomic_load_explicit(&state->value, memory_order_relaxed);
}

static inline bool FurnFixtureRenderIsDone(FurnFixtureRenderState *state) {
  return (FurnFixtureRenderSnapshot(state) & FurnFixtureRenderPhaseMask) == FurnFixtureRenderDone;
}

static inline void FurnFixtureRenderComplete(FurnFixtureRenderState *state, unsigned long long snapshot) {
  if ((snapshot & FurnFixtureRenderPhaseMask) == FurnFixtureRenderPending) {
    unsigned long long done = (snapshot & ~(unsigned long long)FurnFixtureRenderPhaseMask) | FurnFixtureRenderDone;
    atomic_compare_exchange_strong_explicit(&state->value, &snapshot, done, memory_order_relaxed, memory_order_relaxed);
  }
}

static inline bool FurnFixtureRenderCancel(FurnFixtureRenderState *state) {
  unsigned long long prior = atomic_load_explicit(&state->value, memory_order_relaxed);
  if ((prior & FurnFixtureRenderPhaseMask) != FurnFixtureRenderPending) return false;
  unsigned long long idle = prior & ~(unsigned long long)FurnFixtureRenderPhaseMask;
  return atomic_compare_exchange_strong_explicit(&state->value, &prior, idle, memory_order_relaxed, memory_order_relaxed);
}

#endif
