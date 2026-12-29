/-!
# AboutConferenceCarousel carousel arithmetic

Follows `apps/web-app/src/components/sections/AboutConferenceCarousel.tsx`:

- the `photos` array and initial active index (lines 7-110), whose length is
  12 in the working tree this model follows;
- `move` (lines 145-149), the modular active-index step behind the
  prev/next buttons (lines 294-295, 307-308), arrow keys (lines 151-160) and
  swipe handler (lines 171-182);
- the slide layout arithmetic inside `photos.map` (lines 220-228 and 249):
  `distance`, `offset`, `isActive` and the horizontal percentage `x`.

Source read at 1f86d5b, with the uncommitted working-tree edit to
`AboutConferenceCarousel.tsx` that adds the five square collage photos
(count 12). The arithmetic transcribed here is unchanged by that edit.

Assumptions:

- `move` is only called with direction `1` or `-1` (key handler, swipe
  handler, and prev/next buttons).
- `activeIndex` always satisfies `0 ≤ activeIndex < photos.length` and
  `photos.length > 0` (`Invariant`).
- `index` passed to `distance`, `offset`, `isActive` and `x` is a `photos`
  array index, so `index < photos.length`.

`repeatNext` is not a source function: it applies `move _ 1` a given number
of times so the walk around the carousel can be stated as one theorem.

## Approximations

- over `State` apps/web-app/src/components/sections/AboutConferenceCarousel.tsx:7-110:
  `activeIndex` and `count` are unrestricted `Nat`s, while the React state
  `activeIndex` is a JS number and `count` is the fixed `photos.length` (12
  in the working tree); the theorems restrict states with `Invariant`.
- exact `init` apps/web-app/src/components/sections/AboutConferenceCarousel.tsx:110:
  `React.useState(0)` starts `activeIndex` at 0, with `count = photos.length`.
- exact `move` apps/web-app/src/components/sections/AboutConferenceCarousel.tsx:145-149:
  for the directions callers pass (`1` and `-1`) on states satisfying
  `Invariant`, `activeIndex + direction + count` lies in `[0, 2 * count]`,
  where Lean's `%` on nonnegative `Int`s gives the same number as JS `%`; the
  result is clamped with `Int.toNat`. For other directions (never passed by
  callers) JS `%` can return a negative index while the model's residue is
  always in `[0, count)`.
- exact `distance` apps/web-app/src/components/sections/AboutConferenceCarousel.tsx:221-223:
  `(index - activeIndex + photos.length) % photos.length` as
  `(index + count - activeIndex) % count`, matching JS when `Invariant` holds
  and `index < count` (the JS subtraction is then nonnegative).
- exact `offset` apps/web-app/src/components/sections/AboutConferenceCarousel.tsx:224-227:
  the `distance > Math.floor(photos.length / 2)` comparison as
  `distance > count / 2`, and the conditional `distance - photos.length` as
  `Int` subtraction.
- exact `isActive` apps/web-app/src/components/sections/AboutConferenceCarousel.tsx:228:
  `offset === 0` as Boolean equality `offset s index == 0`.
- exact `x` apps/web-app/src/components/sections/AboutConferenceCarousel.tsx:249:
  the percentage `-50 + offset * 85` as an integer.
- exact `move_keeps_invariant` apps/web-app/src/components/sections/AboutConferenceCarousel.tsx:145-149:
  the hypotheses `d = 1 ∨ d = -1` and `Invariant s` are the direction and
  in-range state that every caller keeps.
- exact `offset_half` apps/web-app/src/components/sections/AboutConferenceCarousel.tsx:224-227:
  the hypotheses `count = 2 * k` and `0 < k` stand for the even photo count
  (`photos.length = 12` in the working tree), where the strict `>` places the
  tie `distance = count / 2` on the positive side.
-/

namespace AboutConferenceCarousel

structure State where
  activeIndex : Nat
  count : Nat
deriving Repr, DecidableEq

/-- State validity: a non-empty carousel with the active index in range. -/
def Invariant (s : State) : Prop :=
  0 < s.count ∧ s.activeIndex < s.count

instance (s : State) : Decidable (Invariant s) := by
  unfold Invariant
  infer_instance

/-- The state before any interaction. -/
def init (count : Nat) : State := ⟨0, count⟩

/-- `move(direction)`: advance the active index by `direction`, wrapping at
`photos.length` (about line 147 of the source). -/
def move (s : State) (direction : Int) : State :=
  { s with
    activeIndex :=
      (((s.activeIndex : Int) + direction + (s.count : Int)) % (s.count : Int)).toNat }

/-- `distance = (index - activeIndex + photos.length) % photos.length`
(source lines 221-223). -/
def distance (s : State) (index : Nat) : Nat :=
  (index + s.count - s.activeIndex) % s.count

/-- `offset = distance > Math.floor(photos.length / 2) ? distance - photos.length : distance`
(source lines 224-227). -/
def offset (s : State) (index : Nat) : Int :=
  if distance s index > s.count / 2 then
    (distance s index : Int) - (s.count : Int)
  else
    (distance s index : Int)

/-- `isActive = offset === 0` (source line 228). -/
def isActive (s : State) (index : Nat) : Bool :=
  offset s index == 0

/-- `x: -50 + offset * 85` percent (source line 249). -/
def x (s : State) (index : Nat) : Int :=
  -50 + offset s index * 85

/-- Direction values passed to `move` by the carousel's controls. -/
def directions : List Int := [1, -1]

/-- States where `move` leaves `Invariant`, over all counts up to `n`. -/
def badPairs (n : Nat) : List (State × State) :=
  (List.range (n + 1)).flatMap fun count =>
    (List.range count).flatMap fun active =>
      let s : State := ⟨active, count⟩
      if Invariant s then
        directions.filterMap fun d =>
          let t := move s d
          if Invariant t then none else some (s, t)
      else []

-- `#eval badPairs 13` prints any counter-example; `#guard` fails the build while one exists.
#eval badPairs 13
#guard (badPairs 13).isEmpty

/-- Facts checked by the slide layout theorems for one state and index. -/
def OffsetSpec (s : State) (index : Nat) : Prop :=
  (offset s index = 0 ↔ index = s.activeIndex) ∧
  -((s.count / 2 : Nat) : Int) ≤ offset s index ∧
  offset s index ≤ ((s.count / 2 : Nat) : Int) ∧
  ((offset s index + (s.count : Int)).toNat) % s.count = distance s index ∧
  isActive s index = decide (index = s.activeIndex) ∧
  x s index = -50 + 85 * offset s index

instance (s : State) (index : Nat) : Decidable (OffsetSpec s index) := by
  unfold OffsetSpec
  infer_instance

/-- Pairs of state and index where `OffsetSpec` fails, for counts up to `n`. -/
def badOffsetPairs (n : Nat) : List (State × Nat) :=
  (List.range (n + 1)).flatMap fun count =>
    (List.range count).flatMap fun active =>
      let s : State := ⟨active, count⟩
      if Invariant s then
        (List.range count).filterMap fun index =>
          if OffsetSpec s index then none else some (s, index)
      else []

-- `#eval badOffsetPairs 14` prints any counter-example; `#guard` fails the build while one exists.
#eval badOffsetPairs 14
#guard (badOffsetPairs 14).isEmpty

/-- States reachable from `init count` in at most `steps` next/prev moves. -/
def reachable (count : Nat) : Nat → List State
  | 0 => [init count]
  | steps + 1 =>
    let states := reachable count steps
    (states ++ states.flatMap fun s => directions.map (move s)).eraseDups

#eval reachable 12 12
#guard (reachable 12 12).length == 12
#guard (List.range 12).all fun i => (reachable 12 12).any fun s => s.activeIndex == i
#guard (reachable 1 3).all fun s => s.activeIndex == 0

#guard offset ⟨0, 12⟩ 0 == 0
#guard offset ⟨0, 12⟩ 6 == 6
#guard offset ⟨0, 12⟩ 7 == -5
#guard offset ⟨0, 12⟩ 11 == -1
#guard x ⟨0, 12⟩ 7 == -475
#guard (move ⟨11, 12⟩ 1).activeIndex == 0
#guard (move ⟨0, 12⟩ (-1)).activeIndex == 11

/-- Iterate `move _ 1` `k` times; model-only helper for the walk theorem. -/
private def repeatNext (s : State) : Nat → State
  | 0 => s
  | k + 1 => move (repeatNext s k) 1

private theorem move_active_lt (s : State) (d : Int) (hs : Invariant s) :
    (move s d).activeIndex < s.count := by
  have hn : 0 < s.count := hs.1
  unfold move
  simp only
  exact (Int.toNat_lt (Int.emod_nonneg _ (by omega))).mpr
    (Int.emod_lt_of_pos _ (by omega))

private theorem next_prev_index (n a : Nat) (hn : 0 < n) (ha : a < n) :
    ((a + 1) % n + n - 1) % n = a := by
  by_cases h : a + 1 = n
  · subst h
    rw [Nat.mod_self]
    have hval : 0 + (a + 1) - 1 = a := by omega
    rw [hval]
    exact Nat.mod_eq_of_lt (by omega)
  · have hlt : a + 1 < n := by omega
    rw [Nat.mod_eq_of_lt hlt]
    have hval : a + 1 + n - 1 = a + n := by omega
    rw [hval, Nat.add_mod_right, Nat.mod_eq_of_lt ha]

private theorem prev_next_index (n a : Nat) (hn : 0 < n) (ha : a < n) :
    ((a + n - 1) % n + 1) % n = a := by
  by_cases h : a = 0
  · subst h
    have hsub : 0 + n - 1 < n := by omega
    rw [Nat.mod_eq_of_lt hsub]
    have hval : 0 + n - 1 + 1 = n := by omega
    rw [hval, Nat.mod_self]
  · have hpos : 0 < a := by omega
    have hval : a + n - 1 = (a - 1) + n := by omega
    rw [hval, Nat.add_mod_right, Nat.mod_eq_of_lt (by omega : a - 1 < n)]
    have hval2 : a - 1 + 1 = a := by omega
    rw [hval2, Nat.mod_eq_of_lt ha]

private theorem mod_add_cancel {n x y c : Nat} (hx : x < n) (hy : y < n)
    (h : (x + c) % n = (y + c) % n) : x = y := by
  have hk := (Nat.mod_eq_mod_iff (x := x + c) (y := y + c) (z := n)).mp h
  rcases hk with ⟨k1, k2, hk⟩
  have hcancel : x + k1 * n = y + k2 * n := by omega
  have hkeq : k1 = k2 := by
    by_cases hlt : k1 < k2
    · exfalso
      have hle : k1 + 1 ≤ k2 := Nat.succ_le_of_lt hlt
      have hmul : (k1 + 1) * n ≤ k2 * n := Nat.mul_le_mul_right n hle
      rw [Nat.succ_mul] at hmul
      omega
    · by_cases hgt : k2 < k1
      · exfalso
        have hle : k2 + 1 ≤ k1 := Nat.succ_le_of_lt hgt
        have hmul : (k2 + 1) * n ≤ k1 * n := Nat.mul_le_mul_right n hle
        rw [Nat.succ_mul] at hmul
        omega
      · omega
  subst hkeq
  omega

private theorem distance_injective (s : State) (i j : Nat) (hs : Invariant s)
    (hi : i < s.count) (hj : j < s.count) (h : distance s i = distance s j) : i = j := by
  have hn := hs.1
  have ha := hs.2
  unfold distance at h
  have h1 : i + s.count - s.activeIndex = i + (s.count - s.activeIndex) := by omega
  have h2 : j + s.count - s.activeIndex = j + (s.count - s.activeIndex) := by omega
  rw [h1, h2] at h
  exact mod_add_cancel hi hj h

private theorem distance_zero_iff (s : State) (i : Nat) (hs : Invariant s) (hi : i < s.count) :
    distance s i = 0 ↔ i = s.activeIndex := by
  have hn := hs.1
  have ha := hs.2
  unfold distance
  constructor
  · intro h
    have hdvd : s.count ∣ i + s.count - s.activeIndex := Nat.dvd_of_mod_eq_zero h
    rcases hdvd with ⟨k, hk⟩
    have hlow : 0 < i + s.count - s.activeIndex := by omega
    have hhigh : i + s.count - s.activeIndex < 2 * s.count := by omega
    have hkpos : 0 < k := by
      by_cases hk0 : k = 0
      · exfalso
        subst hk0
        simp at hk
        omega
      · omega
    have hklt : k < 2 := by
      by_cases hk2 : k < 2
      · exact hk2
      · exfalso
        have hkge : 2 ≤ k := by omega
        have hmul : 2 * s.count ≤ k * s.count := Nat.mul_le_mul_right s.count hkge
        have hk' : i + s.count - s.activeIndex = k * s.count := by rw [hk, Nat.mul_comm]
        omega
    have hk1 : k = 1 := by omega
    subst hk1
    simp at hk
    omega
  · intro h
    have hval : i + s.count - s.activeIndex = s.count := by omega
    rw [hval, Nat.mod_self]

theorem invariant_init (count : Nat) (h : 0 < count) : Invariant (init count) := by
  rw [Invariant]
  exact ⟨h, h⟩

theorem move_keeps_invariant (s : State) (d : Int) (hd : d = 1 ∨ d = -1)
    (hs : Invariant s) : Invariant (move s d) := by
  have _ := hd
  rw [Invariant]
  exact ⟨hs.1, move_active_lt s d hs⟩

theorem move_next (s : State) (hs : Invariant s) :
    (move s 1).activeIndex = (s.activeIndex + 1) % s.count := by
  have hn : 0 < s.count := hs.1
  have ha : s.activeIndex < s.count := hs.2
  unfold move
  simp only
  have hcast : ((s.activeIndex : Int) + 1 + (s.count : Int)) =
      (((s.activeIndex + 1 + s.count : Nat) : Int)) := by omega
  rw [hcast, ← Int.natCast_emod, Int.toNat_natCast]
  rw [Nat.add_mod_right]

theorem move_prev (s : State) (hs : Invariant s) :
    (move s (-1)).activeIndex = (s.activeIndex + s.count - 1) % s.count := by
  have hn : 0 < s.count := hs.1
  have ha : s.activeIndex < s.count := hs.2
  unfold move
  simp only
  have hcast : ((s.activeIndex : Int) + (-1) + (s.count : Int)) =
      (((s.activeIndex + s.count - 1 : Nat) : Int)) := by omega
  rw [hcast, ← Int.natCast_emod, Int.toNat_natCast]

theorem move_next_prev (s : State) (hs : Invariant s) :
    move (move s 1) (-1) = s := by
  have hn := hs.1
  have ha := hs.2
  have hs1 : Invariant (move s 1) := move_keeps_invariant s 1 (by decide) hs
  have hnext := move_next s hs
  have hprev := move_prev (move s 1) hs1
  have hcount : (move s 1).count = s.count := rfl
  rw [State.mk.injEq]
  constructor
  · rw [hprev]
    rw [hcount, hnext]
    exact next_prev_index s.count s.activeIndex hn ha
  · rfl

theorem move_prev_next (s : State) (hs : Invariant s) :
    move (move s (-1)) 1 = s := by
  have hn := hs.1
  have ha := hs.2
  have hsp : Invariant (move s (-1)) := move_keeps_invariant s (-1) (by decide) hs
  have hprev := move_prev s hs
  have hnext := move_next (move s (-1)) hsp
  have hcount : (move s (-1)).count = s.count := rfl
  rw [State.mk.injEq]
  constructor
  · rw [hnext]
    rw [hcount, hprev]
    exact prev_next_index s.count s.activeIndex hn ha
  · rfl

private theorem repeatNext_count (s : State) : ∀ k, (repeatNext s k).count = s.count
  | 0 => rfl
  | k + 1 => by
      change (move (repeatNext s k) 1).count = s.count
      exact repeatNext_count s k

private theorem repeatNext_invariant (s : State) (hs : Invariant s) :
    ∀ k, Invariant (repeatNext s k)
  | 0 => by simpa [repeatNext] using hs
  | k + 1 => by
      have hk := repeatNext_invariant s hs k
      change Invariant (move (repeatNext s k) 1)
      exact move_keeps_invariant _ 1 (by decide) hk

private theorem repeatNext_active (s : State) (hs : Invariant s) :
    ∀ k, (repeatNext s k).activeIndex = (s.activeIndex + k) % s.count
  | 0 => by
      have hz := Nat.mod_eq_of_lt hs.2
      simp [repeatNext, hz]
  | k + 1 => by
      have hk := repeatNext_active s hs k
      have hinv := repeatNext_invariant s hs k
      change (move (repeatNext s k) 1).activeIndex = (s.activeIndex + (k + 1)) % s.count
      rw [move_next (repeatNext s k) hinv]
      have hcount := repeatNext_count s k
      rw [hcount, hk, Nat.mod_add_mod]
      congr 1

theorem move_period (s : State) (hs : Invariant s) :
    (repeatNext s s.count).activeIndex = s.activeIndex := by
  rw [repeatNext_active s hs s.count, Nat.add_mod_right, Nat.mod_eq_of_lt hs.2]

theorem offset_zero_iff (s : State) (i : Nat) (hs : Invariant s) (hi : i < s.count) :
    offset s i = 0 ↔ i = s.activeIndex := by
  have hn := hs.1
  have hd : distance s i < s.count := Nat.mod_lt _ hn
  have hdz := distance_zero_iff s i hs hi
  unfold offset
  by_cases h : distance s i > s.count / 2
  · rw [ite_eq_left h]
    constructor
    · intro heq
      exfalso
      have hEq : (distance s i : Int) = (s.count : Int) := by omega
      have hEqNat : distance s i = s.count := Int.ofNat_inj.mp hEq
      omega
    · intro hia
      exfalso
      have hdist : distance s i = 0 := hdz.mpr hia
      omega
  · rw [ite_eq_right h, Int.ofNat_eq_zero, hdz]

theorem offset_range (s : State) (i : Nat) (hs : Invariant s) (hi : i < s.count) :
    -((s.count / 2 : Nat) : Int) ≤ offset s i ∧
      offset s i ≤ ((s.count / 2 : Nat) : Int) := by
  have hn := hs.1
  have hd : distance s i < s.count := Nat.mod_lt _ hn
  unfold offset
  by_cases h : distance s i > s.count / 2
  · rw [ite_eq_left h]
    constructor <;> omega
  · rw [ite_eq_right h]
    constructor <;> omega

theorem offset_congruent (s : State) (i : Nat) (hs : Invariant s) (hi : i < s.count) :
    ((offset s i + (s.count : Int)).toNat) % s.count = distance s i := by
  have hn := hs.1
  have hd : distance s i < s.count := Nat.mod_lt _ hn
  unfold offset
  by_cases h : distance s i > s.count / 2
  · rw [ite_eq_left h]
    have hcast : (distance s i : Int) - (s.count : Int) + (s.count : Int) =
        ((distance s i : Nat) : Int) := by omega
    rw [hcast, Int.toNat_natCast, Nat.mod_eq_of_lt hd]
  · rw [ite_eq_right h]
    have hcast : (distance s i : Int) + (s.count : Int) =
        ((distance s i + s.count : Nat) : Int) := by omega
    rw [hcast, Int.toNat_natCast, Nat.add_mod_right, Nat.mod_eq_of_lt hd]

theorem offset_injective (s : State) (i j : Nat) (hs : Invariant s)
    (hi : i < s.count) (hj : j < s.count) :
    offset s i = offset s j → i = j := by
  intro h
  have hn := hs.1
  have hdi : distance s i < s.count := Nat.mod_lt _ hn
  have hdj : distance s j < s.count := Nat.mod_lt _ hn
  have hdist : distance s i = distance s j := by
    unfold offset at h
    by_cases hci : distance s i > s.count / 2
    · by_cases hcj : distance s j > s.count / 2
      · rw [ite_eq_left hci, ite_eq_left hcj] at h; omega
      · rw [ite_eq_left hci, ite_eq_right hcj] at h; omega
    · by_cases hcj : distance s j > s.count / 2
      · rw [ite_eq_right hci, ite_eq_left hcj] at h; omega
      · rw [ite_eq_right hci, ite_eq_right hcj] at h; omega
  exact distance_injective s i j hs hi hj hdist

theorem offset_half (s : State) (i k : Nat) (hk : s.count = 2 * k) (hkpos : 0 < k)
    (hs : Invariant s) (hi : i < s.count) (hd : distance s i = k) :
    offset s i = (k : Int) := by
  have hnot : ¬ (distance s i > s.count / 2) := by omega
  unfold offset
  rw [ite_eq_right hnot, hd]

theorem isActive_iff (s : State) (i : Nat) (hs : Invariant s) (hi : i < s.count) :
    isActive s i = true ↔ i = s.activeIndex := by
  unfold isActive
  rw [beq_iff_eq]
  exact offset_zero_iff s i hs hi

theorem x_formula (s : State) (i : Nat) :
    x s i = -50 + 85 * offset s i := by
  unfold x
  rw [Int.mul_comm]

theorem x_active (s : State) (hs : Invariant s) :
    x s s.activeIndex = -50 := by
  have hz : offset s s.activeIndex = 0 :=
    (offset_zero_iff s s.activeIndex hs hs.2).mpr rfl
  unfold x
  rw [hz]
  simp

theorem x_injective (s : State) (i j : Nat) (hs : Invariant s)
    (hi : i < s.count) (hj : j < s.count) :
    x s i = x s j → i = j := by
  intro h
  have hoff : offset s i = offset s j := by
    unfold x at h
    omega
  exact offset_injective s i j hs hi hj hoff

private theorem invariant_init.witness : ∃ count, 0 < count :=
  ⟨1, by decide⟩

private theorem move_keeps_invariant.witness :
    ∃ (s : State) (d : Int), (d = 1 ∨ d = -1) ∧ Invariant s :=
  ⟨⟨0, 1⟩, 1, by decide, by decide⟩

private theorem move_next.witness : ∃ (s : State), Invariant s :=
  ⟨⟨0, 1⟩, by decide⟩

private theorem move_prev.witness : ∃ (s : State), Invariant s :=
  ⟨⟨0, 1⟩, by decide⟩

private theorem move_next_prev.witness : ∃ (s : State), Invariant s :=
  ⟨⟨0, 1⟩, by decide⟩

private theorem move_prev_next.witness : ∃ (s : State), Invariant s :=
  ⟨⟨0, 1⟩, by decide⟩

private theorem move_period.witness : ∃ (s : State), Invariant s :=
  ⟨⟨0, 1⟩, by decide⟩

private theorem offset_zero_iff.witness : ∃ (s : State) (i : Nat), Invariant s ∧ i < s.count :=
  ⟨⟨0, 2⟩, 0, by decide, by decide⟩

private theorem offset_range.witness : ∃ (s : State) (i : Nat), Invariant s ∧ i < s.count :=
  ⟨⟨0, 2⟩, 0, by decide, by decide⟩

private theorem offset_congruent.witness :
    ∃ (s : State) (i : Nat), Invariant s ∧ i < s.count :=
  ⟨⟨0, 2⟩, 0, by decide, by decide⟩

private theorem offset_injective.witness :
    ∃ (s : State) (i j : Nat),
      Invariant s ∧ i < s.count ∧ j < s.count ∧ offset s i = offset s j :=
  ⟨⟨0, 2⟩, 0, 0, by decide, by decide, by decide, by decide⟩

private theorem offset_half.witness :
    ∃ (s : State) (i k : Nat),
      s.count = 2 * k ∧ 0 < k ∧ Invariant s ∧ i < s.count ∧ distance s i = k :=
  ⟨⟨0, 2⟩, 1, 1, by decide, by decide, by decide, by decide, by decide⟩

private theorem isActive_iff.witness : ∃ (s : State) (i : Nat), Invariant s ∧ i < s.count :=
  ⟨⟨0, 2⟩, 0, by decide, by decide⟩

private theorem x_active.witness : ∃ (s : State), Invariant s :=
  ⟨⟨0, 1⟩, by decide⟩

private theorem x_injective.witness :
    ∃ (s : State) (i j : Nat),
      Invariant s ∧ i < s.count ∧ j < s.count ∧ x s i = x s j :=
  ⟨⟨0, 2⟩, 0, 0, by decide, by decide, by decide, by decide⟩

/-- One arithmetic query: photo count, active index, queried photo index, move direction. -/
abbrev Query := Nat × Nat × Nat × Int

/-- Hand-picked boundary queries at each guard and constant. -/
def vectors : List Query :=
  [ (1, 0, 0, 1), (1, 0, 0, -1),
    (2, 0, 0, 1), (2, 0, 1, -1), (2, 1, 0, 1), (2, 1, 1, -1),
    (3, 0, 2, -1), (3, 1, 0, -1),
    (4, 0, 2, 1), (4, 0, 3, -1), (4, 3, 0, 1),
    (12, 0, 0, 1), (12, 0, 11, -1), (12, 0, 6, 1), (12, 0, 7, -1),
    (12, 6, 0, 1), (12, 6, 6, -1), (12, 11, 11, 1), (12, 11, 0, -1),
    (13, 0, 6, 1), (13, 0, 7, -1) ]

/-- Return output `i` of SplitMix64 from seed 0, so every build draws the same inputs. -/
def splitMix (i : Nat) : UInt64 :=
  let z := (i.toUInt64 + 1) * 0x9E3779B97F4A7C15
  let z := (z ^^^ (z >>> 30)) * 0xBF58476D1CE4E5B9
  let z := (z ^^^ (z >>> 27)) * 0x94D049BB133111EB
  z ^^^ (z >>> 31)

/-- Return a number below `2 ^ bits` from outputs `i` and `i + 1`. -/
def draw (bits i : Nat) : Nat :=
  let a := (splitMix i).toNat
  let length := a % (bits + 1)
  if a / (bits + 1) % 8 = 0 then 2 ^ length - 1 else (splitMix (i + 1)).toNat % 2 ^ length

/-- Queries over the range the carousel callers can produce: `1 ≤ count`,
`active < count`, `index < count` (array index bounds and React state) and
direction `±1`. -/
def generated : List Query :=
  (List.range 1000).map fun k =>
    let count := 1 + draw 16 (4 * k) % 24
    let active := draw 16 (4 * k + 1) % count
    let index := draw 16 (4 * k + 2) % count
    let direction : Int := if draw 16 (4 * k + 3) % 2 = 0 then 1 else -1
    (count, active, index, direction)

/-- Print each input and the model's move and layout outputs on one line. -/
def printVectors (inputs : List Query) : IO Unit := do
  for (count, active, index, direction) in inputs do
    let s : State := ⟨active, count⟩
    IO.println s!"VECTOR count={count} active={active} index={index} dir={direction} moved={ (move s direction).activeIndex } distance={distance s index} offset={offset s index} isActive={isActive s index} x={x s index}"

-- The generated vectors are only counted here; the differential run prints them to a file.
#eval do
  IO.println s!"VECTORS {vectors.length} hand-picked, {generated.length} generated"
  printVectors vectors

end AboutConferenceCarousel
