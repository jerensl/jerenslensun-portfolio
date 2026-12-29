// Lean compiler output
// Module: Model.AboutConferenceCarousel
// Imports: public import Init public meta import Init
#include <lean/lean.h>
#if defined(__clang__)
#pragma clang diagnostic ignored "-Wunused-parameter"
#pragma clang diagnostic ignored "-Wunused-label"
#elif defined(__GNUC__) && !defined(__CLANG__)
#pragma GCC diagnostic ignored "-Wunused-parameter"
#pragma GCC diagnostic ignored "-Wunused-label"
#pragma GCC diagnostic ignored "-Wunused-but-set-variable"
#endif
#ifdef __cplusplus
extern "C" {
#endif
lean_object* lean_mk_empty_array_with_capacity(lean_object*);
lean_object* lean_nat_to_int(lean_object*);
lean_object* lean_int_neg(lean_object*);
lean_object* lean_array_to_list(lean_object*);
lean_object* l_List_foldl___at___00Array_appendList_spec__0___redArg(lean_object*, lean_object*);
uint8_t lean_nat_dec_lt(lean_object*, lean_object*);
lean_object* l_List_range(lean_object*);
lean_object* lean_nat_shiftr(lean_object*, lean_object*);
lean_object* lean_nat_add(lean_object*, lean_object*);
lean_object* lean_nat_sub(lean_object*, lean_object*);
lean_object* lean_nat_mod(lean_object*, lean_object*);
lean_object* lean_int_sub(lean_object*, lean_object*);
lean_object* lean_int_mul(lean_object*, lean_object*);
lean_object* lean_int_add(lean_object*, lean_object*);
uint8_t lean_int_dec_eq(lean_object*, lean_object*);
uint8_t lean_nat_dec_eq(lean_object*, lean_object*);
uint8_t lean_int_dec_le(lean_object*, lean_object*);
lean_object* l_Int_toNat(lean_object*);
lean_object* lean_array_push(lean_object*, lean_object*);
lean_object* lean_int_emod(lean_object*, lean_object*);
lean_object* l_Nat_reprFast(lean_object*);
lean_object* lean_string_length(lean_object*);
lean_object* l_List_reverse___redArg(lean_object*);
lean_object* lean_string_append(lean_object*, lean_object*);
lean_object* l_Int_repr(lean_object*);
lean_object* lean_string_push(lean_object*, uint32_t);
lean_object* lean_get_stdout();
lean_object* lean_nat_mul(lean_object*, lean_object*);
uint64_t lean_uint64_of_nat(lean_object*);
uint64_t lean_uint64_add(uint64_t, uint64_t);
uint64_t lean_uint64_mul(uint64_t, uint64_t);
uint64_t lean_uint64_shift_right(uint64_t, uint64_t);
uint64_t lean_uint64_xor(uint64_t, uint64_t);
lean_object* lean_uint64_to_nat(uint64_t);
lean_object* lean_nat_div(lean_object*, lean_object*);
lean_object* lean_nat_pow(lean_object*, lean_object*);
lean_object* l_List_eraseDupsBy___redArg(lean_object*, lean_object*);
lean_object* l_List_appendTR___redArg(lean_object*, lean_object*);
static const lean_string_object lp_model_AboutConferenceCarousel_instReprState_repr___redArg___closed__0_value = {.m_header = {.m_rc = 0, .m_cs_sz = 0, .m_other = 0, .m_tag = 249}, .m_size = 3, .m_capacity = 3, .m_length = 2, .m_data = "{ "};
static const lean_object* lp_model_AboutConferenceCarousel_instReprState_repr___redArg___closed__0 = (const lean_object*)&lp_model_AboutConferenceCarousel_instReprState_repr___redArg___closed__0_value;
static const lean_string_object lp_model_AboutConferenceCarousel_instReprState_repr___redArg___closed__1_value = {.m_header = {.m_rc = 0, .m_cs_sz = 0, .m_other = 0, .m_tag = 249}, .m_size = 12, .m_capacity = 12, .m_length = 11, .m_data = "activeIndex"};
static const lean_object* lp_model_AboutConferenceCarousel_instReprState_repr___redArg___closed__1 = (const lean_object*)&lp_model_AboutConferenceCarousel_instReprState_repr___redArg___closed__1_value;
static const lean_ctor_object lp_model_AboutConferenceCarousel_instReprState_repr___redArg___closed__2_value = {.m_header = {.m_rc = 0, .m_cs_sz = sizeof(lean_ctor_object) + sizeof(void*)*1 + 0, .m_other = 1, .m_tag = 3}, .m_objs = {((lean_object*)&lp_model_AboutConferenceCarousel_instReprState_repr___redArg___closed__1_value)}};
static const lean_object* lp_model_AboutConferenceCarousel_instReprState_repr___redArg___closed__2 = (const lean_object*)&lp_model_AboutConferenceCarousel_instReprState_repr___redArg___closed__2_value;
static const lean_ctor_object lp_model_AboutConferenceCarousel_instReprState_repr___redArg___closed__3_value = {.m_header = {.m_rc = 0, .m_cs_sz = sizeof(lean_ctor_object) + sizeof(void*)*2 + 0, .m_other = 2, .m_tag = 5}, .m_objs = {((lean_object*)(((size_t)(0) << 1) | 1)),((lean_object*)&lp_model_AboutConferenceCarousel_instReprState_repr___redArg___closed__2_value)}};
static const lean_object* lp_model_AboutConferenceCarousel_instReprState_repr___redArg___closed__3 = (const lean_object*)&lp_model_AboutConferenceCarousel_instReprState_repr___redArg___closed__3_value;
static const lean_string_object lp_model_AboutConferenceCarousel_instReprState_repr___redArg___closed__4_value = {.m_header = {.m_rc = 0, .m_cs_sz = 0, .m_other = 0, .m_tag = 249}, .m_size = 5, .m_capacity = 5, .m_length = 4, .m_data = " := "};
static const lean_object* lp_model_AboutConferenceCarousel_instReprState_repr___redArg___closed__4 = (const lean_object*)&lp_model_AboutConferenceCarousel_instReprState_repr___redArg___closed__4_value;
static const lean_ctor_object lp_model_AboutConferenceCarousel_instReprState_repr___redArg___closed__5_value = {.m_header = {.m_rc = 0, .m_cs_sz = sizeof(lean_ctor_object) + sizeof(void*)*1 + 0, .m_other = 1, .m_tag = 3}, .m_objs = {((lean_object*)&lp_model_AboutConferenceCarousel_instReprState_repr___redArg___closed__4_value)}};
static const lean_object* lp_model_AboutConferenceCarousel_instReprState_repr___redArg___closed__5 = (const lean_object*)&lp_model_AboutConferenceCarousel_instReprState_repr___redArg___closed__5_value;
static const lean_ctor_object lp_model_AboutConferenceCarousel_instReprState_repr___redArg___closed__6_value = {.m_header = {.m_rc = 0, .m_cs_sz = sizeof(lean_ctor_object) + sizeof(void*)*2 + 0, .m_other = 2, .m_tag = 5}, .m_objs = {((lean_object*)&lp_model_AboutConferenceCarousel_instReprState_repr___redArg___closed__3_value),((lean_object*)&lp_model_AboutConferenceCarousel_instReprState_repr___redArg___closed__5_value)}};
static const lean_object* lp_model_AboutConferenceCarousel_instReprState_repr___redArg___closed__6 = (const lean_object*)&lp_model_AboutConferenceCarousel_instReprState_repr___redArg___closed__6_value;
static lean_once_cell_t lp_model_AboutConferenceCarousel_instReprState_repr___redArg___closed__7_once = LEAN_ONCE_CELL_INITIALIZER;
static lean_object* lp_model_AboutConferenceCarousel_instReprState_repr___redArg___closed__7;
static const lean_string_object lp_model_AboutConferenceCarousel_instReprState_repr___redArg___closed__8_value = {.m_header = {.m_rc = 0, .m_cs_sz = 0, .m_other = 0, .m_tag = 249}, .m_size = 2, .m_capacity = 2, .m_length = 1, .m_data = ","};
static const lean_object* lp_model_AboutConferenceCarousel_instReprState_repr___redArg___closed__8 = (const lean_object*)&lp_model_AboutConferenceCarousel_instReprState_repr___redArg___closed__8_value;
static const lean_ctor_object lp_model_AboutConferenceCarousel_instReprState_repr___redArg___closed__9_value = {.m_header = {.m_rc = 0, .m_cs_sz = sizeof(lean_ctor_object) + sizeof(void*)*1 + 0, .m_other = 1, .m_tag = 3}, .m_objs = {((lean_object*)&lp_model_AboutConferenceCarousel_instReprState_repr___redArg___closed__8_value)}};
static const lean_object* lp_model_AboutConferenceCarousel_instReprState_repr___redArg___closed__9 = (const lean_object*)&lp_model_AboutConferenceCarousel_instReprState_repr___redArg___closed__9_value;
static const lean_string_object lp_model_AboutConferenceCarousel_instReprState_repr___redArg___closed__10_value = {.m_header = {.m_rc = 0, .m_cs_sz = 0, .m_other = 0, .m_tag = 249}, .m_size = 6, .m_capacity = 6, .m_length = 5, .m_data = "count"};
static const lean_object* lp_model_AboutConferenceCarousel_instReprState_repr___redArg___closed__10 = (const lean_object*)&lp_model_AboutConferenceCarousel_instReprState_repr___redArg___closed__10_value;
static const lean_ctor_object lp_model_AboutConferenceCarousel_instReprState_repr___redArg___closed__11_value = {.m_header = {.m_rc = 0, .m_cs_sz = sizeof(lean_ctor_object) + sizeof(void*)*1 + 0, .m_other = 1, .m_tag = 3}, .m_objs = {((lean_object*)&lp_model_AboutConferenceCarousel_instReprState_repr___redArg___closed__10_value)}};
static const lean_object* lp_model_AboutConferenceCarousel_instReprState_repr___redArg___closed__11 = (const lean_object*)&lp_model_AboutConferenceCarousel_instReprState_repr___redArg___closed__11_value;
static lean_once_cell_t lp_model_AboutConferenceCarousel_instReprState_repr___redArg___closed__12_once = LEAN_ONCE_CELL_INITIALIZER;
static lean_object* lp_model_AboutConferenceCarousel_instReprState_repr___redArg___closed__12;
static const lean_string_object lp_model_AboutConferenceCarousel_instReprState_repr___redArg___closed__13_value = {.m_header = {.m_rc = 0, .m_cs_sz = 0, .m_other = 0, .m_tag = 249}, .m_size = 3, .m_capacity = 3, .m_length = 2, .m_data = " }"};
static const lean_object* lp_model_AboutConferenceCarousel_instReprState_repr___redArg___closed__13 = (const lean_object*)&lp_model_AboutConferenceCarousel_instReprState_repr___redArg___closed__13_value;
static lean_once_cell_t lp_model_AboutConferenceCarousel_instReprState_repr___redArg___closed__14_once = LEAN_ONCE_CELL_INITIALIZER;
static lean_object* lp_model_AboutConferenceCarousel_instReprState_repr___redArg___closed__14;
static lean_once_cell_t lp_model_AboutConferenceCarousel_instReprState_repr___redArg___closed__15_once = LEAN_ONCE_CELL_INITIALIZER;
static lean_object* lp_model_AboutConferenceCarousel_instReprState_repr___redArg___closed__15;
static const lean_ctor_object lp_model_AboutConferenceCarousel_instReprState_repr___redArg___closed__16_value = {.m_header = {.m_rc = 0, .m_cs_sz = sizeof(lean_ctor_object) + sizeof(void*)*1 + 0, .m_other = 1, .m_tag = 3}, .m_objs = {((lean_object*)&lp_model_AboutConferenceCarousel_instReprState_repr___redArg___closed__0_value)}};
static const lean_object* lp_model_AboutConferenceCarousel_instReprState_repr___redArg___closed__16 = (const lean_object*)&lp_model_AboutConferenceCarousel_instReprState_repr___redArg___closed__16_value;
static const lean_ctor_object lp_model_AboutConferenceCarousel_instReprState_repr___redArg___closed__17_value = {.m_header = {.m_rc = 0, .m_cs_sz = sizeof(lean_ctor_object) + sizeof(void*)*1 + 0, .m_other = 1, .m_tag = 3}, .m_objs = {((lean_object*)&lp_model_AboutConferenceCarousel_instReprState_repr___redArg___closed__13_value)}};
static const lean_object* lp_model_AboutConferenceCarousel_instReprState_repr___redArg___closed__17 = (const lean_object*)&lp_model_AboutConferenceCarousel_instReprState_repr___redArg___closed__17_value;
LEAN_EXPORT lean_object* lp_model_AboutConferenceCarousel_instReprState_repr___redArg(lean_object*);
LEAN_EXPORT lean_object* lp_model_AboutConferenceCarousel_instReprState_repr(lean_object*, lean_object*);
LEAN_EXPORT lean_object* lp_model_AboutConferenceCarousel_instReprState_repr___boxed(lean_object*, lean_object*);
static const lean_closure_object lp_model_AboutConferenceCarousel_instReprState___closed__0_value = {.m_header = {.m_rc = 0, .m_cs_sz = sizeof(lean_closure_object) + sizeof(void*)*0, .m_other = 0, .m_tag = 245}, .m_fun = (void*)lp_model_AboutConferenceCarousel_instReprState_repr___boxed, .m_arity = 2, .m_num_fixed = 0, .m_objs = {} };
static const lean_object* lp_model_AboutConferenceCarousel_instReprState___closed__0 = (const lean_object*)&lp_model_AboutConferenceCarousel_instReprState___closed__0_value;
LEAN_EXPORT const lean_object* lp_model_AboutConferenceCarousel_instReprState = (const lean_object*)&lp_model_AboutConferenceCarousel_instReprState___closed__0_value;
LEAN_EXPORT uint8_t lp_model_AboutConferenceCarousel_instDecidableEqState_decEq(lean_object*, lean_object*);
LEAN_EXPORT lean_object* lp_model_AboutConferenceCarousel_instDecidableEqState_decEq___boxed(lean_object*, lean_object*);
LEAN_EXPORT uint8_t lp_model_AboutConferenceCarousel_instDecidableEqState(lean_object*, lean_object*);
LEAN_EXPORT lean_object* lp_model_AboutConferenceCarousel_instDecidableEqState___boxed(lean_object*, lean_object*);
LEAN_EXPORT uint8_t lp_model_AboutConferenceCarousel_instDecidableInvariant(lean_object*);
LEAN_EXPORT lean_object* lp_model_AboutConferenceCarousel_instDecidableInvariant___boxed(lean_object*);
LEAN_EXPORT lean_object* lp_model_AboutConferenceCarousel_init(lean_object*);
LEAN_EXPORT lean_object* lp_model_AboutConferenceCarousel_move(lean_object*, lean_object*);
LEAN_EXPORT lean_object* lp_model_AboutConferenceCarousel_move___boxed(lean_object*, lean_object*);
LEAN_EXPORT lean_object* lp_model_AboutConferenceCarousel_distance(lean_object*, lean_object*);
LEAN_EXPORT lean_object* lp_model_AboutConferenceCarousel_distance___boxed(lean_object*, lean_object*);
LEAN_EXPORT lean_object* lp_model_AboutConferenceCarousel_offset(lean_object*, lean_object*);
LEAN_EXPORT lean_object* lp_model_AboutConferenceCarousel_offset___boxed(lean_object*, lean_object*);
static lean_once_cell_t lp_model_AboutConferenceCarousel_isActive___closed__0_once = LEAN_ONCE_CELL_INITIALIZER;
static lean_object* lp_model_AboutConferenceCarousel_isActive___closed__0;
LEAN_EXPORT uint8_t lp_model_AboutConferenceCarousel_isActive(lean_object*, lean_object*);
LEAN_EXPORT lean_object* lp_model_AboutConferenceCarousel_isActive___boxed(lean_object*, lean_object*);
static lean_once_cell_t lp_model_AboutConferenceCarousel_x___closed__0_once = LEAN_ONCE_CELL_INITIALIZER;
static lean_object* lp_model_AboutConferenceCarousel_x___closed__0;
static lean_once_cell_t lp_model_AboutConferenceCarousel_x___closed__1_once = LEAN_ONCE_CELL_INITIALIZER;
static lean_object* lp_model_AboutConferenceCarousel_x___closed__1;
static lean_once_cell_t lp_model_AboutConferenceCarousel_x___closed__2_once = LEAN_ONCE_CELL_INITIALIZER;
static lean_object* lp_model_AboutConferenceCarousel_x___closed__2;
LEAN_EXPORT lean_object* lp_model_AboutConferenceCarousel_x(lean_object*, lean_object*);
LEAN_EXPORT lean_object* lp_model_AboutConferenceCarousel_x___boxed(lean_object*, lean_object*);
static lean_once_cell_t lp_model_AboutConferenceCarousel_directions___closed__0_once = LEAN_ONCE_CELL_INITIALIZER;
static lean_object* lp_model_AboutConferenceCarousel_directions___closed__0;
static lean_once_cell_t lp_model_AboutConferenceCarousel_directions___closed__1_once = LEAN_ONCE_CELL_INITIALIZER;
static lean_object* lp_model_AboutConferenceCarousel_directions___closed__1;
static lean_once_cell_t lp_model_AboutConferenceCarousel_directions___closed__2_once = LEAN_ONCE_CELL_INITIALIZER;
static lean_object* lp_model_AboutConferenceCarousel_directions___closed__2;
static lean_once_cell_t lp_model_AboutConferenceCarousel_directions___closed__3_once = LEAN_ONCE_CELL_INITIALIZER;
static lean_object* lp_model_AboutConferenceCarousel_directions___closed__3;
LEAN_EXPORT lean_object* lp_model_AboutConferenceCarousel_directions;
LEAN_EXPORT lean_object* lp_model_List_filterMapTR_go___at___00AboutConferenceCarousel_badPairs_spec__0(lean_object*, lean_object*, lean_object*);
static const lean_array_object lp_model___private_Init_Data_List_Impl_0__List_flatMapTR_go___at___00AboutConferenceCarousel_badPairs_spec__1___closed__0_value = {.m_header = {.m_rc = 0, .m_cs_sz = sizeof(lean_array_object) + sizeof(void*)*0, .m_other = 0, .m_tag = 246}, .m_size = 0, .m_capacity = 0, .m_data = {}};
static const lean_object* lp_model___private_Init_Data_List_Impl_0__List_flatMapTR_go___at___00AboutConferenceCarousel_badPairs_spec__1___closed__0 = (const lean_object*)&lp_model___private_Init_Data_List_Impl_0__List_flatMapTR_go___at___00AboutConferenceCarousel_badPairs_spec__1___closed__0_value;
LEAN_EXPORT lean_object* lp_model___private_Init_Data_List_Impl_0__List_flatMapTR_go___at___00AboutConferenceCarousel_badPairs_spec__1(lean_object*, lean_object*, lean_object*);
LEAN_EXPORT lean_object* lp_model___private_Init_Data_List_Impl_0__List_flatMapTR_go___at___00AboutConferenceCarousel_badPairs_spec__2(lean_object*, lean_object*);
LEAN_EXPORT lean_object* lp_model_AboutConferenceCarousel_badPairs(lean_object*);
LEAN_EXPORT lean_object* lp_model_AboutConferenceCarousel_badPairs___boxed(lean_object*);
LEAN_EXPORT uint8_t lp_model_AboutConferenceCarousel_instDecidableOffsetSpec(lean_object*, lean_object*);
LEAN_EXPORT lean_object* lp_model_AboutConferenceCarousel_instDecidableOffsetSpec___boxed(lean_object*, lean_object*);
LEAN_EXPORT lean_object* lp_model_List_filterMapTR_go___at___00AboutConferenceCarousel_badOffsetPairs_spec__0(lean_object*, lean_object*, lean_object*);
static const lean_array_object lp_model___private_Init_Data_List_Impl_0__List_flatMapTR_go___at___00AboutConferenceCarousel_badOffsetPairs_spec__1___closed__0_value = {.m_header = {.m_rc = 0, .m_cs_sz = sizeof(lean_array_object) + sizeof(void*)*0, .m_other = 0, .m_tag = 246}, .m_size = 0, .m_capacity = 0, .m_data = {}};
static const lean_object* lp_model___private_Init_Data_List_Impl_0__List_flatMapTR_go___at___00AboutConferenceCarousel_badOffsetPairs_spec__1___closed__0 = (const lean_object*)&lp_model___private_Init_Data_List_Impl_0__List_flatMapTR_go___at___00AboutConferenceCarousel_badOffsetPairs_spec__1___closed__0_value;
LEAN_EXPORT lean_object* lp_model___private_Init_Data_List_Impl_0__List_flatMapTR_go___at___00AboutConferenceCarousel_badOffsetPairs_spec__1(lean_object*, lean_object*, lean_object*);
LEAN_EXPORT lean_object* lp_model___private_Init_Data_List_Impl_0__List_flatMapTR_go___at___00AboutConferenceCarousel_badOffsetPairs_spec__2(lean_object*, lean_object*);
LEAN_EXPORT lean_object* lp_model_AboutConferenceCarousel_badOffsetPairs(lean_object*);
LEAN_EXPORT lean_object* lp_model_AboutConferenceCarousel_badOffsetPairs___boxed(lean_object*);
static const lean_closure_object lp_model_List_eraseDups___at___00AboutConferenceCarousel_reachable_spec__2___closed__0_value = {.m_header = {.m_rc = 0, .m_cs_sz = sizeof(lean_closure_object) + sizeof(void*)*0, .m_other = 0, .m_tag = 245}, .m_fun = (void*)lp_model_AboutConferenceCarousel_instDecidableEqState_decEq___boxed, .m_arity = 2, .m_num_fixed = 0, .m_objs = {} };
static const lean_object* lp_model_List_eraseDups___at___00AboutConferenceCarousel_reachable_spec__2___closed__0 = (const lean_object*)&lp_model_List_eraseDups___at___00AboutConferenceCarousel_reachable_spec__2___closed__0_value;
LEAN_EXPORT lean_object* lp_model_List_eraseDups___at___00AboutConferenceCarousel_reachable_spec__2(lean_object*);
LEAN_EXPORT lean_object* lp_model_List_mapTR_loop___at___00AboutConferenceCarousel_reachable_spec__0(lean_object*, lean_object*, lean_object*);
LEAN_EXPORT lean_object* lp_model___private_Init_Data_List_Impl_0__List_flatMapTR_go___at___00AboutConferenceCarousel_reachable_spec__1(lean_object*, lean_object*);
static const lean_array_object lp_model_AboutConferenceCarousel_reachable___closed__0_value = {.m_header = {.m_rc = 0, .m_cs_sz = sizeof(lean_array_object) + sizeof(void*)*0, .m_other = 0, .m_tag = 246}, .m_size = 0, .m_capacity = 0, .m_data = {}};
static const lean_object* lp_model_AboutConferenceCarousel_reachable___closed__0 = (const lean_object*)&lp_model_AboutConferenceCarousel_reachable___closed__0_value;
LEAN_EXPORT lean_object* lp_model_AboutConferenceCarousel_reachable(lean_object*, lean_object*);
LEAN_EXPORT lean_object* lp_model_AboutConferenceCarousel_reachable___boxed(lean_object*, lean_object*);
LEAN_EXPORT lean_object* lp_model___private_Model_AboutConferenceCarousel_0__AboutConferenceCarousel_repeatNext(lean_object*, lean_object*);
LEAN_EXPORT lean_object* lp_model___private_Model_AboutConferenceCarousel_0__AboutConferenceCarousel_repeatNext___boxed(lean_object*, lean_object*);
LEAN_EXPORT lean_object* lp_model___private_Model_AboutConferenceCarousel_0__AboutConferenceCarousel_reachable_match__1_splitter___redArg(lean_object*, lean_object*, lean_object*);
LEAN_EXPORT lean_object* lp_model___private_Model_AboutConferenceCarousel_0__AboutConferenceCarousel_reachable_match__1_splitter___redArg___boxed(lean_object*, lean_object*, lean_object*);
LEAN_EXPORT lean_object* lp_model___private_Model_AboutConferenceCarousel_0__AboutConferenceCarousel_reachable_match__1_splitter(lean_object*, lean_object*, lean_object*, lean_object*);
LEAN_EXPORT lean_object* lp_model___private_Model_AboutConferenceCarousel_0__AboutConferenceCarousel_reachable_match__1_splitter___boxed(lean_object*, lean_object*, lean_object*, lean_object*);
static lean_once_cell_t lp_model_AboutConferenceCarousel_vectors___closed__0_once = LEAN_ONCE_CELL_INITIALIZER;
static lean_object* lp_model_AboutConferenceCarousel_vectors___closed__0;
static lean_once_cell_t lp_model_AboutConferenceCarousel_vectors___closed__1_once = LEAN_ONCE_CELL_INITIALIZER;
static lean_object* lp_model_AboutConferenceCarousel_vectors___closed__1;
static lean_once_cell_t lp_model_AboutConferenceCarousel_vectors___closed__2_once = LEAN_ONCE_CELL_INITIALIZER;
static lean_object* lp_model_AboutConferenceCarousel_vectors___closed__2;
static lean_once_cell_t lp_model_AboutConferenceCarousel_vectors___closed__3_once = LEAN_ONCE_CELL_INITIALIZER;
static lean_object* lp_model_AboutConferenceCarousel_vectors___closed__3;
static lean_once_cell_t lp_model_AboutConferenceCarousel_vectors___closed__4_once = LEAN_ONCE_CELL_INITIALIZER;
static lean_object* lp_model_AboutConferenceCarousel_vectors___closed__4;
static lean_once_cell_t lp_model_AboutConferenceCarousel_vectors___closed__5_once = LEAN_ONCE_CELL_INITIALIZER;
static lean_object* lp_model_AboutConferenceCarousel_vectors___closed__5;
static lean_once_cell_t lp_model_AboutConferenceCarousel_vectors___closed__6_once = LEAN_ONCE_CELL_INITIALIZER;
static lean_object* lp_model_AboutConferenceCarousel_vectors___closed__6;
static lean_once_cell_t lp_model_AboutConferenceCarousel_vectors___closed__7_once = LEAN_ONCE_CELL_INITIALIZER;
static lean_object* lp_model_AboutConferenceCarousel_vectors___closed__7;
static lean_once_cell_t lp_model_AboutConferenceCarousel_vectors___closed__8_once = LEAN_ONCE_CELL_INITIALIZER;
static lean_object* lp_model_AboutConferenceCarousel_vectors___closed__8;
static lean_once_cell_t lp_model_AboutConferenceCarousel_vectors___closed__9_once = LEAN_ONCE_CELL_INITIALIZER;
static lean_object* lp_model_AboutConferenceCarousel_vectors___closed__9;
static lean_once_cell_t lp_model_AboutConferenceCarousel_vectors___closed__10_once = LEAN_ONCE_CELL_INITIALIZER;
static lean_object* lp_model_AboutConferenceCarousel_vectors___closed__10;
static lean_once_cell_t lp_model_AboutConferenceCarousel_vectors___closed__11_once = LEAN_ONCE_CELL_INITIALIZER;
static lean_object* lp_model_AboutConferenceCarousel_vectors___closed__11;
static lean_once_cell_t lp_model_AboutConferenceCarousel_vectors___closed__12_once = LEAN_ONCE_CELL_INITIALIZER;
static lean_object* lp_model_AboutConferenceCarousel_vectors___closed__12;
static lean_once_cell_t lp_model_AboutConferenceCarousel_vectors___closed__13_once = LEAN_ONCE_CELL_INITIALIZER;
static lean_object* lp_model_AboutConferenceCarousel_vectors___closed__13;
static lean_once_cell_t lp_model_AboutConferenceCarousel_vectors___closed__14_once = LEAN_ONCE_CELL_INITIALIZER;
static lean_object* lp_model_AboutConferenceCarousel_vectors___closed__14;
static lean_once_cell_t lp_model_AboutConferenceCarousel_vectors___closed__15_once = LEAN_ONCE_CELL_INITIALIZER;
static lean_object* lp_model_AboutConferenceCarousel_vectors___closed__15;
static lean_once_cell_t lp_model_AboutConferenceCarousel_vectors___closed__16_once = LEAN_ONCE_CELL_INITIALIZER;
static lean_object* lp_model_AboutConferenceCarousel_vectors___closed__16;
static lean_once_cell_t lp_model_AboutConferenceCarousel_vectors___closed__17_once = LEAN_ONCE_CELL_INITIALIZER;
static lean_object* lp_model_AboutConferenceCarousel_vectors___closed__17;
static lean_once_cell_t lp_model_AboutConferenceCarousel_vectors___closed__18_once = LEAN_ONCE_CELL_INITIALIZER;
static lean_object* lp_model_AboutConferenceCarousel_vectors___closed__18;
static lean_once_cell_t lp_model_AboutConferenceCarousel_vectors___closed__19_once = LEAN_ONCE_CELL_INITIALIZER;
static lean_object* lp_model_AboutConferenceCarousel_vectors___closed__19;
static lean_once_cell_t lp_model_AboutConferenceCarousel_vectors___closed__20_once = LEAN_ONCE_CELL_INITIALIZER;
static lean_object* lp_model_AboutConferenceCarousel_vectors___closed__20;
static lean_once_cell_t lp_model_AboutConferenceCarousel_vectors___closed__21_once = LEAN_ONCE_CELL_INITIALIZER;
static lean_object* lp_model_AboutConferenceCarousel_vectors___closed__21;
static lean_once_cell_t lp_model_AboutConferenceCarousel_vectors___closed__22_once = LEAN_ONCE_CELL_INITIALIZER;
static lean_object* lp_model_AboutConferenceCarousel_vectors___closed__22;
static lean_once_cell_t lp_model_AboutConferenceCarousel_vectors___closed__23_once = LEAN_ONCE_CELL_INITIALIZER;
static lean_object* lp_model_AboutConferenceCarousel_vectors___closed__23;
static lean_once_cell_t lp_model_AboutConferenceCarousel_vectors___closed__24_once = LEAN_ONCE_CELL_INITIALIZER;
static lean_object* lp_model_AboutConferenceCarousel_vectors___closed__24;
static lean_once_cell_t lp_model_AboutConferenceCarousel_vectors___closed__25_once = LEAN_ONCE_CELL_INITIALIZER;
static lean_object* lp_model_AboutConferenceCarousel_vectors___closed__25;
static lean_once_cell_t lp_model_AboutConferenceCarousel_vectors___closed__26_once = LEAN_ONCE_CELL_INITIALIZER;
static lean_object* lp_model_AboutConferenceCarousel_vectors___closed__26;
static lean_once_cell_t lp_model_AboutConferenceCarousel_vectors___closed__27_once = LEAN_ONCE_CELL_INITIALIZER;
static lean_object* lp_model_AboutConferenceCarousel_vectors___closed__27;
static lean_once_cell_t lp_model_AboutConferenceCarousel_vectors___closed__28_once = LEAN_ONCE_CELL_INITIALIZER;
static lean_object* lp_model_AboutConferenceCarousel_vectors___closed__28;
static lean_once_cell_t lp_model_AboutConferenceCarousel_vectors___closed__29_once = LEAN_ONCE_CELL_INITIALIZER;
static lean_object* lp_model_AboutConferenceCarousel_vectors___closed__29;
static lean_once_cell_t lp_model_AboutConferenceCarousel_vectors___closed__30_once = LEAN_ONCE_CELL_INITIALIZER;
static lean_object* lp_model_AboutConferenceCarousel_vectors___closed__30;
static lean_once_cell_t lp_model_AboutConferenceCarousel_vectors___closed__31_once = LEAN_ONCE_CELL_INITIALIZER;
static lean_object* lp_model_AboutConferenceCarousel_vectors___closed__31;
static lean_once_cell_t lp_model_AboutConferenceCarousel_vectors___closed__32_once = LEAN_ONCE_CELL_INITIALIZER;
static lean_object* lp_model_AboutConferenceCarousel_vectors___closed__32;
static lean_once_cell_t lp_model_AboutConferenceCarousel_vectors___closed__33_once = LEAN_ONCE_CELL_INITIALIZER;
static lean_object* lp_model_AboutConferenceCarousel_vectors___closed__33;
static lean_once_cell_t lp_model_AboutConferenceCarousel_vectors___closed__34_once = LEAN_ONCE_CELL_INITIALIZER;
static lean_object* lp_model_AboutConferenceCarousel_vectors___closed__34;
static lean_once_cell_t lp_model_AboutConferenceCarousel_vectors___closed__35_once = LEAN_ONCE_CELL_INITIALIZER;
static lean_object* lp_model_AboutConferenceCarousel_vectors___closed__35;
static lean_once_cell_t lp_model_AboutConferenceCarousel_vectors___closed__36_once = LEAN_ONCE_CELL_INITIALIZER;
static lean_object* lp_model_AboutConferenceCarousel_vectors___closed__36;
static lean_once_cell_t lp_model_AboutConferenceCarousel_vectors___closed__37_once = LEAN_ONCE_CELL_INITIALIZER;
static lean_object* lp_model_AboutConferenceCarousel_vectors___closed__37;
static lean_once_cell_t lp_model_AboutConferenceCarousel_vectors___closed__38_once = LEAN_ONCE_CELL_INITIALIZER;
static lean_object* lp_model_AboutConferenceCarousel_vectors___closed__38;
static lean_once_cell_t lp_model_AboutConferenceCarousel_vectors___closed__39_once = LEAN_ONCE_CELL_INITIALIZER;
static lean_object* lp_model_AboutConferenceCarousel_vectors___closed__39;
static lean_once_cell_t lp_model_AboutConferenceCarousel_vectors___closed__40_once = LEAN_ONCE_CELL_INITIALIZER;
static lean_object* lp_model_AboutConferenceCarousel_vectors___closed__40;
static lean_once_cell_t lp_model_AboutConferenceCarousel_vectors___closed__41_once = LEAN_ONCE_CELL_INITIALIZER;
static lean_object* lp_model_AboutConferenceCarousel_vectors___closed__41;
static lean_once_cell_t lp_model_AboutConferenceCarousel_vectors___closed__42_once = LEAN_ONCE_CELL_INITIALIZER;
static lean_object* lp_model_AboutConferenceCarousel_vectors___closed__42;
static lean_once_cell_t lp_model_AboutConferenceCarousel_vectors___closed__43_once = LEAN_ONCE_CELL_INITIALIZER;
static lean_object* lp_model_AboutConferenceCarousel_vectors___closed__43;
static lean_once_cell_t lp_model_AboutConferenceCarousel_vectors___closed__44_once = LEAN_ONCE_CELL_INITIALIZER;
static lean_object* lp_model_AboutConferenceCarousel_vectors___closed__44;
static lean_once_cell_t lp_model_AboutConferenceCarousel_vectors___closed__45_once = LEAN_ONCE_CELL_INITIALIZER;
static lean_object* lp_model_AboutConferenceCarousel_vectors___closed__45;
static lean_once_cell_t lp_model_AboutConferenceCarousel_vectors___closed__46_once = LEAN_ONCE_CELL_INITIALIZER;
static lean_object* lp_model_AboutConferenceCarousel_vectors___closed__46;
static lean_once_cell_t lp_model_AboutConferenceCarousel_vectors___closed__47_once = LEAN_ONCE_CELL_INITIALIZER;
static lean_object* lp_model_AboutConferenceCarousel_vectors___closed__47;
static lean_once_cell_t lp_model_AboutConferenceCarousel_vectors___closed__48_once = LEAN_ONCE_CELL_INITIALIZER;
static lean_object* lp_model_AboutConferenceCarousel_vectors___closed__48;
static lean_once_cell_t lp_model_AboutConferenceCarousel_vectors___closed__49_once = LEAN_ONCE_CELL_INITIALIZER;
static lean_object* lp_model_AboutConferenceCarousel_vectors___closed__49;
static lean_once_cell_t lp_model_AboutConferenceCarousel_vectors___closed__50_once = LEAN_ONCE_CELL_INITIALIZER;
static lean_object* lp_model_AboutConferenceCarousel_vectors___closed__50;
static lean_once_cell_t lp_model_AboutConferenceCarousel_vectors___closed__51_once = LEAN_ONCE_CELL_INITIALIZER;
static lean_object* lp_model_AboutConferenceCarousel_vectors___closed__51;
static lean_once_cell_t lp_model_AboutConferenceCarousel_vectors___closed__52_once = LEAN_ONCE_CELL_INITIALIZER;
static lean_object* lp_model_AboutConferenceCarousel_vectors___closed__52;
static lean_once_cell_t lp_model_AboutConferenceCarousel_vectors___closed__53_once = LEAN_ONCE_CELL_INITIALIZER;
static lean_object* lp_model_AboutConferenceCarousel_vectors___closed__53;
static lean_once_cell_t lp_model_AboutConferenceCarousel_vectors___closed__54_once = LEAN_ONCE_CELL_INITIALIZER;
static lean_object* lp_model_AboutConferenceCarousel_vectors___closed__54;
static lean_once_cell_t lp_model_AboutConferenceCarousel_vectors___closed__55_once = LEAN_ONCE_CELL_INITIALIZER;
static lean_object* lp_model_AboutConferenceCarousel_vectors___closed__55;
static lean_once_cell_t lp_model_AboutConferenceCarousel_vectors___closed__56_once = LEAN_ONCE_CELL_INITIALIZER;
static lean_object* lp_model_AboutConferenceCarousel_vectors___closed__56;
static lean_once_cell_t lp_model_AboutConferenceCarousel_vectors___closed__57_once = LEAN_ONCE_CELL_INITIALIZER;
static lean_object* lp_model_AboutConferenceCarousel_vectors___closed__57;
static lean_once_cell_t lp_model_AboutConferenceCarousel_vectors___closed__58_once = LEAN_ONCE_CELL_INITIALIZER;
static lean_object* lp_model_AboutConferenceCarousel_vectors___closed__58;
static lean_once_cell_t lp_model_AboutConferenceCarousel_vectors___closed__59_once = LEAN_ONCE_CELL_INITIALIZER;
static lean_object* lp_model_AboutConferenceCarousel_vectors___closed__59;
static lean_once_cell_t lp_model_AboutConferenceCarousel_vectors___closed__60_once = LEAN_ONCE_CELL_INITIALIZER;
static lean_object* lp_model_AboutConferenceCarousel_vectors___closed__60;
static lean_once_cell_t lp_model_AboutConferenceCarousel_vectors___closed__61_once = LEAN_ONCE_CELL_INITIALIZER;
static lean_object* lp_model_AboutConferenceCarousel_vectors___closed__61;
static lean_once_cell_t lp_model_AboutConferenceCarousel_vectors___closed__62_once = LEAN_ONCE_CELL_INITIALIZER;
static lean_object* lp_model_AboutConferenceCarousel_vectors___closed__62;
static lean_once_cell_t lp_model_AboutConferenceCarousel_vectors___closed__63_once = LEAN_ONCE_CELL_INITIALIZER;
static lean_object* lp_model_AboutConferenceCarousel_vectors___closed__63;
static lean_once_cell_t lp_model_AboutConferenceCarousel_vectors___closed__64_once = LEAN_ONCE_CELL_INITIALIZER;
static lean_object* lp_model_AboutConferenceCarousel_vectors___closed__64;
static lean_once_cell_t lp_model_AboutConferenceCarousel_vectors___closed__65_once = LEAN_ONCE_CELL_INITIALIZER;
static lean_object* lp_model_AboutConferenceCarousel_vectors___closed__65;
static lean_once_cell_t lp_model_AboutConferenceCarousel_vectors___closed__66_once = LEAN_ONCE_CELL_INITIALIZER;
static lean_object* lp_model_AboutConferenceCarousel_vectors___closed__66;
static lean_once_cell_t lp_model_AboutConferenceCarousel_vectors___closed__67_once = LEAN_ONCE_CELL_INITIALIZER;
static lean_object* lp_model_AboutConferenceCarousel_vectors___closed__67;
static lean_once_cell_t lp_model_AboutConferenceCarousel_vectors___closed__68_once = LEAN_ONCE_CELL_INITIALIZER;
static lean_object* lp_model_AboutConferenceCarousel_vectors___closed__68;
static lean_once_cell_t lp_model_AboutConferenceCarousel_vectors___closed__69_once = LEAN_ONCE_CELL_INITIALIZER;
static lean_object* lp_model_AboutConferenceCarousel_vectors___closed__69;
LEAN_EXPORT lean_object* lp_model_AboutConferenceCarousel_vectors;
LEAN_EXPORT uint64_t lp_model_AboutConferenceCarousel_splitMix(lean_object*);
LEAN_EXPORT lean_object* lp_model_AboutConferenceCarousel_splitMix___boxed(lean_object*);
LEAN_EXPORT lean_object* lp_model_AboutConferenceCarousel_draw(lean_object*, lean_object*);
LEAN_EXPORT lean_object* lp_model_AboutConferenceCarousel_draw___boxed(lean_object*, lean_object*);
LEAN_EXPORT lean_object* lp_model_List_mapTR_loop___at___00AboutConferenceCarousel_generated_spec__0(lean_object*, lean_object*);
static lean_once_cell_t lp_model_AboutConferenceCarousel_generated___closed__0_once = LEAN_ONCE_CELL_INITIALIZER;
static lean_object* lp_model_AboutConferenceCarousel_generated___closed__0;
static lean_once_cell_t lp_model_AboutConferenceCarousel_generated___closed__1_once = LEAN_ONCE_CELL_INITIALIZER;
static lean_object* lp_model_AboutConferenceCarousel_generated___closed__1;
LEAN_EXPORT lean_object* lp_model_AboutConferenceCarousel_generated;
LEAN_EXPORT lean_object* lp_model_IO_print___at___00IO_println___at___00AboutConferenceCarousel_printVectors_spec__0_spec__0(lean_object*);
LEAN_EXPORT lean_object* lp_model_IO_print___at___00IO_println___at___00AboutConferenceCarousel_printVectors_spec__0_spec__0___boxed(lean_object*, lean_object*);
LEAN_EXPORT lean_object* lp_model_IO_println___at___00AboutConferenceCarousel_printVectors_spec__0(lean_object*);
LEAN_EXPORT lean_object* lp_model_IO_println___at___00AboutConferenceCarousel_printVectors_spec__0___boxed(lean_object*, lean_object*);
static const lean_string_object lp_model_List_forIn_x27_loop___at___00AboutConferenceCarousel_printVectors_spec__1___redArg___closed__0_value = {.m_header = {.m_rc = 0, .m_cs_sz = 0, .m_other = 0, .m_tag = 249}, .m_size = 14, .m_capacity = 14, .m_length = 13, .m_data = "VECTOR count="};
static const lean_object* lp_model_List_forIn_x27_loop___at___00AboutConferenceCarousel_printVectors_spec__1___redArg___closed__0 = (const lean_object*)&lp_model_List_forIn_x27_loop___at___00AboutConferenceCarousel_printVectors_spec__1___redArg___closed__0_value;
static const lean_string_object lp_model_List_forIn_x27_loop___at___00AboutConferenceCarousel_printVectors_spec__1___redArg___closed__1_value = {.m_header = {.m_rc = 0, .m_cs_sz = 0, .m_other = 0, .m_tag = 249}, .m_size = 9, .m_capacity = 9, .m_length = 8, .m_data = " active="};
static const lean_object* lp_model_List_forIn_x27_loop___at___00AboutConferenceCarousel_printVectors_spec__1___redArg___closed__1 = (const lean_object*)&lp_model_List_forIn_x27_loop___at___00AboutConferenceCarousel_printVectors_spec__1___redArg___closed__1_value;
static const lean_string_object lp_model_List_forIn_x27_loop___at___00AboutConferenceCarousel_printVectors_spec__1___redArg___closed__2_value = {.m_header = {.m_rc = 0, .m_cs_sz = 0, .m_other = 0, .m_tag = 249}, .m_size = 8, .m_capacity = 8, .m_length = 7, .m_data = " index="};
static const lean_object* lp_model_List_forIn_x27_loop___at___00AboutConferenceCarousel_printVectors_spec__1___redArg___closed__2 = (const lean_object*)&lp_model_List_forIn_x27_loop___at___00AboutConferenceCarousel_printVectors_spec__1___redArg___closed__2_value;
static const lean_string_object lp_model_List_forIn_x27_loop___at___00AboutConferenceCarousel_printVectors_spec__1___redArg___closed__3_value = {.m_header = {.m_rc = 0, .m_cs_sz = 0, .m_other = 0, .m_tag = 249}, .m_size = 6, .m_capacity = 6, .m_length = 5, .m_data = " dir="};
static const lean_object* lp_model_List_forIn_x27_loop___at___00AboutConferenceCarousel_printVectors_spec__1___redArg___closed__3 = (const lean_object*)&lp_model_List_forIn_x27_loop___at___00AboutConferenceCarousel_printVectors_spec__1___redArg___closed__3_value;
static const lean_string_object lp_model_List_forIn_x27_loop___at___00AboutConferenceCarousel_printVectors_spec__1___redArg___closed__4_value = {.m_header = {.m_rc = 0, .m_cs_sz = 0, .m_other = 0, .m_tag = 249}, .m_size = 8, .m_capacity = 8, .m_length = 7, .m_data = " moved="};
static const lean_object* lp_model_List_forIn_x27_loop___at___00AboutConferenceCarousel_printVectors_spec__1___redArg___closed__4 = (const lean_object*)&lp_model_List_forIn_x27_loop___at___00AboutConferenceCarousel_printVectors_spec__1___redArg___closed__4_value;
static const lean_string_object lp_model_List_forIn_x27_loop___at___00AboutConferenceCarousel_printVectors_spec__1___redArg___closed__5_value = {.m_header = {.m_rc = 0, .m_cs_sz = 0, .m_other = 0, .m_tag = 249}, .m_size = 11, .m_capacity = 11, .m_length = 10, .m_data = " distance="};
static const lean_object* lp_model_List_forIn_x27_loop___at___00AboutConferenceCarousel_printVectors_spec__1___redArg___closed__5 = (const lean_object*)&lp_model_List_forIn_x27_loop___at___00AboutConferenceCarousel_printVectors_spec__1___redArg___closed__5_value;
static const lean_string_object lp_model_List_forIn_x27_loop___at___00AboutConferenceCarousel_printVectors_spec__1___redArg___closed__6_value = {.m_header = {.m_rc = 0, .m_cs_sz = 0, .m_other = 0, .m_tag = 249}, .m_size = 9, .m_capacity = 9, .m_length = 8, .m_data = " offset="};
static const lean_object* lp_model_List_forIn_x27_loop___at___00AboutConferenceCarousel_printVectors_spec__1___redArg___closed__6 = (const lean_object*)&lp_model_List_forIn_x27_loop___at___00AboutConferenceCarousel_printVectors_spec__1___redArg___closed__6_value;
static const lean_string_object lp_model_List_forIn_x27_loop___at___00AboutConferenceCarousel_printVectors_spec__1___redArg___closed__7_value = {.m_header = {.m_rc = 0, .m_cs_sz = 0, .m_other = 0, .m_tag = 249}, .m_size = 11, .m_capacity = 11, .m_length = 10, .m_data = " isActive="};
static const lean_object* lp_model_List_forIn_x27_loop___at___00AboutConferenceCarousel_printVectors_spec__1___redArg___closed__7 = (const lean_object*)&lp_model_List_forIn_x27_loop___at___00AboutConferenceCarousel_printVectors_spec__1___redArg___closed__7_value;
static const lean_string_object lp_model_List_forIn_x27_loop___at___00AboutConferenceCarousel_printVectors_spec__1___redArg___closed__8_value = {.m_header = {.m_rc = 0, .m_cs_sz = 0, .m_other = 0, .m_tag = 249}, .m_size = 4, .m_capacity = 4, .m_length = 3, .m_data = " x="};
static const lean_object* lp_model_List_forIn_x27_loop___at___00AboutConferenceCarousel_printVectors_spec__1___redArg___closed__8 = (const lean_object*)&lp_model_List_forIn_x27_loop___at___00AboutConferenceCarousel_printVectors_spec__1___redArg___closed__8_value;
static const lean_string_object lp_model_List_forIn_x27_loop___at___00AboutConferenceCarousel_printVectors_spec__1___redArg___closed__9_value = {.m_header = {.m_rc = 0, .m_cs_sz = 0, .m_other = 0, .m_tag = 249}, .m_size = 6, .m_capacity = 6, .m_length = 5, .m_data = "false"};
static const lean_object* lp_model_List_forIn_x27_loop___at___00AboutConferenceCarousel_printVectors_spec__1___redArg___closed__9 = (const lean_object*)&lp_model_List_forIn_x27_loop___at___00AboutConferenceCarousel_printVectors_spec__1___redArg___closed__9_value;
static const lean_string_object lp_model_List_forIn_x27_loop___at___00AboutConferenceCarousel_printVectors_spec__1___redArg___closed__10_value = {.m_header = {.m_rc = 0, .m_cs_sz = 0, .m_other = 0, .m_tag = 249}, .m_size = 5, .m_capacity = 5, .m_length = 4, .m_data = "true"};
static const lean_object* lp_model_List_forIn_x27_loop___at___00AboutConferenceCarousel_printVectors_spec__1___redArg___closed__10 = (const lean_object*)&lp_model_List_forIn_x27_loop___at___00AboutConferenceCarousel_printVectors_spec__1___redArg___closed__10_value;
LEAN_EXPORT lean_object* lp_model_List_forIn_x27_loop___at___00AboutConferenceCarousel_printVectors_spec__1___redArg(lean_object*, lean_object*);
LEAN_EXPORT lean_object* lp_model_List_forIn_x27_loop___at___00AboutConferenceCarousel_printVectors_spec__1___redArg___boxed(lean_object*, lean_object*, lean_object*);
LEAN_EXPORT lean_object* lp_model_AboutConferenceCarousel_printVectors(lean_object*);
LEAN_EXPORT lean_object* lp_model_AboutConferenceCarousel_printVectors___boxed(lean_object*, lean_object*);
LEAN_EXPORT lean_object* lp_model_List_forIn_x27_loop___at___00AboutConferenceCarousel_printVectors_spec__1(lean_object*, lean_object*, lean_object*, lean_object*);
LEAN_EXPORT lean_object* lp_model_List_forIn_x27_loop___at___00AboutConferenceCarousel_printVectors_spec__1___boxed(lean_object*, lean_object*, lean_object*, lean_object*, lean_object*);
static lean_object* _init_lp_model_AboutConferenceCarousel_instReprState_repr___redArg___closed__7(void){
_start:
{
lean_object* v___x_14_; lean_object* v___x_15_; 
v___x_14_ = lean_unsigned_to_nat(15u);
v___x_15_ = lean_nat_to_int(v___x_14_);
return v___x_15_;
}
}
static lean_object* _init_lp_model_AboutConferenceCarousel_instReprState_repr___redArg___closed__12(void){
_start:
{
lean_object* v___x_22_; lean_object* v___x_23_; 
v___x_22_ = lean_unsigned_to_nat(9u);
v___x_23_ = lean_nat_to_int(v___x_22_);
return v___x_23_;
}
}
static lean_object* _init_lp_model_AboutConferenceCarousel_instReprState_repr___redArg___closed__14(void){
_start:
{
lean_object* v___x_25_; lean_object* v___x_26_; 
v___x_25_ = ((lean_object*)(lp_model_AboutConferenceCarousel_instReprState_repr___redArg___closed__0));
v___x_26_ = lean_string_length(v___x_25_);
return v___x_26_;
}
}
static lean_object* _init_lp_model_AboutConferenceCarousel_instReprState_repr___redArg___closed__15(void){
_start:
{
lean_object* v___x_27_; lean_object* v___x_28_; 
v___x_27_ = lean_obj_once(&lp_model_AboutConferenceCarousel_instReprState_repr___redArg___closed__14, &lp_model_AboutConferenceCarousel_instReprState_repr___redArg___closed__14_once, _init_lp_model_AboutConferenceCarousel_instReprState_repr___redArg___closed__14);
v___x_28_ = lean_nat_to_int(v___x_27_);
return v___x_28_;
}
}
LEAN_EXPORT lean_object* lp_model_AboutConferenceCarousel_instReprState_repr___redArg(lean_object* v_x_33_){
_start:
{
lean_object* v_activeIndex_34_; lean_object* v_count_35_; lean_object* v___x_37_; uint8_t v_isShared_38_; uint8_t v_isSharedCheck_70_; 
v_activeIndex_34_ = lean_ctor_get(v_x_33_, 0);
v_count_35_ = lean_ctor_get(v_x_33_, 1);
v_isSharedCheck_70_ = !lean_is_exclusive(v_x_33_);
if (v_isSharedCheck_70_ == 0)
{
v___x_37_ = v_x_33_;
v_isShared_38_ = v_isSharedCheck_70_;
goto v_resetjp_36_;
}
else
{
lean_inc(v_count_35_);
lean_inc(v_activeIndex_34_);
lean_dec(v_x_33_);
v___x_37_ = lean_box(0);
v_isShared_38_ = v_isSharedCheck_70_;
goto v_resetjp_36_;
}
v_resetjp_36_:
{
lean_object* v___x_39_; lean_object* v___x_40_; lean_object* v___x_41_; lean_object* v___x_42_; lean_object* v___x_43_; lean_object* v___x_45_; 
v___x_39_ = ((lean_object*)(lp_model_AboutConferenceCarousel_instReprState_repr___redArg___closed__5));
v___x_40_ = ((lean_object*)(lp_model_AboutConferenceCarousel_instReprState_repr___redArg___closed__6));
v___x_41_ = lean_obj_once(&lp_model_AboutConferenceCarousel_instReprState_repr___redArg___closed__7, &lp_model_AboutConferenceCarousel_instReprState_repr___redArg___closed__7_once, _init_lp_model_AboutConferenceCarousel_instReprState_repr___redArg___closed__7);
v___x_42_ = l_Nat_reprFast(v_activeIndex_34_);
v___x_43_ = lean_alloc_ctor(3, 1, 0);
lean_ctor_set(v___x_43_, 0, v___x_42_);
if (v_isShared_38_ == 0)
{
lean_ctor_set_tag(v___x_37_, 4);
lean_ctor_set(v___x_37_, 1, v___x_43_);
lean_ctor_set(v___x_37_, 0, v___x_41_);
v___x_45_ = v___x_37_;
goto v_reusejp_44_;
}
else
{
lean_object* v_reuseFailAlloc_69_; 
v_reuseFailAlloc_69_ = lean_alloc_ctor(4, 2, 0);
lean_ctor_set(v_reuseFailAlloc_69_, 0, v___x_41_);
lean_ctor_set(v_reuseFailAlloc_69_, 1, v___x_43_);
v___x_45_ = v_reuseFailAlloc_69_;
goto v_reusejp_44_;
}
v_reusejp_44_:
{
uint8_t v___x_46_; lean_object* v___x_47_; lean_object* v___x_48_; lean_object* v___x_49_; lean_object* v___x_50_; lean_object* v___x_51_; lean_object* v___x_52_; lean_object* v___x_53_; lean_object* v___x_54_; lean_object* v___x_55_; lean_object* v___x_56_; lean_object* v___x_57_; lean_object* v___x_58_; lean_object* v___x_59_; lean_object* v___x_60_; lean_object* v___x_61_; lean_object* v___x_62_; lean_object* v___x_63_; lean_object* v___x_64_; lean_object* v___x_65_; lean_object* v___x_66_; lean_object* v___x_67_; lean_object* v___x_68_; 
v___x_46_ = 0;
v___x_47_ = lean_alloc_ctor(6, 1, 1);
lean_ctor_set(v___x_47_, 0, v___x_45_);
lean_ctor_set_uint8(v___x_47_, sizeof(void*)*1, v___x_46_);
v___x_48_ = lean_alloc_ctor(5, 2, 0);
lean_ctor_set(v___x_48_, 0, v___x_40_);
lean_ctor_set(v___x_48_, 1, v___x_47_);
v___x_49_ = ((lean_object*)(lp_model_AboutConferenceCarousel_instReprState_repr___redArg___closed__9));
v___x_50_ = lean_alloc_ctor(5, 2, 0);
lean_ctor_set(v___x_50_, 0, v___x_48_);
lean_ctor_set(v___x_50_, 1, v___x_49_);
v___x_51_ = lean_box(1);
v___x_52_ = lean_alloc_ctor(5, 2, 0);
lean_ctor_set(v___x_52_, 0, v___x_50_);
lean_ctor_set(v___x_52_, 1, v___x_51_);
v___x_53_ = ((lean_object*)(lp_model_AboutConferenceCarousel_instReprState_repr___redArg___closed__11));
v___x_54_ = lean_alloc_ctor(5, 2, 0);
lean_ctor_set(v___x_54_, 0, v___x_52_);
lean_ctor_set(v___x_54_, 1, v___x_53_);
v___x_55_ = lean_alloc_ctor(5, 2, 0);
lean_ctor_set(v___x_55_, 0, v___x_54_);
lean_ctor_set(v___x_55_, 1, v___x_39_);
v___x_56_ = lean_obj_once(&lp_model_AboutConferenceCarousel_instReprState_repr___redArg___closed__12, &lp_model_AboutConferenceCarousel_instReprState_repr___redArg___closed__12_once, _init_lp_model_AboutConferenceCarousel_instReprState_repr___redArg___closed__12);
v___x_57_ = l_Nat_reprFast(v_count_35_);
v___x_58_ = lean_alloc_ctor(3, 1, 0);
lean_ctor_set(v___x_58_, 0, v___x_57_);
v___x_59_ = lean_alloc_ctor(4, 2, 0);
lean_ctor_set(v___x_59_, 0, v___x_56_);
lean_ctor_set(v___x_59_, 1, v___x_58_);
v___x_60_ = lean_alloc_ctor(6, 1, 1);
lean_ctor_set(v___x_60_, 0, v___x_59_);
lean_ctor_set_uint8(v___x_60_, sizeof(void*)*1, v___x_46_);
v___x_61_ = lean_alloc_ctor(5, 2, 0);
lean_ctor_set(v___x_61_, 0, v___x_55_);
lean_ctor_set(v___x_61_, 1, v___x_60_);
v___x_62_ = lean_obj_once(&lp_model_AboutConferenceCarousel_instReprState_repr___redArg___closed__15, &lp_model_AboutConferenceCarousel_instReprState_repr___redArg___closed__15_once, _init_lp_model_AboutConferenceCarousel_instReprState_repr___redArg___closed__15);
v___x_63_ = ((lean_object*)(lp_model_AboutConferenceCarousel_instReprState_repr___redArg___closed__16));
v___x_64_ = lean_alloc_ctor(5, 2, 0);
lean_ctor_set(v___x_64_, 0, v___x_63_);
lean_ctor_set(v___x_64_, 1, v___x_61_);
v___x_65_ = ((lean_object*)(lp_model_AboutConferenceCarousel_instReprState_repr___redArg___closed__17));
v___x_66_ = lean_alloc_ctor(5, 2, 0);
lean_ctor_set(v___x_66_, 0, v___x_64_);
lean_ctor_set(v___x_66_, 1, v___x_65_);
v___x_67_ = lean_alloc_ctor(4, 2, 0);
lean_ctor_set(v___x_67_, 0, v___x_62_);
lean_ctor_set(v___x_67_, 1, v___x_66_);
v___x_68_ = lean_alloc_ctor(6, 1, 1);
lean_ctor_set(v___x_68_, 0, v___x_67_);
lean_ctor_set_uint8(v___x_68_, sizeof(void*)*1, v___x_46_);
return v___x_68_;
}
}
}
}
LEAN_EXPORT lean_object* lp_model_AboutConferenceCarousel_instReprState_repr(lean_object* v_x_71_, lean_object* v_prec_72_){
_start:
{
lean_object* v___x_73_; 
v___x_73_ = lp_model_AboutConferenceCarousel_instReprState_repr___redArg(v_x_71_);
return v___x_73_;
}
}
LEAN_EXPORT lean_object* lp_model_AboutConferenceCarousel_instReprState_repr___boxed(lean_object* v_x_74_, lean_object* v_prec_75_){
_start:
{
lean_object* v_res_76_; 
v_res_76_ = lp_model_AboutConferenceCarousel_instReprState_repr(v_x_74_, v_prec_75_);
lean_dec(v_prec_75_);
return v_res_76_;
}
}
LEAN_EXPORT uint8_t lp_model_AboutConferenceCarousel_instDecidableEqState_decEq(lean_object* v_x_79_, lean_object* v_x_80_){
_start:
{
lean_object* v_activeIndex_81_; lean_object* v_count_82_; lean_object* v_activeIndex_83_; lean_object* v_count_84_; uint8_t v___x_85_; 
v_activeIndex_81_ = lean_ctor_get(v_x_79_, 0);
v_count_82_ = lean_ctor_get(v_x_79_, 1);
v_activeIndex_83_ = lean_ctor_get(v_x_80_, 0);
v_count_84_ = lean_ctor_get(v_x_80_, 1);
v___x_85_ = lean_nat_dec_eq(v_activeIndex_81_, v_activeIndex_83_);
if (v___x_85_ == 0)
{
return v___x_85_;
}
else
{
uint8_t v___x_86_; 
v___x_86_ = lean_nat_dec_eq(v_count_82_, v_count_84_);
return v___x_86_;
}
}
}
LEAN_EXPORT lean_object* lp_model_AboutConferenceCarousel_instDecidableEqState_decEq___boxed(lean_object* v_x_87_, lean_object* v_x_88_){
_start:
{
uint8_t v_res_89_; lean_object* v_r_90_; 
v_res_89_ = lp_model_AboutConferenceCarousel_instDecidableEqState_decEq(v_x_87_, v_x_88_);
lean_dec_ref(v_x_88_);
lean_dec_ref(v_x_87_);
v_r_90_ = lean_box(v_res_89_);
return v_r_90_;
}
}
LEAN_EXPORT uint8_t lp_model_AboutConferenceCarousel_instDecidableEqState(lean_object* v_x_91_, lean_object* v_x_92_){
_start:
{
uint8_t v___x_93_; 
v___x_93_ = lp_model_AboutConferenceCarousel_instDecidableEqState_decEq(v_x_91_, v_x_92_);
return v___x_93_;
}
}
LEAN_EXPORT lean_object* lp_model_AboutConferenceCarousel_instDecidableEqState___boxed(lean_object* v_x_94_, lean_object* v_x_95_){
_start:
{
uint8_t v_res_96_; lean_object* v_r_97_; 
v_res_96_ = lp_model_AboutConferenceCarousel_instDecidableEqState(v_x_94_, v_x_95_);
lean_dec_ref(v_x_95_);
lean_dec_ref(v_x_94_);
v_r_97_ = lean_box(v_res_96_);
return v_r_97_;
}
}
LEAN_EXPORT uint8_t lp_model_AboutConferenceCarousel_instDecidableInvariant(lean_object* v_s_98_){
_start:
{
lean_object* v_activeIndex_99_; lean_object* v_count_100_; lean_object* v___x_101_; uint8_t v___x_102_; 
v_activeIndex_99_ = lean_ctor_get(v_s_98_, 0);
v_count_100_ = lean_ctor_get(v_s_98_, 1);
v___x_101_ = lean_unsigned_to_nat(0u);
v___x_102_ = lean_nat_dec_lt(v___x_101_, v_count_100_);
if (v___x_102_ == 0)
{
return v___x_102_;
}
else
{
uint8_t v___x_103_; 
v___x_103_ = lean_nat_dec_lt(v_activeIndex_99_, v_count_100_);
return v___x_103_;
}
}
}
LEAN_EXPORT lean_object* lp_model_AboutConferenceCarousel_instDecidableInvariant___boxed(lean_object* v_s_104_){
_start:
{
uint8_t v_res_105_; lean_object* v_r_106_; 
v_res_105_ = lp_model_AboutConferenceCarousel_instDecidableInvariant(v_s_104_);
lean_dec_ref(v_s_104_);
v_r_106_ = lean_box(v_res_105_);
return v_r_106_;
}
}
LEAN_EXPORT lean_object* lp_model_AboutConferenceCarousel_init(lean_object* v_count_107_){
_start:
{
lean_object* v___x_108_; lean_object* v___x_109_; 
v___x_108_ = lean_unsigned_to_nat(0u);
v___x_109_ = lean_alloc_ctor(0, 2, 0);
lean_ctor_set(v___x_109_, 0, v___x_108_);
lean_ctor_set(v___x_109_, 1, v_count_107_);
return v___x_109_;
}
}
LEAN_EXPORT lean_object* lp_model_AboutConferenceCarousel_move(lean_object* v_s_110_, lean_object* v_direction_111_){
_start:
{
lean_object* v_activeIndex_112_; lean_object* v_count_113_; lean_object* v___x_115_; uint8_t v_isShared_116_; uint8_t v_isSharedCheck_126_; 
v_activeIndex_112_ = lean_ctor_get(v_s_110_, 0);
v_count_113_ = lean_ctor_get(v_s_110_, 1);
v_isSharedCheck_126_ = !lean_is_exclusive(v_s_110_);
if (v_isSharedCheck_126_ == 0)
{
v___x_115_ = v_s_110_;
v_isShared_116_ = v_isSharedCheck_126_;
goto v_resetjp_114_;
}
else
{
lean_inc(v_count_113_);
lean_inc(v_activeIndex_112_);
lean_dec(v_s_110_);
v___x_115_ = lean_box(0);
v_isShared_116_ = v_isSharedCheck_126_;
goto v_resetjp_114_;
}
v_resetjp_114_:
{
lean_object* v___x_117_; lean_object* v___x_118_; lean_object* v___x_119_; lean_object* v___x_120_; lean_object* v___x_121_; lean_object* v___x_122_; lean_object* v___x_124_; 
v___x_117_ = lean_nat_to_int(v_activeIndex_112_);
v___x_118_ = lean_int_add(v___x_117_, v_direction_111_);
lean_dec(v___x_117_);
lean_inc(v_count_113_);
v___x_119_ = lean_nat_to_int(v_count_113_);
v___x_120_ = lean_int_add(v___x_118_, v___x_119_);
lean_dec(v___x_118_);
v___x_121_ = lean_int_emod(v___x_120_, v___x_119_);
lean_dec(v___x_119_);
lean_dec(v___x_120_);
v___x_122_ = l_Int_toNat(v___x_121_);
lean_dec(v___x_121_);
if (v_isShared_116_ == 0)
{
lean_ctor_set(v___x_115_, 0, v___x_122_);
v___x_124_ = v___x_115_;
goto v_reusejp_123_;
}
else
{
lean_object* v_reuseFailAlloc_125_; 
v_reuseFailAlloc_125_ = lean_alloc_ctor(0, 2, 0);
lean_ctor_set(v_reuseFailAlloc_125_, 0, v___x_122_);
lean_ctor_set(v_reuseFailAlloc_125_, 1, v_count_113_);
v___x_124_ = v_reuseFailAlloc_125_;
goto v_reusejp_123_;
}
v_reusejp_123_:
{
return v___x_124_;
}
}
}
}
LEAN_EXPORT lean_object* lp_model_AboutConferenceCarousel_move___boxed(lean_object* v_s_127_, lean_object* v_direction_128_){
_start:
{
lean_object* v_res_129_; 
v_res_129_ = lp_model_AboutConferenceCarousel_move(v_s_127_, v_direction_128_);
lean_dec(v_direction_128_);
return v_res_129_;
}
}
LEAN_EXPORT lean_object* lp_model_AboutConferenceCarousel_distance(lean_object* v_s_130_, lean_object* v_index_131_){
_start:
{
lean_object* v_activeIndex_132_; lean_object* v_count_133_; lean_object* v___x_134_; lean_object* v___x_135_; lean_object* v___x_136_; 
v_activeIndex_132_ = lean_ctor_get(v_s_130_, 0);
v_count_133_ = lean_ctor_get(v_s_130_, 1);
v___x_134_ = lean_nat_add(v_index_131_, v_count_133_);
v___x_135_ = lean_nat_sub(v___x_134_, v_activeIndex_132_);
lean_dec(v___x_134_);
v___x_136_ = lean_nat_mod(v___x_135_, v_count_133_);
lean_dec(v___x_135_);
return v___x_136_;
}
}
LEAN_EXPORT lean_object* lp_model_AboutConferenceCarousel_distance___boxed(lean_object* v_s_137_, lean_object* v_index_138_){
_start:
{
lean_object* v_res_139_; 
v_res_139_ = lp_model_AboutConferenceCarousel_distance(v_s_137_, v_index_138_);
lean_dec(v_index_138_);
lean_dec_ref(v_s_137_);
return v_res_139_;
}
}
LEAN_EXPORT lean_object* lp_model_AboutConferenceCarousel_offset(lean_object* v_s_140_, lean_object* v_index_141_){
_start:
{
lean_object* v_count_142_; lean_object* v___x_143_; lean_object* v___x_144_; lean_object* v___x_145_; uint8_t v___x_146_; 
v_count_142_ = lean_ctor_get(v_s_140_, 1);
lean_inc(v_count_142_);
v___x_143_ = lean_unsigned_to_nat(1u);
v___x_144_ = lean_nat_shiftr(v_count_142_, v___x_143_);
v___x_145_ = lp_model_AboutConferenceCarousel_distance(v_s_140_, v_index_141_);
lean_dec_ref(v_s_140_);
v___x_146_ = lean_nat_dec_lt(v___x_144_, v___x_145_);
lean_dec(v___x_144_);
if (v___x_146_ == 0)
{
lean_object* v___x_147_; 
lean_dec(v_count_142_);
v___x_147_ = lean_nat_to_int(v___x_145_);
return v___x_147_;
}
else
{
lean_object* v___x_148_; lean_object* v___x_149_; lean_object* v___x_150_; 
v___x_148_ = lean_nat_to_int(v___x_145_);
v___x_149_ = lean_nat_to_int(v_count_142_);
v___x_150_ = lean_int_sub(v___x_148_, v___x_149_);
lean_dec(v___x_149_);
lean_dec(v___x_148_);
return v___x_150_;
}
}
}
LEAN_EXPORT lean_object* lp_model_AboutConferenceCarousel_offset___boxed(lean_object* v_s_151_, lean_object* v_index_152_){
_start:
{
lean_object* v_res_153_; 
v_res_153_ = lp_model_AboutConferenceCarousel_offset(v_s_151_, v_index_152_);
lean_dec(v_index_152_);
return v_res_153_;
}
}
static lean_object* _init_lp_model_AboutConferenceCarousel_isActive___closed__0(void){
_start:
{
lean_object* v___x_154_; lean_object* v___x_155_; 
v___x_154_ = lean_unsigned_to_nat(0u);
v___x_155_ = lean_nat_to_int(v___x_154_);
return v___x_155_;
}
}
LEAN_EXPORT uint8_t lp_model_AboutConferenceCarousel_isActive(lean_object* v_s_156_, lean_object* v_index_157_){
_start:
{
lean_object* v___x_158_; lean_object* v___x_159_; uint8_t v___x_160_; 
v___x_158_ = lp_model_AboutConferenceCarousel_offset(v_s_156_, v_index_157_);
v___x_159_ = lean_obj_once(&lp_model_AboutConferenceCarousel_isActive___closed__0, &lp_model_AboutConferenceCarousel_isActive___closed__0_once, _init_lp_model_AboutConferenceCarousel_isActive___closed__0);
v___x_160_ = lean_int_dec_eq(v___x_158_, v___x_159_);
lean_dec(v___x_158_);
return v___x_160_;
}
}
LEAN_EXPORT lean_object* lp_model_AboutConferenceCarousel_isActive___boxed(lean_object* v_s_161_, lean_object* v_index_162_){
_start:
{
uint8_t v_res_163_; lean_object* v_r_164_; 
v_res_163_ = lp_model_AboutConferenceCarousel_isActive(v_s_161_, v_index_162_);
lean_dec(v_index_162_);
v_r_164_ = lean_box(v_res_163_);
return v_r_164_;
}
}
static lean_object* _init_lp_model_AboutConferenceCarousel_x___closed__0(void){
_start:
{
lean_object* v___x_165_; lean_object* v___x_166_; 
v___x_165_ = lean_unsigned_to_nat(50u);
v___x_166_ = lean_nat_to_int(v___x_165_);
return v___x_166_;
}
}
static lean_object* _init_lp_model_AboutConferenceCarousel_x___closed__1(void){
_start:
{
lean_object* v___x_167_; lean_object* v___x_168_; 
v___x_167_ = lean_obj_once(&lp_model_AboutConferenceCarousel_x___closed__0, &lp_model_AboutConferenceCarousel_x___closed__0_once, _init_lp_model_AboutConferenceCarousel_x___closed__0);
v___x_168_ = lean_int_neg(v___x_167_);
return v___x_168_;
}
}
static lean_object* _init_lp_model_AboutConferenceCarousel_x___closed__2(void){
_start:
{
lean_object* v___x_169_; lean_object* v___x_170_; 
v___x_169_ = lean_unsigned_to_nat(85u);
v___x_170_ = lean_nat_to_int(v___x_169_);
return v___x_170_;
}
}
LEAN_EXPORT lean_object* lp_model_AboutConferenceCarousel_x(lean_object* v_s_171_, lean_object* v_index_172_){
_start:
{
lean_object* v___x_173_; lean_object* v___x_174_; lean_object* v___x_175_; lean_object* v___x_176_; lean_object* v___x_177_; 
v___x_173_ = lean_obj_once(&lp_model_AboutConferenceCarousel_x___closed__1, &lp_model_AboutConferenceCarousel_x___closed__1_once, _init_lp_model_AboutConferenceCarousel_x___closed__1);
v___x_174_ = lp_model_AboutConferenceCarousel_offset(v_s_171_, v_index_172_);
v___x_175_ = lean_obj_once(&lp_model_AboutConferenceCarousel_x___closed__2, &lp_model_AboutConferenceCarousel_x___closed__2_once, _init_lp_model_AboutConferenceCarousel_x___closed__2);
v___x_176_ = lean_int_mul(v___x_174_, v___x_175_);
lean_dec(v___x_174_);
v___x_177_ = lean_int_add(v___x_173_, v___x_176_);
lean_dec(v___x_176_);
return v___x_177_;
}
}
LEAN_EXPORT lean_object* lp_model_AboutConferenceCarousel_x___boxed(lean_object* v_s_178_, lean_object* v_index_179_){
_start:
{
lean_object* v_res_180_; 
v_res_180_ = lp_model_AboutConferenceCarousel_x(v_s_178_, v_index_179_);
lean_dec(v_index_179_);
return v_res_180_;
}
}
static lean_object* _init_lp_model_AboutConferenceCarousel_directions___closed__0(void){
_start:
{
lean_object* v___x_181_; lean_object* v___x_182_; 
v___x_181_ = lean_unsigned_to_nat(1u);
v___x_182_ = lean_nat_to_int(v___x_181_);
return v___x_182_;
}
}
static lean_object* _init_lp_model_AboutConferenceCarousel_directions___closed__1(void){
_start:
{
lean_object* v___x_183_; lean_object* v___x_184_; 
v___x_183_ = lean_obj_once(&lp_model_AboutConferenceCarousel_directions___closed__0, &lp_model_AboutConferenceCarousel_directions___closed__0_once, _init_lp_model_AboutConferenceCarousel_directions___closed__0);
v___x_184_ = lean_int_neg(v___x_183_);
return v___x_184_;
}
}
static lean_object* _init_lp_model_AboutConferenceCarousel_directions___closed__2(void){
_start:
{
lean_object* v___x_185_; lean_object* v___x_186_; lean_object* v___x_187_; 
v___x_185_ = lean_box(0);
v___x_186_ = lean_obj_once(&lp_model_AboutConferenceCarousel_directions___closed__1, &lp_model_AboutConferenceCarousel_directions___closed__1_once, _init_lp_model_AboutConferenceCarousel_directions___closed__1);
v___x_187_ = lean_alloc_ctor(1, 2, 0);
lean_ctor_set(v___x_187_, 0, v___x_186_);
lean_ctor_set(v___x_187_, 1, v___x_185_);
return v___x_187_;
}
}
static lean_object* _init_lp_model_AboutConferenceCarousel_directions___closed__3(void){
_start:
{
lean_object* v___x_188_; lean_object* v___x_189_; lean_object* v___x_190_; 
v___x_188_ = lean_obj_once(&lp_model_AboutConferenceCarousel_directions___closed__2, &lp_model_AboutConferenceCarousel_directions___closed__2_once, _init_lp_model_AboutConferenceCarousel_directions___closed__2);
v___x_189_ = lean_obj_once(&lp_model_AboutConferenceCarousel_directions___closed__0, &lp_model_AboutConferenceCarousel_directions___closed__0_once, _init_lp_model_AboutConferenceCarousel_directions___closed__0);
v___x_190_ = lean_alloc_ctor(1, 2, 0);
lean_ctor_set(v___x_190_, 0, v___x_189_);
lean_ctor_set(v___x_190_, 1, v___x_188_);
return v___x_190_;
}
}
static lean_object* _init_lp_model_AboutConferenceCarousel_directions(void){
_start:
{
lean_object* v___x_191_; 
v___x_191_ = lean_obj_once(&lp_model_AboutConferenceCarousel_directions___closed__3, &lp_model_AboutConferenceCarousel_directions___closed__3_once, _init_lp_model_AboutConferenceCarousel_directions___closed__3);
return v___x_191_;
}
}
LEAN_EXPORT lean_object* lp_model_List_filterMapTR_go___at___00AboutConferenceCarousel_badPairs_spec__0(lean_object* v_s_192_, lean_object* v_a_193_, lean_object* v_a_194_){
_start:
{
if (lean_obj_tag(v_a_193_) == 0)
{
lean_object* v___x_195_; 
lean_dec_ref(v_s_192_);
v___x_195_ = lean_array_to_list(v_a_194_);
return v___x_195_;
}
else
{
lean_object* v_head_196_; lean_object* v_tail_197_; lean_object* v___x_199_; uint8_t v_isShared_200_; uint8_t v_isSharedCheck_209_; 
v_head_196_ = lean_ctor_get(v_a_193_, 0);
v_tail_197_ = lean_ctor_get(v_a_193_, 1);
v_isSharedCheck_209_ = !lean_is_exclusive(v_a_193_);
if (v_isSharedCheck_209_ == 0)
{
v___x_199_ = v_a_193_;
v_isShared_200_ = v_isSharedCheck_209_;
goto v_resetjp_198_;
}
else
{
lean_inc(v_tail_197_);
lean_inc(v_head_196_);
lean_dec(v_a_193_);
v___x_199_ = lean_box(0);
v_isShared_200_ = v_isSharedCheck_209_;
goto v_resetjp_198_;
}
v_resetjp_198_:
{
lean_object* v_t_201_; uint8_t v___x_202_; 
lean_inc_ref(v_s_192_);
v_t_201_ = lp_model_AboutConferenceCarousel_move(v_s_192_, v_head_196_);
lean_dec(v_head_196_);
v___x_202_ = lp_model_AboutConferenceCarousel_instDecidableInvariant(v_t_201_);
if (v___x_202_ == 0)
{
lean_object* v___x_204_; 
lean_inc_ref(v_s_192_);
if (v_isShared_200_ == 0)
{
lean_ctor_set_tag(v___x_199_, 0);
lean_ctor_set(v___x_199_, 1, v_t_201_);
lean_ctor_set(v___x_199_, 0, v_s_192_);
v___x_204_ = v___x_199_;
goto v_reusejp_203_;
}
else
{
lean_object* v_reuseFailAlloc_207_; 
v_reuseFailAlloc_207_ = lean_alloc_ctor(0, 2, 0);
lean_ctor_set(v_reuseFailAlloc_207_, 0, v_s_192_);
lean_ctor_set(v_reuseFailAlloc_207_, 1, v_t_201_);
v___x_204_ = v_reuseFailAlloc_207_;
goto v_reusejp_203_;
}
v_reusejp_203_:
{
lean_object* v___x_205_; 
v___x_205_ = lean_array_push(v_a_194_, v___x_204_);
v_a_193_ = v_tail_197_;
v_a_194_ = v___x_205_;
goto _start;
}
}
else
{
lean_dec_ref(v_t_201_);
lean_del_object(v___x_199_);
v_a_193_ = v_tail_197_;
goto _start;
}
}
}
}
}
LEAN_EXPORT lean_object* lp_model___private_Init_Data_List_Impl_0__List_flatMapTR_go___at___00AboutConferenceCarousel_badPairs_spec__1(lean_object* v_count_212_, lean_object* v_a_213_, lean_object* v_a_214_){
_start:
{
if (lean_obj_tag(v_a_213_) == 0)
{
lean_object* v___x_215_; 
lean_dec(v_count_212_);
v___x_215_ = lean_array_to_list(v_a_214_);
return v___x_215_;
}
else
{
lean_object* v_head_216_; lean_object* v_tail_217_; lean_object* v___x_219_; uint8_t v_isShared_220_; uint8_t v_isSharedCheck_233_; 
v_head_216_ = lean_ctor_get(v_a_213_, 0);
v_tail_217_ = lean_ctor_get(v_a_213_, 1);
v_isSharedCheck_233_ = !lean_is_exclusive(v_a_213_);
if (v_isSharedCheck_233_ == 0)
{
v___x_219_ = v_a_213_;
v_isShared_220_ = v_isSharedCheck_233_;
goto v_resetjp_218_;
}
else
{
lean_inc(v_tail_217_);
lean_inc(v_head_216_);
lean_dec(v_a_213_);
v___x_219_ = lean_box(0);
v_isShared_220_ = v_isSharedCheck_233_;
goto v_resetjp_218_;
}
v_resetjp_218_:
{
lean_object* v___y_222_; lean_object* v_s_226_; 
lean_inc(v_count_212_);
if (v_isShared_220_ == 0)
{
lean_ctor_set_tag(v___x_219_, 0);
lean_ctor_set(v___x_219_, 1, v_count_212_);
v_s_226_ = v___x_219_;
goto v_reusejp_225_;
}
else
{
lean_object* v_reuseFailAlloc_232_; 
v_reuseFailAlloc_232_ = lean_alloc_ctor(0, 2, 0);
lean_ctor_set(v_reuseFailAlloc_232_, 0, v_head_216_);
lean_ctor_set(v_reuseFailAlloc_232_, 1, v_count_212_);
v_s_226_ = v_reuseFailAlloc_232_;
goto v_reusejp_225_;
}
v___jp_221_:
{
lean_object* v___x_223_; 
v___x_223_ = l_List_foldl___at___00Array_appendList_spec__0___redArg(v_a_214_, v___y_222_);
v_a_213_ = v_tail_217_;
v_a_214_ = v___x_223_;
goto _start;
}
v_reusejp_225_:
{
uint8_t v___x_227_; 
v___x_227_ = lp_model_AboutConferenceCarousel_instDecidableInvariant(v_s_226_);
if (v___x_227_ == 0)
{
lean_object* v___x_228_; 
lean_dec_ref(v_s_226_);
v___x_228_ = lean_box(0);
v___y_222_ = v___x_228_;
goto v___jp_221_;
}
else
{
lean_object* v___x_229_; lean_object* v___x_230_; lean_object* v___x_231_; 
v___x_229_ = lp_model_AboutConferenceCarousel_directions;
v___x_230_ = ((lean_object*)(lp_model___private_Init_Data_List_Impl_0__List_flatMapTR_go___at___00AboutConferenceCarousel_badPairs_spec__1___closed__0));
v___x_231_ = lp_model_List_filterMapTR_go___at___00AboutConferenceCarousel_badPairs_spec__0(v_s_226_, v___x_229_, v___x_230_);
v___y_222_ = v___x_231_;
goto v___jp_221_;
}
}
}
}
}
}
LEAN_EXPORT lean_object* lp_model___private_Init_Data_List_Impl_0__List_flatMapTR_go___at___00AboutConferenceCarousel_badPairs_spec__2(lean_object* v_a_234_, lean_object* v_a_235_){
_start:
{
if (lean_obj_tag(v_a_234_) == 0)
{
lean_object* v___x_236_; 
v___x_236_ = lean_array_to_list(v_a_235_);
return v___x_236_;
}
else
{
lean_object* v_head_237_; lean_object* v_tail_238_; lean_object* v___x_239_; lean_object* v___x_240_; lean_object* v___x_241_; lean_object* v___x_242_; 
v_head_237_ = lean_ctor_get(v_a_234_, 0);
lean_inc_n(v_head_237_, 2);
v_tail_238_ = lean_ctor_get(v_a_234_, 1);
lean_inc(v_tail_238_);
lean_dec_ref_known(v_a_234_, 2);
v___x_239_ = l_List_range(v_head_237_);
v___x_240_ = ((lean_object*)(lp_model___private_Init_Data_List_Impl_0__List_flatMapTR_go___at___00AboutConferenceCarousel_badPairs_spec__1___closed__0));
v___x_241_ = lp_model___private_Init_Data_List_Impl_0__List_flatMapTR_go___at___00AboutConferenceCarousel_badPairs_spec__1(v_head_237_, v___x_239_, v___x_240_);
v___x_242_ = l_List_foldl___at___00Array_appendList_spec__0___redArg(v_a_235_, v___x_241_);
v_a_234_ = v_tail_238_;
v_a_235_ = v___x_242_;
goto _start;
}
}
}
LEAN_EXPORT lean_object* lp_model_AboutConferenceCarousel_badPairs(lean_object* v_n_244_){
_start:
{
lean_object* v___x_245_; lean_object* v___x_246_; lean_object* v___x_247_; lean_object* v___x_248_; lean_object* v___x_249_; 
v___x_245_ = lean_unsigned_to_nat(1u);
v___x_246_ = lean_nat_add(v_n_244_, v___x_245_);
v___x_247_ = l_List_range(v___x_246_);
v___x_248_ = ((lean_object*)(lp_model___private_Init_Data_List_Impl_0__List_flatMapTR_go___at___00AboutConferenceCarousel_badPairs_spec__1___closed__0));
v___x_249_ = lp_model___private_Init_Data_List_Impl_0__List_flatMapTR_go___at___00AboutConferenceCarousel_badPairs_spec__2(v___x_247_, v___x_248_);
return v___x_249_;
}
}
LEAN_EXPORT lean_object* lp_model_AboutConferenceCarousel_badPairs___boxed(lean_object* v_n_250_){
_start:
{
lean_object* v_res_251_; 
v_res_251_ = lp_model_AboutConferenceCarousel_badPairs(v_n_250_);
lean_dec(v_n_250_);
return v_res_251_;
}
}
LEAN_EXPORT uint8_t lp_model_AboutConferenceCarousel_instDecidableOffsetSpec(lean_object* v_s_252_, lean_object* v_index_253_){
_start:
{
lean_object* v_activeIndex_262_; lean_object* v_count_263_; lean_object* v___x_264_; lean_object* v___x_265_; uint8_t v___x_266_; uint8_t v___x_267_; 
v_activeIndex_262_ = lean_ctor_get(v_s_252_, 0);
v_count_263_ = lean_ctor_get(v_s_252_, 1);
lean_inc_ref(v_s_252_);
v___x_264_ = lp_model_AboutConferenceCarousel_offset(v_s_252_, v_index_253_);
v___x_265_ = lean_obj_once(&lp_model_AboutConferenceCarousel_isActive___closed__0, &lp_model_AboutConferenceCarousel_isActive___closed__0_once, _init_lp_model_AboutConferenceCarousel_isActive___closed__0);
v___x_266_ = lean_int_dec_eq(v___x_264_, v___x_265_);
v___x_267_ = lean_nat_dec_eq(v_index_253_, v_activeIndex_262_);
if (v___x_267_ == 0)
{
if (v___x_266_ == 0)
{
goto v___jp_268_;
}
else
{
lean_dec(v___x_264_);
lean_dec_ref(v_s_252_);
return v___x_267_;
}
}
else
{
if (v___x_266_ == 0)
{
lean_dec(v___x_264_);
lean_dec_ref(v_s_252_);
return v___x_266_;
}
else
{
goto v___jp_268_;
}
}
v___jp_254_:
{
lean_object* v___x_255_; lean_object* v___x_256_; lean_object* v___x_257_; lean_object* v___x_258_; lean_object* v___x_259_; lean_object* v___x_260_; uint8_t v___x_261_; 
lean_inc_ref(v_s_252_);
v___x_255_ = lp_model_AboutConferenceCarousel_x(v_s_252_, v_index_253_);
v___x_256_ = lean_obj_once(&lp_model_AboutConferenceCarousel_x___closed__1, &lp_model_AboutConferenceCarousel_x___closed__1_once, _init_lp_model_AboutConferenceCarousel_x___closed__1);
v___x_257_ = lean_obj_once(&lp_model_AboutConferenceCarousel_x___closed__2, &lp_model_AboutConferenceCarousel_x___closed__2_once, _init_lp_model_AboutConferenceCarousel_x___closed__2);
v___x_258_ = lp_model_AboutConferenceCarousel_offset(v_s_252_, v_index_253_);
v___x_259_ = lean_int_mul(v___x_257_, v___x_258_);
lean_dec(v___x_258_);
v___x_260_ = lean_int_add(v___x_256_, v___x_259_);
lean_dec(v___x_259_);
v___x_261_ = lean_int_dec_eq(v___x_255_, v___x_260_);
lean_dec(v___x_260_);
lean_dec(v___x_255_);
return v___x_261_;
}
v___jp_268_:
{
lean_object* v___x_269_; lean_object* v___x_270_; lean_object* v___x_271_; lean_object* v___x_272_; uint8_t v___x_273_; 
v___x_269_ = lean_unsigned_to_nat(1u);
v___x_270_ = lean_nat_shiftr(v_count_263_, v___x_269_);
v___x_271_ = lean_nat_to_int(v___x_270_);
v___x_272_ = lean_int_neg(v___x_271_);
v___x_273_ = lean_int_dec_le(v___x_272_, v___x_264_);
lean_dec(v___x_272_);
if (v___x_273_ == 0)
{
lean_dec(v___x_271_);
lean_dec(v___x_264_);
lean_dec_ref(v_s_252_);
return v___x_273_;
}
else
{
uint8_t v___x_274_; 
v___x_274_ = lean_int_dec_le(v___x_264_, v___x_271_);
lean_dec(v___x_271_);
if (v___x_274_ == 0)
{
lean_dec(v___x_264_);
lean_dec_ref(v_s_252_);
return v___x_274_;
}
else
{
lean_object* v___x_275_; lean_object* v___x_276_; lean_object* v___x_277_; lean_object* v___x_278_; lean_object* v___x_279_; uint8_t v___x_280_; 
lean_inc(v_count_263_);
v___x_275_ = lean_nat_to_int(v_count_263_);
v___x_276_ = lean_int_add(v___x_264_, v___x_275_);
lean_dec(v___x_275_);
lean_dec(v___x_264_);
v___x_277_ = l_Int_toNat(v___x_276_);
lean_dec(v___x_276_);
v___x_278_ = lean_nat_mod(v___x_277_, v_count_263_);
lean_dec(v___x_277_);
v___x_279_ = lp_model_AboutConferenceCarousel_distance(v_s_252_, v_index_253_);
v___x_280_ = lean_nat_dec_eq(v___x_278_, v___x_279_);
lean_dec(v___x_279_);
lean_dec(v___x_278_);
if (v___x_280_ == 0)
{
lean_dec_ref(v_s_252_);
return v___x_280_;
}
else
{
uint8_t v___x_281_; 
lean_inc_ref(v_s_252_);
v___x_281_ = lp_model_AboutConferenceCarousel_isActive(v_s_252_, v_index_253_);
if (v___x_267_ == 0)
{
if (v___x_281_ == 0)
{
goto v___jp_254_;
}
else
{
lean_dec_ref(v_s_252_);
return v___x_267_;
}
}
else
{
if (v___x_281_ == 0)
{
lean_dec_ref(v_s_252_);
return v___x_281_;
}
else
{
goto v___jp_254_;
}
}
}
}
}
}
}
}
LEAN_EXPORT lean_object* lp_model_AboutConferenceCarousel_instDecidableOffsetSpec___boxed(lean_object* v_s_282_, lean_object* v_index_283_){
_start:
{
uint8_t v_res_284_; lean_object* v_r_285_; 
v_res_284_ = lp_model_AboutConferenceCarousel_instDecidableOffsetSpec(v_s_282_, v_index_283_);
lean_dec(v_index_283_);
v_r_285_ = lean_box(v_res_284_);
return v_r_285_;
}
}
LEAN_EXPORT lean_object* lp_model_List_filterMapTR_go___at___00AboutConferenceCarousel_badOffsetPairs_spec__0(lean_object* v_s_286_, lean_object* v_a_287_, lean_object* v_a_288_){
_start:
{
if (lean_obj_tag(v_a_287_) == 0)
{
lean_object* v___x_289_; 
lean_dec_ref(v_s_286_);
v___x_289_ = lean_array_to_list(v_a_288_);
return v___x_289_;
}
else
{
lean_object* v_head_290_; lean_object* v_tail_291_; lean_object* v___x_293_; uint8_t v_isShared_294_; uint8_t v_isSharedCheck_302_; 
v_head_290_ = lean_ctor_get(v_a_287_, 0);
v_tail_291_ = lean_ctor_get(v_a_287_, 1);
v_isSharedCheck_302_ = !lean_is_exclusive(v_a_287_);
if (v_isSharedCheck_302_ == 0)
{
v___x_293_ = v_a_287_;
v_isShared_294_ = v_isSharedCheck_302_;
goto v_resetjp_292_;
}
else
{
lean_inc(v_tail_291_);
lean_inc(v_head_290_);
lean_dec(v_a_287_);
v___x_293_ = lean_box(0);
v_isShared_294_ = v_isSharedCheck_302_;
goto v_resetjp_292_;
}
v_resetjp_292_:
{
uint8_t v___x_295_; 
lean_inc_ref(v_s_286_);
v___x_295_ = lp_model_AboutConferenceCarousel_instDecidableOffsetSpec(v_s_286_, v_head_290_);
if (v___x_295_ == 0)
{
lean_object* v___x_297_; 
lean_inc_ref(v_s_286_);
if (v_isShared_294_ == 0)
{
lean_ctor_set_tag(v___x_293_, 0);
lean_ctor_set(v___x_293_, 1, v_head_290_);
lean_ctor_set(v___x_293_, 0, v_s_286_);
v___x_297_ = v___x_293_;
goto v_reusejp_296_;
}
else
{
lean_object* v_reuseFailAlloc_300_; 
v_reuseFailAlloc_300_ = lean_alloc_ctor(0, 2, 0);
lean_ctor_set(v_reuseFailAlloc_300_, 0, v_s_286_);
lean_ctor_set(v_reuseFailAlloc_300_, 1, v_head_290_);
v___x_297_ = v_reuseFailAlloc_300_;
goto v_reusejp_296_;
}
v_reusejp_296_:
{
lean_object* v___x_298_; 
v___x_298_ = lean_array_push(v_a_288_, v___x_297_);
v_a_287_ = v_tail_291_;
v_a_288_ = v___x_298_;
goto _start;
}
}
else
{
lean_del_object(v___x_293_);
lean_dec(v_head_290_);
v_a_287_ = v_tail_291_;
goto _start;
}
}
}
}
}
LEAN_EXPORT lean_object* lp_model___private_Init_Data_List_Impl_0__List_flatMapTR_go___at___00AboutConferenceCarousel_badOffsetPairs_spec__1(lean_object* v_count_305_, lean_object* v_a_306_, lean_object* v_a_307_){
_start:
{
if (lean_obj_tag(v_a_306_) == 0)
{
lean_object* v___x_308_; 
lean_dec(v_count_305_);
v___x_308_ = lean_array_to_list(v_a_307_);
return v___x_308_;
}
else
{
lean_object* v_head_309_; lean_object* v_tail_310_; lean_object* v___x_312_; uint8_t v_isShared_313_; uint8_t v_isSharedCheck_326_; 
v_head_309_ = lean_ctor_get(v_a_306_, 0);
v_tail_310_ = lean_ctor_get(v_a_306_, 1);
v_isSharedCheck_326_ = !lean_is_exclusive(v_a_306_);
if (v_isSharedCheck_326_ == 0)
{
v___x_312_ = v_a_306_;
v_isShared_313_ = v_isSharedCheck_326_;
goto v_resetjp_311_;
}
else
{
lean_inc(v_tail_310_);
lean_inc(v_head_309_);
lean_dec(v_a_306_);
v___x_312_ = lean_box(0);
v_isShared_313_ = v_isSharedCheck_326_;
goto v_resetjp_311_;
}
v_resetjp_311_:
{
lean_object* v___y_315_; lean_object* v_s_319_; 
lean_inc(v_count_305_);
if (v_isShared_313_ == 0)
{
lean_ctor_set_tag(v___x_312_, 0);
lean_ctor_set(v___x_312_, 1, v_count_305_);
v_s_319_ = v___x_312_;
goto v_reusejp_318_;
}
else
{
lean_object* v_reuseFailAlloc_325_; 
v_reuseFailAlloc_325_ = lean_alloc_ctor(0, 2, 0);
lean_ctor_set(v_reuseFailAlloc_325_, 0, v_head_309_);
lean_ctor_set(v_reuseFailAlloc_325_, 1, v_count_305_);
v_s_319_ = v_reuseFailAlloc_325_;
goto v_reusejp_318_;
}
v___jp_314_:
{
lean_object* v___x_316_; 
v___x_316_ = l_List_foldl___at___00Array_appendList_spec__0___redArg(v_a_307_, v___y_315_);
v_a_306_ = v_tail_310_;
v_a_307_ = v___x_316_;
goto _start;
}
v_reusejp_318_:
{
uint8_t v___x_320_; 
v___x_320_ = lp_model_AboutConferenceCarousel_instDecidableInvariant(v_s_319_);
if (v___x_320_ == 0)
{
lean_object* v___x_321_; 
lean_dec_ref(v_s_319_);
v___x_321_ = lean_box(0);
v___y_315_ = v___x_321_;
goto v___jp_314_;
}
else
{
lean_object* v___x_322_; lean_object* v___x_323_; lean_object* v___x_324_; 
lean_inc(v_count_305_);
v___x_322_ = l_List_range(v_count_305_);
v___x_323_ = ((lean_object*)(lp_model___private_Init_Data_List_Impl_0__List_flatMapTR_go___at___00AboutConferenceCarousel_badOffsetPairs_spec__1___closed__0));
v___x_324_ = lp_model_List_filterMapTR_go___at___00AboutConferenceCarousel_badOffsetPairs_spec__0(v_s_319_, v___x_322_, v___x_323_);
v___y_315_ = v___x_324_;
goto v___jp_314_;
}
}
}
}
}
}
LEAN_EXPORT lean_object* lp_model___private_Init_Data_List_Impl_0__List_flatMapTR_go___at___00AboutConferenceCarousel_badOffsetPairs_spec__2(lean_object* v_a_327_, lean_object* v_a_328_){
_start:
{
if (lean_obj_tag(v_a_327_) == 0)
{
lean_object* v___x_329_; 
v___x_329_ = lean_array_to_list(v_a_328_);
return v___x_329_;
}
else
{
lean_object* v_head_330_; lean_object* v_tail_331_; lean_object* v___x_332_; lean_object* v___x_333_; lean_object* v___x_334_; lean_object* v___x_335_; 
v_head_330_ = lean_ctor_get(v_a_327_, 0);
lean_inc_n(v_head_330_, 2);
v_tail_331_ = lean_ctor_get(v_a_327_, 1);
lean_inc(v_tail_331_);
lean_dec_ref_known(v_a_327_, 2);
v___x_332_ = l_List_range(v_head_330_);
v___x_333_ = ((lean_object*)(lp_model___private_Init_Data_List_Impl_0__List_flatMapTR_go___at___00AboutConferenceCarousel_badOffsetPairs_spec__1___closed__0));
v___x_334_ = lp_model___private_Init_Data_List_Impl_0__List_flatMapTR_go___at___00AboutConferenceCarousel_badOffsetPairs_spec__1(v_head_330_, v___x_332_, v___x_333_);
v___x_335_ = l_List_foldl___at___00Array_appendList_spec__0___redArg(v_a_328_, v___x_334_);
v_a_327_ = v_tail_331_;
v_a_328_ = v___x_335_;
goto _start;
}
}
}
LEAN_EXPORT lean_object* lp_model_AboutConferenceCarousel_badOffsetPairs(lean_object* v_n_337_){
_start:
{
lean_object* v___x_338_; lean_object* v___x_339_; lean_object* v___x_340_; lean_object* v___x_341_; lean_object* v___x_342_; 
v___x_338_ = lean_unsigned_to_nat(1u);
v___x_339_ = lean_nat_add(v_n_337_, v___x_338_);
v___x_340_ = l_List_range(v___x_339_);
v___x_341_ = ((lean_object*)(lp_model___private_Init_Data_List_Impl_0__List_flatMapTR_go___at___00AboutConferenceCarousel_badOffsetPairs_spec__1___closed__0));
v___x_342_ = lp_model___private_Init_Data_List_Impl_0__List_flatMapTR_go___at___00AboutConferenceCarousel_badOffsetPairs_spec__2(v___x_340_, v___x_341_);
return v___x_342_;
}
}
LEAN_EXPORT lean_object* lp_model_AboutConferenceCarousel_badOffsetPairs___boxed(lean_object* v_n_343_){
_start:
{
lean_object* v_res_344_; 
v_res_344_ = lp_model_AboutConferenceCarousel_badOffsetPairs(v_n_343_);
lean_dec(v_n_343_);
return v_res_344_;
}
}
LEAN_EXPORT lean_object* lp_model_List_eraseDups___at___00AboutConferenceCarousel_reachable_spec__2(lean_object* v_as_346_){
_start:
{
lean_object* v___f_347_; lean_object* v___x_348_; 
v___f_347_ = ((lean_object*)(lp_model_List_eraseDups___at___00AboutConferenceCarousel_reachable_spec__2___closed__0));
v___x_348_ = l_List_eraseDupsBy___redArg(v___f_347_, v_as_346_);
return v___x_348_;
}
}
LEAN_EXPORT lean_object* lp_model_List_mapTR_loop___at___00AboutConferenceCarousel_reachable_spec__0(lean_object* v_s_349_, lean_object* v_a_350_, lean_object* v_a_351_){
_start:
{
if (lean_obj_tag(v_a_350_) == 0)
{
lean_object* v___x_352_; 
lean_dec_ref(v_s_349_);
v___x_352_ = l_List_reverse___redArg(v_a_351_);
return v___x_352_;
}
else
{
lean_object* v_head_353_; lean_object* v_tail_354_; lean_object* v___x_356_; uint8_t v_isShared_357_; uint8_t v_isSharedCheck_363_; 
v_head_353_ = lean_ctor_get(v_a_350_, 0);
v_tail_354_ = lean_ctor_get(v_a_350_, 1);
v_isSharedCheck_363_ = !lean_is_exclusive(v_a_350_);
if (v_isSharedCheck_363_ == 0)
{
v___x_356_ = v_a_350_;
v_isShared_357_ = v_isSharedCheck_363_;
goto v_resetjp_355_;
}
else
{
lean_inc(v_tail_354_);
lean_inc(v_head_353_);
lean_dec(v_a_350_);
v___x_356_ = lean_box(0);
v_isShared_357_ = v_isSharedCheck_363_;
goto v_resetjp_355_;
}
v_resetjp_355_:
{
lean_object* v___x_358_; lean_object* v___x_360_; 
lean_inc_ref(v_s_349_);
v___x_358_ = lp_model_AboutConferenceCarousel_move(v_s_349_, v_head_353_);
lean_dec(v_head_353_);
if (v_isShared_357_ == 0)
{
lean_ctor_set(v___x_356_, 1, v_a_351_);
lean_ctor_set(v___x_356_, 0, v___x_358_);
v___x_360_ = v___x_356_;
goto v_reusejp_359_;
}
else
{
lean_object* v_reuseFailAlloc_362_; 
v_reuseFailAlloc_362_ = lean_alloc_ctor(1, 2, 0);
lean_ctor_set(v_reuseFailAlloc_362_, 0, v___x_358_);
lean_ctor_set(v_reuseFailAlloc_362_, 1, v_a_351_);
v___x_360_ = v_reuseFailAlloc_362_;
goto v_reusejp_359_;
}
v_reusejp_359_:
{
v_a_350_ = v_tail_354_;
v_a_351_ = v___x_360_;
goto _start;
}
}
}
}
}
LEAN_EXPORT lean_object* lp_model___private_Init_Data_List_Impl_0__List_flatMapTR_go___at___00AboutConferenceCarousel_reachable_spec__1(lean_object* v_a_364_, lean_object* v_a_365_){
_start:
{
if (lean_obj_tag(v_a_364_) == 0)
{
lean_object* v___x_366_; 
v___x_366_ = lean_array_to_list(v_a_365_);
return v___x_366_;
}
else
{
lean_object* v_head_367_; lean_object* v_tail_368_; lean_object* v___x_369_; lean_object* v___x_370_; lean_object* v___x_371_; lean_object* v___x_372_; 
v_head_367_ = lean_ctor_get(v_a_364_, 0);
lean_inc(v_head_367_);
v_tail_368_ = lean_ctor_get(v_a_364_, 1);
lean_inc(v_tail_368_);
lean_dec_ref_known(v_a_364_, 2);
v___x_369_ = lp_model_AboutConferenceCarousel_directions;
v___x_370_ = lean_box(0);
v___x_371_ = lp_model_List_mapTR_loop___at___00AboutConferenceCarousel_reachable_spec__0(v_head_367_, v___x_369_, v___x_370_);
v___x_372_ = l_List_foldl___at___00Array_appendList_spec__0___redArg(v_a_365_, v___x_371_);
v_a_364_ = v_tail_368_;
v_a_365_ = v___x_372_;
goto _start;
}
}
}
LEAN_EXPORT lean_object* lp_model_AboutConferenceCarousel_reachable(lean_object* v_count_376_, lean_object* v_x_377_){
_start:
{
lean_object* v_zero_378_; uint8_t v_isZero_379_; 
v_zero_378_ = lean_unsigned_to_nat(0u);
v_isZero_379_ = lean_nat_dec_eq(v_x_377_, v_zero_378_);
if (v_isZero_379_ == 1)
{
lean_object* v___x_380_; lean_object* v___x_381_; lean_object* v___x_382_; 
v___x_380_ = lp_model_AboutConferenceCarousel_init(v_count_376_);
v___x_381_ = lean_box(0);
v___x_382_ = lean_alloc_ctor(1, 2, 0);
lean_ctor_set(v___x_382_, 0, v___x_380_);
lean_ctor_set(v___x_382_, 1, v___x_381_);
return v___x_382_;
}
else
{
lean_object* v_one_383_; lean_object* v_n_384_; lean_object* v_states_385_; lean_object* v___x_386_; lean_object* v___x_387_; lean_object* v___x_388_; lean_object* v___x_389_; 
v_one_383_ = lean_unsigned_to_nat(1u);
v_n_384_ = lean_nat_sub(v_x_377_, v_one_383_);
v_states_385_ = lp_model_AboutConferenceCarousel_reachable(v_count_376_, v_n_384_);
lean_dec(v_n_384_);
v___x_386_ = ((lean_object*)(lp_model_AboutConferenceCarousel_reachable___closed__0));
lean_inc(v_states_385_);
v___x_387_ = lp_model___private_Init_Data_List_Impl_0__List_flatMapTR_go___at___00AboutConferenceCarousel_reachable_spec__1(v_states_385_, v___x_386_);
v___x_388_ = l_List_appendTR___redArg(v_states_385_, v___x_387_);
v___x_389_ = lp_model_List_eraseDups___at___00AboutConferenceCarousel_reachable_spec__2(v___x_388_);
return v___x_389_;
}
}
}
LEAN_EXPORT lean_object* lp_model_AboutConferenceCarousel_reachable___boxed(lean_object* v_count_390_, lean_object* v_x_391_){
_start:
{
lean_object* v_res_392_; 
v_res_392_ = lp_model_AboutConferenceCarousel_reachable(v_count_390_, v_x_391_);
lean_dec(v_x_391_);
return v_res_392_;
}
}
LEAN_EXPORT lean_object* lp_model___private_Model_AboutConferenceCarousel_0__AboutConferenceCarousel_repeatNext(lean_object* v_s_393_, lean_object* v_x_394_){
_start:
{
lean_object* v_zero_395_; uint8_t v_isZero_396_; 
v_zero_395_ = lean_unsigned_to_nat(0u);
v_isZero_396_ = lean_nat_dec_eq(v_x_394_, v_zero_395_);
if (v_isZero_396_ == 1)
{
lean_inc_ref(v_s_393_);
return v_s_393_;
}
else
{
lean_object* v_one_397_; lean_object* v_n_398_; lean_object* v___x_399_; lean_object* v___x_400_; lean_object* v___x_401_; 
v_one_397_ = lean_unsigned_to_nat(1u);
v_n_398_ = lean_nat_sub(v_x_394_, v_one_397_);
v___x_399_ = lp_model___private_Model_AboutConferenceCarousel_0__AboutConferenceCarousel_repeatNext(v_s_393_, v_n_398_);
lean_dec(v_n_398_);
v___x_400_ = lean_obj_once(&lp_model_AboutConferenceCarousel_directions___closed__0, &lp_model_AboutConferenceCarousel_directions___closed__0_once, _init_lp_model_AboutConferenceCarousel_directions___closed__0);
v___x_401_ = lp_model_AboutConferenceCarousel_move(v___x_399_, v___x_400_);
return v___x_401_;
}
}
}
LEAN_EXPORT lean_object* lp_model___private_Model_AboutConferenceCarousel_0__AboutConferenceCarousel_repeatNext___boxed(lean_object* v_s_402_, lean_object* v_x_403_){
_start:
{
lean_object* v_res_404_; 
v_res_404_ = lp_model___private_Model_AboutConferenceCarousel_0__AboutConferenceCarousel_repeatNext(v_s_402_, v_x_403_);
lean_dec(v_x_403_);
lean_dec_ref(v_s_402_);
return v_res_404_;
}
}
LEAN_EXPORT lean_object* lp_model___private_Model_AboutConferenceCarousel_0__AboutConferenceCarousel_reachable_match__1_splitter___redArg(lean_object* v_x_405_, lean_object* v_h__1_406_, lean_object* v_h__2_407_){
_start:
{
lean_object* v_zero_408_; uint8_t v_isZero_409_; 
v_zero_408_ = lean_unsigned_to_nat(0u);
v_isZero_409_ = lean_nat_dec_eq(v_x_405_, v_zero_408_);
if (v_isZero_409_ == 1)
{
lean_object* v___x_410_; lean_object* v___x_411_; 
lean_dec(v_h__2_407_);
v___x_410_ = lean_box(0);
v___x_411_ = lean_apply_1(v_h__1_406_, v___x_410_);
return v___x_411_;
}
else
{
lean_object* v_one_412_; lean_object* v_n_413_; lean_object* v___x_414_; 
lean_dec(v_h__1_406_);
v_one_412_ = lean_unsigned_to_nat(1u);
v_n_413_ = lean_nat_sub(v_x_405_, v_one_412_);
v___x_414_ = lean_apply_1(v_h__2_407_, v_n_413_);
return v___x_414_;
}
}
}
LEAN_EXPORT lean_object* lp_model___private_Model_AboutConferenceCarousel_0__AboutConferenceCarousel_reachable_match__1_splitter___redArg___boxed(lean_object* v_x_415_, lean_object* v_h__1_416_, lean_object* v_h__2_417_){
_start:
{
lean_object* v_res_418_; 
v_res_418_ = lp_model___private_Model_AboutConferenceCarousel_0__AboutConferenceCarousel_reachable_match__1_splitter___redArg(v_x_415_, v_h__1_416_, v_h__2_417_);
lean_dec(v_x_415_);
return v_res_418_;
}
}
LEAN_EXPORT lean_object* lp_model___private_Model_AboutConferenceCarousel_0__AboutConferenceCarousel_reachable_match__1_splitter(lean_object* v_motive_419_, lean_object* v_x_420_, lean_object* v_h__1_421_, lean_object* v_h__2_422_){
_start:
{
lean_object* v_zero_423_; uint8_t v_isZero_424_; 
v_zero_423_ = lean_unsigned_to_nat(0u);
v_isZero_424_ = lean_nat_dec_eq(v_x_420_, v_zero_423_);
if (v_isZero_424_ == 1)
{
lean_object* v___x_425_; lean_object* v___x_426_; 
lean_dec(v_h__2_422_);
v___x_425_ = lean_box(0);
v___x_426_ = lean_apply_1(v_h__1_421_, v___x_425_);
return v___x_426_;
}
else
{
lean_object* v_one_427_; lean_object* v_n_428_; lean_object* v___x_429_; 
lean_dec(v_h__1_421_);
v_one_427_ = lean_unsigned_to_nat(1u);
v_n_428_ = lean_nat_sub(v_x_420_, v_one_427_);
v___x_429_ = lean_apply_1(v_h__2_422_, v_n_428_);
return v___x_429_;
}
}
}
LEAN_EXPORT lean_object* lp_model___private_Model_AboutConferenceCarousel_0__AboutConferenceCarousel_reachable_match__1_splitter___boxed(lean_object* v_motive_430_, lean_object* v_x_431_, lean_object* v_h__1_432_, lean_object* v_h__2_433_){
_start:
{
lean_object* v_res_434_; 
v_res_434_ = lp_model___private_Model_AboutConferenceCarousel_0__AboutConferenceCarousel_reachable_match__1_splitter(v_motive_430_, v_x_431_, v_h__1_432_, v_h__2_433_);
lean_dec(v_x_431_);
return v_res_434_;
}
}
static lean_object* _init_lp_model_AboutConferenceCarousel_vectors___closed__0(void){
_start:
{
lean_object* v___x_435_; lean_object* v___x_436_; lean_object* v___x_437_; 
v___x_435_ = lean_obj_once(&lp_model_AboutConferenceCarousel_directions___closed__0, &lp_model_AboutConferenceCarousel_directions___closed__0_once, _init_lp_model_AboutConferenceCarousel_directions___closed__0);
v___x_436_ = lean_unsigned_to_nat(0u);
v___x_437_ = lean_alloc_ctor(0, 2, 0);
lean_ctor_set(v___x_437_, 0, v___x_436_);
lean_ctor_set(v___x_437_, 1, v___x_435_);
return v___x_437_;
}
}
static lean_object* _init_lp_model_AboutConferenceCarousel_vectors___closed__1(void){
_start:
{
lean_object* v___x_438_; lean_object* v___x_439_; lean_object* v___x_440_; 
v___x_438_ = lean_obj_once(&lp_model_AboutConferenceCarousel_vectors___closed__0, &lp_model_AboutConferenceCarousel_vectors___closed__0_once, _init_lp_model_AboutConferenceCarousel_vectors___closed__0);
v___x_439_ = lean_unsigned_to_nat(0u);
v___x_440_ = lean_alloc_ctor(0, 2, 0);
lean_ctor_set(v___x_440_, 0, v___x_439_);
lean_ctor_set(v___x_440_, 1, v___x_438_);
return v___x_440_;
}
}
static lean_object* _init_lp_model_AboutConferenceCarousel_vectors___closed__2(void){
_start:
{
lean_object* v___x_441_; lean_object* v___x_442_; lean_object* v___x_443_; 
v___x_441_ = lean_obj_once(&lp_model_AboutConferenceCarousel_vectors___closed__1, &lp_model_AboutConferenceCarousel_vectors___closed__1_once, _init_lp_model_AboutConferenceCarousel_vectors___closed__1);
v___x_442_ = lean_unsigned_to_nat(1u);
v___x_443_ = lean_alloc_ctor(0, 2, 0);
lean_ctor_set(v___x_443_, 0, v___x_442_);
lean_ctor_set(v___x_443_, 1, v___x_441_);
return v___x_443_;
}
}
static lean_object* _init_lp_model_AboutConferenceCarousel_vectors___closed__3(void){
_start:
{
lean_object* v___x_444_; lean_object* v___x_445_; lean_object* v___x_446_; 
v___x_444_ = lean_obj_once(&lp_model_AboutConferenceCarousel_directions___closed__1, &lp_model_AboutConferenceCarousel_directions___closed__1_once, _init_lp_model_AboutConferenceCarousel_directions___closed__1);
v___x_445_ = lean_unsigned_to_nat(0u);
v___x_446_ = lean_alloc_ctor(0, 2, 0);
lean_ctor_set(v___x_446_, 0, v___x_445_);
lean_ctor_set(v___x_446_, 1, v___x_444_);
return v___x_446_;
}
}
static lean_object* _init_lp_model_AboutConferenceCarousel_vectors___closed__4(void){
_start:
{
lean_object* v___x_447_; lean_object* v___x_448_; lean_object* v___x_449_; 
v___x_447_ = lean_obj_once(&lp_model_AboutConferenceCarousel_vectors___closed__3, &lp_model_AboutConferenceCarousel_vectors___closed__3_once, _init_lp_model_AboutConferenceCarousel_vectors___closed__3);
v___x_448_ = lean_unsigned_to_nat(0u);
v___x_449_ = lean_alloc_ctor(0, 2, 0);
lean_ctor_set(v___x_449_, 0, v___x_448_);
lean_ctor_set(v___x_449_, 1, v___x_447_);
return v___x_449_;
}
}
static lean_object* _init_lp_model_AboutConferenceCarousel_vectors___closed__5(void){
_start:
{
lean_object* v___x_450_; lean_object* v___x_451_; lean_object* v___x_452_; 
v___x_450_ = lean_obj_once(&lp_model_AboutConferenceCarousel_vectors___closed__4, &lp_model_AboutConferenceCarousel_vectors___closed__4_once, _init_lp_model_AboutConferenceCarousel_vectors___closed__4);
v___x_451_ = lean_unsigned_to_nat(1u);
v___x_452_ = lean_alloc_ctor(0, 2, 0);
lean_ctor_set(v___x_452_, 0, v___x_451_);
lean_ctor_set(v___x_452_, 1, v___x_450_);
return v___x_452_;
}
}
static lean_object* _init_lp_model_AboutConferenceCarousel_vectors___closed__6(void){
_start:
{
lean_object* v___x_453_; lean_object* v___x_454_; lean_object* v___x_455_; 
v___x_453_ = lean_obj_once(&lp_model_AboutConferenceCarousel_vectors___closed__1, &lp_model_AboutConferenceCarousel_vectors___closed__1_once, _init_lp_model_AboutConferenceCarousel_vectors___closed__1);
v___x_454_ = lean_unsigned_to_nat(2u);
v___x_455_ = lean_alloc_ctor(0, 2, 0);
lean_ctor_set(v___x_455_, 0, v___x_454_);
lean_ctor_set(v___x_455_, 1, v___x_453_);
return v___x_455_;
}
}
static lean_object* _init_lp_model_AboutConferenceCarousel_vectors___closed__7(void){
_start:
{
lean_object* v___x_456_; lean_object* v___x_457_; lean_object* v___x_458_; 
v___x_456_ = lean_obj_once(&lp_model_AboutConferenceCarousel_directions___closed__1, &lp_model_AboutConferenceCarousel_directions___closed__1_once, _init_lp_model_AboutConferenceCarousel_directions___closed__1);
v___x_457_ = lean_unsigned_to_nat(1u);
v___x_458_ = lean_alloc_ctor(0, 2, 0);
lean_ctor_set(v___x_458_, 0, v___x_457_);
lean_ctor_set(v___x_458_, 1, v___x_456_);
return v___x_458_;
}
}
static lean_object* _init_lp_model_AboutConferenceCarousel_vectors___closed__8(void){
_start:
{
lean_object* v___x_459_; lean_object* v___x_460_; lean_object* v___x_461_; 
v___x_459_ = lean_obj_once(&lp_model_AboutConferenceCarousel_vectors___closed__7, &lp_model_AboutConferenceCarousel_vectors___closed__7_once, _init_lp_model_AboutConferenceCarousel_vectors___closed__7);
v___x_460_ = lean_unsigned_to_nat(0u);
v___x_461_ = lean_alloc_ctor(0, 2, 0);
lean_ctor_set(v___x_461_, 0, v___x_460_);
lean_ctor_set(v___x_461_, 1, v___x_459_);
return v___x_461_;
}
}
static lean_object* _init_lp_model_AboutConferenceCarousel_vectors___closed__9(void){
_start:
{
lean_object* v___x_462_; lean_object* v___x_463_; lean_object* v___x_464_; 
v___x_462_ = lean_obj_once(&lp_model_AboutConferenceCarousel_vectors___closed__8, &lp_model_AboutConferenceCarousel_vectors___closed__8_once, _init_lp_model_AboutConferenceCarousel_vectors___closed__8);
v___x_463_ = lean_unsigned_to_nat(2u);
v___x_464_ = lean_alloc_ctor(0, 2, 0);
lean_ctor_set(v___x_464_, 0, v___x_463_);
lean_ctor_set(v___x_464_, 1, v___x_462_);
return v___x_464_;
}
}
static lean_object* _init_lp_model_AboutConferenceCarousel_vectors___closed__10(void){
_start:
{
lean_object* v___x_465_; lean_object* v___x_466_; lean_object* v___x_467_; 
v___x_465_ = lean_obj_once(&lp_model_AboutConferenceCarousel_vectors___closed__0, &lp_model_AboutConferenceCarousel_vectors___closed__0_once, _init_lp_model_AboutConferenceCarousel_vectors___closed__0);
v___x_466_ = lean_unsigned_to_nat(1u);
v___x_467_ = lean_alloc_ctor(0, 2, 0);
lean_ctor_set(v___x_467_, 0, v___x_466_);
lean_ctor_set(v___x_467_, 1, v___x_465_);
return v___x_467_;
}
}
static lean_object* _init_lp_model_AboutConferenceCarousel_vectors___closed__11(void){
_start:
{
lean_object* v___x_468_; lean_object* v___x_469_; lean_object* v___x_470_; 
v___x_468_ = lean_obj_once(&lp_model_AboutConferenceCarousel_vectors___closed__10, &lp_model_AboutConferenceCarousel_vectors___closed__10_once, _init_lp_model_AboutConferenceCarousel_vectors___closed__10);
v___x_469_ = lean_unsigned_to_nat(2u);
v___x_470_ = lean_alloc_ctor(0, 2, 0);
lean_ctor_set(v___x_470_, 0, v___x_469_);
lean_ctor_set(v___x_470_, 1, v___x_468_);
return v___x_470_;
}
}
static lean_object* _init_lp_model_AboutConferenceCarousel_vectors___closed__12(void){
_start:
{
lean_object* v___x_471_; lean_object* v___x_472_; lean_object* v___x_473_; 
v___x_471_ = lean_obj_once(&lp_model_AboutConferenceCarousel_vectors___closed__7, &lp_model_AboutConferenceCarousel_vectors___closed__7_once, _init_lp_model_AboutConferenceCarousel_vectors___closed__7);
v___x_472_ = lean_unsigned_to_nat(1u);
v___x_473_ = lean_alloc_ctor(0, 2, 0);
lean_ctor_set(v___x_473_, 0, v___x_472_);
lean_ctor_set(v___x_473_, 1, v___x_471_);
return v___x_473_;
}
}
static lean_object* _init_lp_model_AboutConferenceCarousel_vectors___closed__13(void){
_start:
{
lean_object* v___x_474_; lean_object* v___x_475_; lean_object* v___x_476_; 
v___x_474_ = lean_obj_once(&lp_model_AboutConferenceCarousel_vectors___closed__12, &lp_model_AboutConferenceCarousel_vectors___closed__12_once, _init_lp_model_AboutConferenceCarousel_vectors___closed__12);
v___x_475_ = lean_unsigned_to_nat(2u);
v___x_476_ = lean_alloc_ctor(0, 2, 0);
lean_ctor_set(v___x_476_, 0, v___x_475_);
lean_ctor_set(v___x_476_, 1, v___x_474_);
return v___x_476_;
}
}
static lean_object* _init_lp_model_AboutConferenceCarousel_vectors___closed__14(void){
_start:
{
lean_object* v___x_477_; lean_object* v___x_478_; lean_object* v___x_479_; 
v___x_477_ = lean_obj_once(&lp_model_AboutConferenceCarousel_directions___closed__1, &lp_model_AboutConferenceCarousel_directions___closed__1_once, _init_lp_model_AboutConferenceCarousel_directions___closed__1);
v___x_478_ = lean_unsigned_to_nat(2u);
v___x_479_ = lean_alloc_ctor(0, 2, 0);
lean_ctor_set(v___x_479_, 0, v___x_478_);
lean_ctor_set(v___x_479_, 1, v___x_477_);
return v___x_479_;
}
}
static lean_object* _init_lp_model_AboutConferenceCarousel_vectors___closed__15(void){
_start:
{
lean_object* v___x_480_; lean_object* v___x_481_; lean_object* v___x_482_; 
v___x_480_ = lean_obj_once(&lp_model_AboutConferenceCarousel_vectors___closed__14, &lp_model_AboutConferenceCarousel_vectors___closed__14_once, _init_lp_model_AboutConferenceCarousel_vectors___closed__14);
v___x_481_ = lean_unsigned_to_nat(0u);
v___x_482_ = lean_alloc_ctor(0, 2, 0);
lean_ctor_set(v___x_482_, 0, v___x_481_);
lean_ctor_set(v___x_482_, 1, v___x_480_);
return v___x_482_;
}
}
static lean_object* _init_lp_model_AboutConferenceCarousel_vectors___closed__16(void){
_start:
{
lean_object* v___x_483_; lean_object* v___x_484_; lean_object* v___x_485_; 
v___x_483_ = lean_obj_once(&lp_model_AboutConferenceCarousel_vectors___closed__15, &lp_model_AboutConferenceCarousel_vectors___closed__15_once, _init_lp_model_AboutConferenceCarousel_vectors___closed__15);
v___x_484_ = lean_unsigned_to_nat(3u);
v___x_485_ = lean_alloc_ctor(0, 2, 0);
lean_ctor_set(v___x_485_, 0, v___x_484_);
lean_ctor_set(v___x_485_, 1, v___x_483_);
return v___x_485_;
}
}
static lean_object* _init_lp_model_AboutConferenceCarousel_vectors___closed__17(void){
_start:
{
lean_object* v___x_486_; lean_object* v___x_487_; lean_object* v___x_488_; 
v___x_486_ = lean_obj_once(&lp_model_AboutConferenceCarousel_vectors___closed__3, &lp_model_AboutConferenceCarousel_vectors___closed__3_once, _init_lp_model_AboutConferenceCarousel_vectors___closed__3);
v___x_487_ = lean_unsigned_to_nat(1u);
v___x_488_ = lean_alloc_ctor(0, 2, 0);
lean_ctor_set(v___x_488_, 0, v___x_487_);
lean_ctor_set(v___x_488_, 1, v___x_486_);
return v___x_488_;
}
}
static lean_object* _init_lp_model_AboutConferenceCarousel_vectors___closed__18(void){
_start:
{
lean_object* v___x_489_; lean_object* v___x_490_; lean_object* v___x_491_; 
v___x_489_ = lean_obj_once(&lp_model_AboutConferenceCarousel_vectors___closed__17, &lp_model_AboutConferenceCarousel_vectors___closed__17_once, _init_lp_model_AboutConferenceCarousel_vectors___closed__17);
v___x_490_ = lean_unsigned_to_nat(3u);
v___x_491_ = lean_alloc_ctor(0, 2, 0);
lean_ctor_set(v___x_491_, 0, v___x_490_);
lean_ctor_set(v___x_491_, 1, v___x_489_);
return v___x_491_;
}
}
static lean_object* _init_lp_model_AboutConferenceCarousel_vectors___closed__19(void){
_start:
{
lean_object* v___x_492_; lean_object* v___x_493_; lean_object* v___x_494_; 
v___x_492_ = lean_obj_once(&lp_model_AboutConferenceCarousel_directions___closed__0, &lp_model_AboutConferenceCarousel_directions___closed__0_once, _init_lp_model_AboutConferenceCarousel_directions___closed__0);
v___x_493_ = lean_unsigned_to_nat(2u);
v___x_494_ = lean_alloc_ctor(0, 2, 0);
lean_ctor_set(v___x_494_, 0, v___x_493_);
lean_ctor_set(v___x_494_, 1, v___x_492_);
return v___x_494_;
}
}
static lean_object* _init_lp_model_AboutConferenceCarousel_vectors___closed__20(void){
_start:
{
lean_object* v___x_495_; lean_object* v___x_496_; lean_object* v___x_497_; 
v___x_495_ = lean_obj_once(&lp_model_AboutConferenceCarousel_vectors___closed__19, &lp_model_AboutConferenceCarousel_vectors___closed__19_once, _init_lp_model_AboutConferenceCarousel_vectors___closed__19);
v___x_496_ = lean_unsigned_to_nat(0u);
v___x_497_ = lean_alloc_ctor(0, 2, 0);
lean_ctor_set(v___x_497_, 0, v___x_496_);
lean_ctor_set(v___x_497_, 1, v___x_495_);
return v___x_497_;
}
}
static lean_object* _init_lp_model_AboutConferenceCarousel_vectors___closed__21(void){
_start:
{
lean_object* v___x_498_; lean_object* v___x_499_; lean_object* v___x_500_; 
v___x_498_ = lean_obj_once(&lp_model_AboutConferenceCarousel_vectors___closed__20, &lp_model_AboutConferenceCarousel_vectors___closed__20_once, _init_lp_model_AboutConferenceCarousel_vectors___closed__20);
v___x_499_ = lean_unsigned_to_nat(4u);
v___x_500_ = lean_alloc_ctor(0, 2, 0);
lean_ctor_set(v___x_500_, 0, v___x_499_);
lean_ctor_set(v___x_500_, 1, v___x_498_);
return v___x_500_;
}
}
static lean_object* _init_lp_model_AboutConferenceCarousel_vectors___closed__22(void){
_start:
{
lean_object* v___x_501_; lean_object* v___x_502_; lean_object* v___x_503_; 
v___x_501_ = lean_obj_once(&lp_model_AboutConferenceCarousel_directions___closed__1, &lp_model_AboutConferenceCarousel_directions___closed__1_once, _init_lp_model_AboutConferenceCarousel_directions___closed__1);
v___x_502_ = lean_unsigned_to_nat(3u);
v___x_503_ = lean_alloc_ctor(0, 2, 0);
lean_ctor_set(v___x_503_, 0, v___x_502_);
lean_ctor_set(v___x_503_, 1, v___x_501_);
return v___x_503_;
}
}
static lean_object* _init_lp_model_AboutConferenceCarousel_vectors___closed__23(void){
_start:
{
lean_object* v___x_504_; lean_object* v___x_505_; lean_object* v___x_506_; 
v___x_504_ = lean_obj_once(&lp_model_AboutConferenceCarousel_vectors___closed__22, &lp_model_AboutConferenceCarousel_vectors___closed__22_once, _init_lp_model_AboutConferenceCarousel_vectors___closed__22);
v___x_505_ = lean_unsigned_to_nat(0u);
v___x_506_ = lean_alloc_ctor(0, 2, 0);
lean_ctor_set(v___x_506_, 0, v___x_505_);
lean_ctor_set(v___x_506_, 1, v___x_504_);
return v___x_506_;
}
}
static lean_object* _init_lp_model_AboutConferenceCarousel_vectors___closed__24(void){
_start:
{
lean_object* v___x_507_; lean_object* v___x_508_; lean_object* v___x_509_; 
v___x_507_ = lean_obj_once(&lp_model_AboutConferenceCarousel_vectors___closed__23, &lp_model_AboutConferenceCarousel_vectors___closed__23_once, _init_lp_model_AboutConferenceCarousel_vectors___closed__23);
v___x_508_ = lean_unsigned_to_nat(4u);
v___x_509_ = lean_alloc_ctor(0, 2, 0);
lean_ctor_set(v___x_509_, 0, v___x_508_);
lean_ctor_set(v___x_509_, 1, v___x_507_);
return v___x_509_;
}
}
static lean_object* _init_lp_model_AboutConferenceCarousel_vectors___closed__25(void){
_start:
{
lean_object* v___x_510_; lean_object* v___x_511_; lean_object* v___x_512_; 
v___x_510_ = lean_obj_once(&lp_model_AboutConferenceCarousel_vectors___closed__0, &lp_model_AboutConferenceCarousel_vectors___closed__0_once, _init_lp_model_AboutConferenceCarousel_vectors___closed__0);
v___x_511_ = lean_unsigned_to_nat(3u);
v___x_512_ = lean_alloc_ctor(0, 2, 0);
lean_ctor_set(v___x_512_, 0, v___x_511_);
lean_ctor_set(v___x_512_, 1, v___x_510_);
return v___x_512_;
}
}
static lean_object* _init_lp_model_AboutConferenceCarousel_vectors___closed__26(void){
_start:
{
lean_object* v___x_513_; lean_object* v___x_514_; lean_object* v___x_515_; 
v___x_513_ = lean_obj_once(&lp_model_AboutConferenceCarousel_vectors___closed__25, &lp_model_AboutConferenceCarousel_vectors___closed__25_once, _init_lp_model_AboutConferenceCarousel_vectors___closed__25);
v___x_514_ = lean_unsigned_to_nat(4u);
v___x_515_ = lean_alloc_ctor(0, 2, 0);
lean_ctor_set(v___x_515_, 0, v___x_514_);
lean_ctor_set(v___x_515_, 1, v___x_513_);
return v___x_515_;
}
}
static lean_object* _init_lp_model_AboutConferenceCarousel_vectors___closed__27(void){
_start:
{
lean_object* v___x_516_; lean_object* v___x_517_; lean_object* v___x_518_; 
v___x_516_ = lean_obj_once(&lp_model_AboutConferenceCarousel_vectors___closed__1, &lp_model_AboutConferenceCarousel_vectors___closed__1_once, _init_lp_model_AboutConferenceCarousel_vectors___closed__1);
v___x_517_ = lean_unsigned_to_nat(12u);
v___x_518_ = lean_alloc_ctor(0, 2, 0);
lean_ctor_set(v___x_518_, 0, v___x_517_);
lean_ctor_set(v___x_518_, 1, v___x_516_);
return v___x_518_;
}
}
static lean_object* _init_lp_model_AboutConferenceCarousel_vectors___closed__28(void){
_start:
{
lean_object* v___x_519_; lean_object* v___x_520_; lean_object* v___x_521_; 
v___x_519_ = lean_obj_once(&lp_model_AboutConferenceCarousel_directions___closed__1, &lp_model_AboutConferenceCarousel_directions___closed__1_once, _init_lp_model_AboutConferenceCarousel_directions___closed__1);
v___x_520_ = lean_unsigned_to_nat(11u);
v___x_521_ = lean_alloc_ctor(0, 2, 0);
lean_ctor_set(v___x_521_, 0, v___x_520_);
lean_ctor_set(v___x_521_, 1, v___x_519_);
return v___x_521_;
}
}
static lean_object* _init_lp_model_AboutConferenceCarousel_vectors___closed__29(void){
_start:
{
lean_object* v___x_522_; lean_object* v___x_523_; lean_object* v___x_524_; 
v___x_522_ = lean_obj_once(&lp_model_AboutConferenceCarousel_vectors___closed__28, &lp_model_AboutConferenceCarousel_vectors___closed__28_once, _init_lp_model_AboutConferenceCarousel_vectors___closed__28);
v___x_523_ = lean_unsigned_to_nat(0u);
v___x_524_ = lean_alloc_ctor(0, 2, 0);
lean_ctor_set(v___x_524_, 0, v___x_523_);
lean_ctor_set(v___x_524_, 1, v___x_522_);
return v___x_524_;
}
}
static lean_object* _init_lp_model_AboutConferenceCarousel_vectors___closed__30(void){
_start:
{
lean_object* v___x_525_; lean_object* v___x_526_; lean_object* v___x_527_; 
v___x_525_ = lean_obj_once(&lp_model_AboutConferenceCarousel_vectors___closed__29, &lp_model_AboutConferenceCarousel_vectors___closed__29_once, _init_lp_model_AboutConferenceCarousel_vectors___closed__29);
v___x_526_ = lean_unsigned_to_nat(12u);
v___x_527_ = lean_alloc_ctor(0, 2, 0);
lean_ctor_set(v___x_527_, 0, v___x_526_);
lean_ctor_set(v___x_527_, 1, v___x_525_);
return v___x_527_;
}
}
static lean_object* _init_lp_model_AboutConferenceCarousel_vectors___closed__31(void){
_start:
{
lean_object* v___x_528_; lean_object* v___x_529_; lean_object* v___x_530_; 
v___x_528_ = lean_obj_once(&lp_model_AboutConferenceCarousel_directions___closed__0, &lp_model_AboutConferenceCarousel_directions___closed__0_once, _init_lp_model_AboutConferenceCarousel_directions___closed__0);
v___x_529_ = lean_unsigned_to_nat(6u);
v___x_530_ = lean_alloc_ctor(0, 2, 0);
lean_ctor_set(v___x_530_, 0, v___x_529_);
lean_ctor_set(v___x_530_, 1, v___x_528_);
return v___x_530_;
}
}
static lean_object* _init_lp_model_AboutConferenceCarousel_vectors___closed__32(void){
_start:
{
lean_object* v___x_531_; lean_object* v___x_532_; lean_object* v___x_533_; 
v___x_531_ = lean_obj_once(&lp_model_AboutConferenceCarousel_vectors___closed__31, &lp_model_AboutConferenceCarousel_vectors___closed__31_once, _init_lp_model_AboutConferenceCarousel_vectors___closed__31);
v___x_532_ = lean_unsigned_to_nat(0u);
v___x_533_ = lean_alloc_ctor(0, 2, 0);
lean_ctor_set(v___x_533_, 0, v___x_532_);
lean_ctor_set(v___x_533_, 1, v___x_531_);
return v___x_533_;
}
}
static lean_object* _init_lp_model_AboutConferenceCarousel_vectors___closed__33(void){
_start:
{
lean_object* v___x_534_; lean_object* v___x_535_; lean_object* v___x_536_; 
v___x_534_ = lean_obj_once(&lp_model_AboutConferenceCarousel_vectors___closed__32, &lp_model_AboutConferenceCarousel_vectors___closed__32_once, _init_lp_model_AboutConferenceCarousel_vectors___closed__32);
v___x_535_ = lean_unsigned_to_nat(12u);
v___x_536_ = lean_alloc_ctor(0, 2, 0);
lean_ctor_set(v___x_536_, 0, v___x_535_);
lean_ctor_set(v___x_536_, 1, v___x_534_);
return v___x_536_;
}
}
static lean_object* _init_lp_model_AboutConferenceCarousel_vectors___closed__34(void){
_start:
{
lean_object* v___x_537_; lean_object* v___x_538_; lean_object* v___x_539_; 
v___x_537_ = lean_obj_once(&lp_model_AboutConferenceCarousel_directions___closed__1, &lp_model_AboutConferenceCarousel_directions___closed__1_once, _init_lp_model_AboutConferenceCarousel_directions___closed__1);
v___x_538_ = lean_unsigned_to_nat(7u);
v___x_539_ = lean_alloc_ctor(0, 2, 0);
lean_ctor_set(v___x_539_, 0, v___x_538_);
lean_ctor_set(v___x_539_, 1, v___x_537_);
return v___x_539_;
}
}
static lean_object* _init_lp_model_AboutConferenceCarousel_vectors___closed__35(void){
_start:
{
lean_object* v___x_540_; lean_object* v___x_541_; lean_object* v___x_542_; 
v___x_540_ = lean_obj_once(&lp_model_AboutConferenceCarousel_vectors___closed__34, &lp_model_AboutConferenceCarousel_vectors___closed__34_once, _init_lp_model_AboutConferenceCarousel_vectors___closed__34);
v___x_541_ = lean_unsigned_to_nat(0u);
v___x_542_ = lean_alloc_ctor(0, 2, 0);
lean_ctor_set(v___x_542_, 0, v___x_541_);
lean_ctor_set(v___x_542_, 1, v___x_540_);
return v___x_542_;
}
}
static lean_object* _init_lp_model_AboutConferenceCarousel_vectors___closed__36(void){
_start:
{
lean_object* v___x_543_; lean_object* v___x_544_; lean_object* v___x_545_; 
v___x_543_ = lean_obj_once(&lp_model_AboutConferenceCarousel_vectors___closed__35, &lp_model_AboutConferenceCarousel_vectors___closed__35_once, _init_lp_model_AboutConferenceCarousel_vectors___closed__35);
v___x_544_ = lean_unsigned_to_nat(12u);
v___x_545_ = lean_alloc_ctor(0, 2, 0);
lean_ctor_set(v___x_545_, 0, v___x_544_);
lean_ctor_set(v___x_545_, 1, v___x_543_);
return v___x_545_;
}
}
static lean_object* _init_lp_model_AboutConferenceCarousel_vectors___closed__37(void){
_start:
{
lean_object* v___x_546_; lean_object* v___x_547_; lean_object* v___x_548_; 
v___x_546_ = lean_obj_once(&lp_model_AboutConferenceCarousel_vectors___closed__0, &lp_model_AboutConferenceCarousel_vectors___closed__0_once, _init_lp_model_AboutConferenceCarousel_vectors___closed__0);
v___x_547_ = lean_unsigned_to_nat(6u);
v___x_548_ = lean_alloc_ctor(0, 2, 0);
lean_ctor_set(v___x_548_, 0, v___x_547_);
lean_ctor_set(v___x_548_, 1, v___x_546_);
return v___x_548_;
}
}
static lean_object* _init_lp_model_AboutConferenceCarousel_vectors___closed__38(void){
_start:
{
lean_object* v___x_549_; lean_object* v___x_550_; lean_object* v___x_551_; 
v___x_549_ = lean_obj_once(&lp_model_AboutConferenceCarousel_vectors___closed__37, &lp_model_AboutConferenceCarousel_vectors___closed__37_once, _init_lp_model_AboutConferenceCarousel_vectors___closed__37);
v___x_550_ = lean_unsigned_to_nat(12u);
v___x_551_ = lean_alloc_ctor(0, 2, 0);
lean_ctor_set(v___x_551_, 0, v___x_550_);
lean_ctor_set(v___x_551_, 1, v___x_549_);
return v___x_551_;
}
}
static lean_object* _init_lp_model_AboutConferenceCarousel_vectors___closed__39(void){
_start:
{
lean_object* v___x_552_; lean_object* v___x_553_; lean_object* v___x_554_; 
v___x_552_ = lean_obj_once(&lp_model_AboutConferenceCarousel_directions___closed__1, &lp_model_AboutConferenceCarousel_directions___closed__1_once, _init_lp_model_AboutConferenceCarousel_directions___closed__1);
v___x_553_ = lean_unsigned_to_nat(6u);
v___x_554_ = lean_alloc_ctor(0, 2, 0);
lean_ctor_set(v___x_554_, 0, v___x_553_);
lean_ctor_set(v___x_554_, 1, v___x_552_);
return v___x_554_;
}
}
static lean_object* _init_lp_model_AboutConferenceCarousel_vectors___closed__40(void){
_start:
{
lean_object* v___x_555_; lean_object* v___x_556_; lean_object* v___x_557_; 
v___x_555_ = lean_obj_once(&lp_model_AboutConferenceCarousel_vectors___closed__39, &lp_model_AboutConferenceCarousel_vectors___closed__39_once, _init_lp_model_AboutConferenceCarousel_vectors___closed__39);
v___x_556_ = lean_unsigned_to_nat(6u);
v___x_557_ = lean_alloc_ctor(0, 2, 0);
lean_ctor_set(v___x_557_, 0, v___x_556_);
lean_ctor_set(v___x_557_, 1, v___x_555_);
return v___x_557_;
}
}
static lean_object* _init_lp_model_AboutConferenceCarousel_vectors___closed__41(void){
_start:
{
lean_object* v___x_558_; lean_object* v___x_559_; lean_object* v___x_560_; 
v___x_558_ = lean_obj_once(&lp_model_AboutConferenceCarousel_vectors___closed__40, &lp_model_AboutConferenceCarousel_vectors___closed__40_once, _init_lp_model_AboutConferenceCarousel_vectors___closed__40);
v___x_559_ = lean_unsigned_to_nat(12u);
v___x_560_ = lean_alloc_ctor(0, 2, 0);
lean_ctor_set(v___x_560_, 0, v___x_559_);
lean_ctor_set(v___x_560_, 1, v___x_558_);
return v___x_560_;
}
}
static lean_object* _init_lp_model_AboutConferenceCarousel_vectors___closed__42(void){
_start:
{
lean_object* v___x_561_; lean_object* v___x_562_; lean_object* v___x_563_; 
v___x_561_ = lean_obj_once(&lp_model_AboutConferenceCarousel_directions___closed__0, &lp_model_AboutConferenceCarousel_directions___closed__0_once, _init_lp_model_AboutConferenceCarousel_directions___closed__0);
v___x_562_ = lean_unsigned_to_nat(11u);
v___x_563_ = lean_alloc_ctor(0, 2, 0);
lean_ctor_set(v___x_563_, 0, v___x_562_);
lean_ctor_set(v___x_563_, 1, v___x_561_);
return v___x_563_;
}
}
static lean_object* _init_lp_model_AboutConferenceCarousel_vectors___closed__43(void){
_start:
{
lean_object* v___x_564_; lean_object* v___x_565_; lean_object* v___x_566_; 
v___x_564_ = lean_obj_once(&lp_model_AboutConferenceCarousel_vectors___closed__42, &lp_model_AboutConferenceCarousel_vectors___closed__42_once, _init_lp_model_AboutConferenceCarousel_vectors___closed__42);
v___x_565_ = lean_unsigned_to_nat(11u);
v___x_566_ = lean_alloc_ctor(0, 2, 0);
lean_ctor_set(v___x_566_, 0, v___x_565_);
lean_ctor_set(v___x_566_, 1, v___x_564_);
return v___x_566_;
}
}
static lean_object* _init_lp_model_AboutConferenceCarousel_vectors___closed__44(void){
_start:
{
lean_object* v___x_567_; lean_object* v___x_568_; lean_object* v___x_569_; 
v___x_567_ = lean_obj_once(&lp_model_AboutConferenceCarousel_vectors___closed__43, &lp_model_AboutConferenceCarousel_vectors___closed__43_once, _init_lp_model_AboutConferenceCarousel_vectors___closed__43);
v___x_568_ = lean_unsigned_to_nat(12u);
v___x_569_ = lean_alloc_ctor(0, 2, 0);
lean_ctor_set(v___x_569_, 0, v___x_568_);
lean_ctor_set(v___x_569_, 1, v___x_567_);
return v___x_569_;
}
}
static lean_object* _init_lp_model_AboutConferenceCarousel_vectors___closed__45(void){
_start:
{
lean_object* v___x_570_; lean_object* v___x_571_; lean_object* v___x_572_; 
v___x_570_ = lean_obj_once(&lp_model_AboutConferenceCarousel_vectors___closed__3, &lp_model_AboutConferenceCarousel_vectors___closed__3_once, _init_lp_model_AboutConferenceCarousel_vectors___closed__3);
v___x_571_ = lean_unsigned_to_nat(11u);
v___x_572_ = lean_alloc_ctor(0, 2, 0);
lean_ctor_set(v___x_572_, 0, v___x_571_);
lean_ctor_set(v___x_572_, 1, v___x_570_);
return v___x_572_;
}
}
static lean_object* _init_lp_model_AboutConferenceCarousel_vectors___closed__46(void){
_start:
{
lean_object* v___x_573_; lean_object* v___x_574_; lean_object* v___x_575_; 
v___x_573_ = lean_obj_once(&lp_model_AboutConferenceCarousel_vectors___closed__45, &lp_model_AboutConferenceCarousel_vectors___closed__45_once, _init_lp_model_AboutConferenceCarousel_vectors___closed__45);
v___x_574_ = lean_unsigned_to_nat(12u);
v___x_575_ = lean_alloc_ctor(0, 2, 0);
lean_ctor_set(v___x_575_, 0, v___x_574_);
lean_ctor_set(v___x_575_, 1, v___x_573_);
return v___x_575_;
}
}
static lean_object* _init_lp_model_AboutConferenceCarousel_vectors___closed__47(void){
_start:
{
lean_object* v___x_576_; lean_object* v___x_577_; lean_object* v___x_578_; 
v___x_576_ = lean_obj_once(&lp_model_AboutConferenceCarousel_vectors___closed__32, &lp_model_AboutConferenceCarousel_vectors___closed__32_once, _init_lp_model_AboutConferenceCarousel_vectors___closed__32);
v___x_577_ = lean_unsigned_to_nat(13u);
v___x_578_ = lean_alloc_ctor(0, 2, 0);
lean_ctor_set(v___x_578_, 0, v___x_577_);
lean_ctor_set(v___x_578_, 1, v___x_576_);
return v___x_578_;
}
}
static lean_object* _init_lp_model_AboutConferenceCarousel_vectors___closed__48(void){
_start:
{
lean_object* v___x_579_; lean_object* v___x_580_; lean_object* v___x_581_; 
v___x_579_ = lean_obj_once(&lp_model_AboutConferenceCarousel_vectors___closed__35, &lp_model_AboutConferenceCarousel_vectors___closed__35_once, _init_lp_model_AboutConferenceCarousel_vectors___closed__35);
v___x_580_ = lean_unsigned_to_nat(13u);
v___x_581_ = lean_alloc_ctor(0, 2, 0);
lean_ctor_set(v___x_581_, 0, v___x_580_);
lean_ctor_set(v___x_581_, 1, v___x_579_);
return v___x_581_;
}
}
static lean_object* _init_lp_model_AboutConferenceCarousel_vectors___closed__49(void){
_start:
{
lean_object* v___x_582_; lean_object* v___x_583_; lean_object* v___x_584_; 
v___x_582_ = lean_box(0);
v___x_583_ = lean_obj_once(&lp_model_AboutConferenceCarousel_vectors___closed__48, &lp_model_AboutConferenceCarousel_vectors___closed__48_once, _init_lp_model_AboutConferenceCarousel_vectors___closed__48);
v___x_584_ = lean_alloc_ctor(1, 2, 0);
lean_ctor_set(v___x_584_, 0, v___x_583_);
lean_ctor_set(v___x_584_, 1, v___x_582_);
return v___x_584_;
}
}
static lean_object* _init_lp_model_AboutConferenceCarousel_vectors___closed__50(void){
_start:
{
lean_object* v___x_585_; lean_object* v___x_586_; lean_object* v___x_587_; 
v___x_585_ = lean_obj_once(&lp_model_AboutConferenceCarousel_vectors___closed__49, &lp_model_AboutConferenceCarousel_vectors___closed__49_once, _init_lp_model_AboutConferenceCarousel_vectors___closed__49);
v___x_586_ = lean_obj_once(&lp_model_AboutConferenceCarousel_vectors___closed__47, &lp_model_AboutConferenceCarousel_vectors___closed__47_once, _init_lp_model_AboutConferenceCarousel_vectors___closed__47);
v___x_587_ = lean_alloc_ctor(1, 2, 0);
lean_ctor_set(v___x_587_, 0, v___x_586_);
lean_ctor_set(v___x_587_, 1, v___x_585_);
return v___x_587_;
}
}
static lean_object* _init_lp_model_AboutConferenceCarousel_vectors___closed__51(void){
_start:
{
lean_object* v___x_588_; lean_object* v___x_589_; lean_object* v___x_590_; 
v___x_588_ = lean_obj_once(&lp_model_AboutConferenceCarousel_vectors___closed__50, &lp_model_AboutConferenceCarousel_vectors___closed__50_once, _init_lp_model_AboutConferenceCarousel_vectors___closed__50);
v___x_589_ = lean_obj_once(&lp_model_AboutConferenceCarousel_vectors___closed__46, &lp_model_AboutConferenceCarousel_vectors___closed__46_once, _init_lp_model_AboutConferenceCarousel_vectors___closed__46);
v___x_590_ = lean_alloc_ctor(1, 2, 0);
lean_ctor_set(v___x_590_, 0, v___x_589_);
lean_ctor_set(v___x_590_, 1, v___x_588_);
return v___x_590_;
}
}
static lean_object* _init_lp_model_AboutConferenceCarousel_vectors___closed__52(void){
_start:
{
lean_object* v___x_591_; lean_object* v___x_592_; lean_object* v___x_593_; 
v___x_591_ = lean_obj_once(&lp_model_AboutConferenceCarousel_vectors___closed__51, &lp_model_AboutConferenceCarousel_vectors___closed__51_once, _init_lp_model_AboutConferenceCarousel_vectors___closed__51);
v___x_592_ = lean_obj_once(&lp_model_AboutConferenceCarousel_vectors___closed__44, &lp_model_AboutConferenceCarousel_vectors___closed__44_once, _init_lp_model_AboutConferenceCarousel_vectors___closed__44);
v___x_593_ = lean_alloc_ctor(1, 2, 0);
lean_ctor_set(v___x_593_, 0, v___x_592_);
lean_ctor_set(v___x_593_, 1, v___x_591_);
return v___x_593_;
}
}
static lean_object* _init_lp_model_AboutConferenceCarousel_vectors___closed__53(void){
_start:
{
lean_object* v___x_594_; lean_object* v___x_595_; lean_object* v___x_596_; 
v___x_594_ = lean_obj_once(&lp_model_AboutConferenceCarousel_vectors___closed__52, &lp_model_AboutConferenceCarousel_vectors___closed__52_once, _init_lp_model_AboutConferenceCarousel_vectors___closed__52);
v___x_595_ = lean_obj_once(&lp_model_AboutConferenceCarousel_vectors___closed__41, &lp_model_AboutConferenceCarousel_vectors___closed__41_once, _init_lp_model_AboutConferenceCarousel_vectors___closed__41);
v___x_596_ = lean_alloc_ctor(1, 2, 0);
lean_ctor_set(v___x_596_, 0, v___x_595_);
lean_ctor_set(v___x_596_, 1, v___x_594_);
return v___x_596_;
}
}
static lean_object* _init_lp_model_AboutConferenceCarousel_vectors___closed__54(void){
_start:
{
lean_object* v___x_597_; lean_object* v___x_598_; lean_object* v___x_599_; 
v___x_597_ = lean_obj_once(&lp_model_AboutConferenceCarousel_vectors___closed__53, &lp_model_AboutConferenceCarousel_vectors___closed__53_once, _init_lp_model_AboutConferenceCarousel_vectors___closed__53);
v___x_598_ = lean_obj_once(&lp_model_AboutConferenceCarousel_vectors___closed__38, &lp_model_AboutConferenceCarousel_vectors___closed__38_once, _init_lp_model_AboutConferenceCarousel_vectors___closed__38);
v___x_599_ = lean_alloc_ctor(1, 2, 0);
lean_ctor_set(v___x_599_, 0, v___x_598_);
lean_ctor_set(v___x_599_, 1, v___x_597_);
return v___x_599_;
}
}
static lean_object* _init_lp_model_AboutConferenceCarousel_vectors___closed__55(void){
_start:
{
lean_object* v___x_600_; lean_object* v___x_601_; lean_object* v___x_602_; 
v___x_600_ = lean_obj_once(&lp_model_AboutConferenceCarousel_vectors___closed__54, &lp_model_AboutConferenceCarousel_vectors___closed__54_once, _init_lp_model_AboutConferenceCarousel_vectors___closed__54);
v___x_601_ = lean_obj_once(&lp_model_AboutConferenceCarousel_vectors___closed__36, &lp_model_AboutConferenceCarousel_vectors___closed__36_once, _init_lp_model_AboutConferenceCarousel_vectors___closed__36);
v___x_602_ = lean_alloc_ctor(1, 2, 0);
lean_ctor_set(v___x_602_, 0, v___x_601_);
lean_ctor_set(v___x_602_, 1, v___x_600_);
return v___x_602_;
}
}
static lean_object* _init_lp_model_AboutConferenceCarousel_vectors___closed__56(void){
_start:
{
lean_object* v___x_603_; lean_object* v___x_604_; lean_object* v___x_605_; 
v___x_603_ = lean_obj_once(&lp_model_AboutConferenceCarousel_vectors___closed__55, &lp_model_AboutConferenceCarousel_vectors___closed__55_once, _init_lp_model_AboutConferenceCarousel_vectors___closed__55);
v___x_604_ = lean_obj_once(&lp_model_AboutConferenceCarousel_vectors___closed__33, &lp_model_AboutConferenceCarousel_vectors___closed__33_once, _init_lp_model_AboutConferenceCarousel_vectors___closed__33);
v___x_605_ = lean_alloc_ctor(1, 2, 0);
lean_ctor_set(v___x_605_, 0, v___x_604_);
lean_ctor_set(v___x_605_, 1, v___x_603_);
return v___x_605_;
}
}
static lean_object* _init_lp_model_AboutConferenceCarousel_vectors___closed__57(void){
_start:
{
lean_object* v___x_606_; lean_object* v___x_607_; lean_object* v___x_608_; 
v___x_606_ = lean_obj_once(&lp_model_AboutConferenceCarousel_vectors___closed__56, &lp_model_AboutConferenceCarousel_vectors___closed__56_once, _init_lp_model_AboutConferenceCarousel_vectors___closed__56);
v___x_607_ = lean_obj_once(&lp_model_AboutConferenceCarousel_vectors___closed__30, &lp_model_AboutConferenceCarousel_vectors___closed__30_once, _init_lp_model_AboutConferenceCarousel_vectors___closed__30);
v___x_608_ = lean_alloc_ctor(1, 2, 0);
lean_ctor_set(v___x_608_, 0, v___x_607_);
lean_ctor_set(v___x_608_, 1, v___x_606_);
return v___x_608_;
}
}
static lean_object* _init_lp_model_AboutConferenceCarousel_vectors___closed__58(void){
_start:
{
lean_object* v___x_609_; lean_object* v___x_610_; lean_object* v___x_611_; 
v___x_609_ = lean_obj_once(&lp_model_AboutConferenceCarousel_vectors___closed__57, &lp_model_AboutConferenceCarousel_vectors___closed__57_once, _init_lp_model_AboutConferenceCarousel_vectors___closed__57);
v___x_610_ = lean_obj_once(&lp_model_AboutConferenceCarousel_vectors___closed__27, &lp_model_AboutConferenceCarousel_vectors___closed__27_once, _init_lp_model_AboutConferenceCarousel_vectors___closed__27);
v___x_611_ = lean_alloc_ctor(1, 2, 0);
lean_ctor_set(v___x_611_, 0, v___x_610_);
lean_ctor_set(v___x_611_, 1, v___x_609_);
return v___x_611_;
}
}
static lean_object* _init_lp_model_AboutConferenceCarousel_vectors___closed__59(void){
_start:
{
lean_object* v___x_612_; lean_object* v___x_613_; lean_object* v___x_614_; 
v___x_612_ = lean_obj_once(&lp_model_AboutConferenceCarousel_vectors___closed__58, &lp_model_AboutConferenceCarousel_vectors___closed__58_once, _init_lp_model_AboutConferenceCarousel_vectors___closed__58);
v___x_613_ = lean_obj_once(&lp_model_AboutConferenceCarousel_vectors___closed__26, &lp_model_AboutConferenceCarousel_vectors___closed__26_once, _init_lp_model_AboutConferenceCarousel_vectors___closed__26);
v___x_614_ = lean_alloc_ctor(1, 2, 0);
lean_ctor_set(v___x_614_, 0, v___x_613_);
lean_ctor_set(v___x_614_, 1, v___x_612_);
return v___x_614_;
}
}
static lean_object* _init_lp_model_AboutConferenceCarousel_vectors___closed__60(void){
_start:
{
lean_object* v___x_615_; lean_object* v___x_616_; lean_object* v___x_617_; 
v___x_615_ = lean_obj_once(&lp_model_AboutConferenceCarousel_vectors___closed__59, &lp_model_AboutConferenceCarousel_vectors___closed__59_once, _init_lp_model_AboutConferenceCarousel_vectors___closed__59);
v___x_616_ = lean_obj_once(&lp_model_AboutConferenceCarousel_vectors___closed__24, &lp_model_AboutConferenceCarousel_vectors___closed__24_once, _init_lp_model_AboutConferenceCarousel_vectors___closed__24);
v___x_617_ = lean_alloc_ctor(1, 2, 0);
lean_ctor_set(v___x_617_, 0, v___x_616_);
lean_ctor_set(v___x_617_, 1, v___x_615_);
return v___x_617_;
}
}
static lean_object* _init_lp_model_AboutConferenceCarousel_vectors___closed__61(void){
_start:
{
lean_object* v___x_618_; lean_object* v___x_619_; lean_object* v___x_620_; 
v___x_618_ = lean_obj_once(&lp_model_AboutConferenceCarousel_vectors___closed__60, &lp_model_AboutConferenceCarousel_vectors___closed__60_once, _init_lp_model_AboutConferenceCarousel_vectors___closed__60);
v___x_619_ = lean_obj_once(&lp_model_AboutConferenceCarousel_vectors___closed__21, &lp_model_AboutConferenceCarousel_vectors___closed__21_once, _init_lp_model_AboutConferenceCarousel_vectors___closed__21);
v___x_620_ = lean_alloc_ctor(1, 2, 0);
lean_ctor_set(v___x_620_, 0, v___x_619_);
lean_ctor_set(v___x_620_, 1, v___x_618_);
return v___x_620_;
}
}
static lean_object* _init_lp_model_AboutConferenceCarousel_vectors___closed__62(void){
_start:
{
lean_object* v___x_621_; lean_object* v___x_622_; lean_object* v___x_623_; 
v___x_621_ = lean_obj_once(&lp_model_AboutConferenceCarousel_vectors___closed__61, &lp_model_AboutConferenceCarousel_vectors___closed__61_once, _init_lp_model_AboutConferenceCarousel_vectors___closed__61);
v___x_622_ = lean_obj_once(&lp_model_AboutConferenceCarousel_vectors___closed__18, &lp_model_AboutConferenceCarousel_vectors___closed__18_once, _init_lp_model_AboutConferenceCarousel_vectors___closed__18);
v___x_623_ = lean_alloc_ctor(1, 2, 0);
lean_ctor_set(v___x_623_, 0, v___x_622_);
lean_ctor_set(v___x_623_, 1, v___x_621_);
return v___x_623_;
}
}
static lean_object* _init_lp_model_AboutConferenceCarousel_vectors___closed__63(void){
_start:
{
lean_object* v___x_624_; lean_object* v___x_625_; lean_object* v___x_626_; 
v___x_624_ = lean_obj_once(&lp_model_AboutConferenceCarousel_vectors___closed__62, &lp_model_AboutConferenceCarousel_vectors___closed__62_once, _init_lp_model_AboutConferenceCarousel_vectors___closed__62);
v___x_625_ = lean_obj_once(&lp_model_AboutConferenceCarousel_vectors___closed__16, &lp_model_AboutConferenceCarousel_vectors___closed__16_once, _init_lp_model_AboutConferenceCarousel_vectors___closed__16);
v___x_626_ = lean_alloc_ctor(1, 2, 0);
lean_ctor_set(v___x_626_, 0, v___x_625_);
lean_ctor_set(v___x_626_, 1, v___x_624_);
return v___x_626_;
}
}
static lean_object* _init_lp_model_AboutConferenceCarousel_vectors___closed__64(void){
_start:
{
lean_object* v___x_627_; lean_object* v___x_628_; lean_object* v___x_629_; 
v___x_627_ = lean_obj_once(&lp_model_AboutConferenceCarousel_vectors___closed__63, &lp_model_AboutConferenceCarousel_vectors___closed__63_once, _init_lp_model_AboutConferenceCarousel_vectors___closed__63);
v___x_628_ = lean_obj_once(&lp_model_AboutConferenceCarousel_vectors___closed__13, &lp_model_AboutConferenceCarousel_vectors___closed__13_once, _init_lp_model_AboutConferenceCarousel_vectors___closed__13);
v___x_629_ = lean_alloc_ctor(1, 2, 0);
lean_ctor_set(v___x_629_, 0, v___x_628_);
lean_ctor_set(v___x_629_, 1, v___x_627_);
return v___x_629_;
}
}
static lean_object* _init_lp_model_AboutConferenceCarousel_vectors___closed__65(void){
_start:
{
lean_object* v___x_630_; lean_object* v___x_631_; lean_object* v___x_632_; 
v___x_630_ = lean_obj_once(&lp_model_AboutConferenceCarousel_vectors___closed__64, &lp_model_AboutConferenceCarousel_vectors___closed__64_once, _init_lp_model_AboutConferenceCarousel_vectors___closed__64);
v___x_631_ = lean_obj_once(&lp_model_AboutConferenceCarousel_vectors___closed__11, &lp_model_AboutConferenceCarousel_vectors___closed__11_once, _init_lp_model_AboutConferenceCarousel_vectors___closed__11);
v___x_632_ = lean_alloc_ctor(1, 2, 0);
lean_ctor_set(v___x_632_, 0, v___x_631_);
lean_ctor_set(v___x_632_, 1, v___x_630_);
return v___x_632_;
}
}
static lean_object* _init_lp_model_AboutConferenceCarousel_vectors___closed__66(void){
_start:
{
lean_object* v___x_633_; lean_object* v___x_634_; lean_object* v___x_635_; 
v___x_633_ = lean_obj_once(&lp_model_AboutConferenceCarousel_vectors___closed__65, &lp_model_AboutConferenceCarousel_vectors___closed__65_once, _init_lp_model_AboutConferenceCarousel_vectors___closed__65);
v___x_634_ = lean_obj_once(&lp_model_AboutConferenceCarousel_vectors___closed__9, &lp_model_AboutConferenceCarousel_vectors___closed__9_once, _init_lp_model_AboutConferenceCarousel_vectors___closed__9);
v___x_635_ = lean_alloc_ctor(1, 2, 0);
lean_ctor_set(v___x_635_, 0, v___x_634_);
lean_ctor_set(v___x_635_, 1, v___x_633_);
return v___x_635_;
}
}
static lean_object* _init_lp_model_AboutConferenceCarousel_vectors___closed__67(void){
_start:
{
lean_object* v___x_636_; lean_object* v___x_637_; lean_object* v___x_638_; 
v___x_636_ = lean_obj_once(&lp_model_AboutConferenceCarousel_vectors___closed__66, &lp_model_AboutConferenceCarousel_vectors___closed__66_once, _init_lp_model_AboutConferenceCarousel_vectors___closed__66);
v___x_637_ = lean_obj_once(&lp_model_AboutConferenceCarousel_vectors___closed__6, &lp_model_AboutConferenceCarousel_vectors___closed__6_once, _init_lp_model_AboutConferenceCarousel_vectors___closed__6);
v___x_638_ = lean_alloc_ctor(1, 2, 0);
lean_ctor_set(v___x_638_, 0, v___x_637_);
lean_ctor_set(v___x_638_, 1, v___x_636_);
return v___x_638_;
}
}
static lean_object* _init_lp_model_AboutConferenceCarousel_vectors___closed__68(void){
_start:
{
lean_object* v___x_639_; lean_object* v___x_640_; lean_object* v___x_641_; 
v___x_639_ = lean_obj_once(&lp_model_AboutConferenceCarousel_vectors___closed__67, &lp_model_AboutConferenceCarousel_vectors___closed__67_once, _init_lp_model_AboutConferenceCarousel_vectors___closed__67);
v___x_640_ = lean_obj_once(&lp_model_AboutConferenceCarousel_vectors___closed__5, &lp_model_AboutConferenceCarousel_vectors___closed__5_once, _init_lp_model_AboutConferenceCarousel_vectors___closed__5);
v___x_641_ = lean_alloc_ctor(1, 2, 0);
lean_ctor_set(v___x_641_, 0, v___x_640_);
lean_ctor_set(v___x_641_, 1, v___x_639_);
return v___x_641_;
}
}
static lean_object* _init_lp_model_AboutConferenceCarousel_vectors___closed__69(void){
_start:
{
lean_object* v___x_642_; lean_object* v___x_643_; lean_object* v___x_644_; 
v___x_642_ = lean_obj_once(&lp_model_AboutConferenceCarousel_vectors___closed__68, &lp_model_AboutConferenceCarousel_vectors___closed__68_once, _init_lp_model_AboutConferenceCarousel_vectors___closed__68);
v___x_643_ = lean_obj_once(&lp_model_AboutConferenceCarousel_vectors___closed__2, &lp_model_AboutConferenceCarousel_vectors___closed__2_once, _init_lp_model_AboutConferenceCarousel_vectors___closed__2);
v___x_644_ = lean_alloc_ctor(1, 2, 0);
lean_ctor_set(v___x_644_, 0, v___x_643_);
lean_ctor_set(v___x_644_, 1, v___x_642_);
return v___x_644_;
}
}
static lean_object* _init_lp_model_AboutConferenceCarousel_vectors(void){
_start:
{
lean_object* v___x_645_; 
v___x_645_ = lean_obj_once(&lp_model_AboutConferenceCarousel_vectors___closed__69, &lp_model_AboutConferenceCarousel_vectors___closed__69_once, _init_lp_model_AboutConferenceCarousel_vectors___closed__69);
return v___x_645_;
}
}
LEAN_EXPORT uint64_t lp_model_AboutConferenceCarousel_splitMix(lean_object* v_i_646_){
_start:
{
uint64_t v___x_647_; uint64_t v___x_648_; uint64_t v___x_649_; uint64_t v___x_650_; uint64_t v_z_651_; uint64_t v___x_652_; uint64_t v___x_653_; uint64_t v___x_654_; uint64_t v___x_655_; uint64_t v_z_656_; uint64_t v___x_657_; uint64_t v___x_658_; uint64_t v___x_659_; uint64_t v___x_660_; uint64_t v_z_661_; uint64_t v___x_662_; uint64_t v___x_663_; uint64_t v___x_664_; 
v___x_647_ = lean_uint64_of_nat(v_i_646_);
v___x_648_ = 1ULL;
v___x_649_ = lean_uint64_add(v___x_647_, v___x_648_);
v___x_650_ = 11400714819323198485ULL;
v_z_651_ = lean_uint64_mul(v___x_649_, v___x_650_);
v___x_652_ = 30ULL;
v___x_653_ = lean_uint64_shift_right(v_z_651_, v___x_652_);
v___x_654_ = lean_uint64_xor(v_z_651_, v___x_653_);
v___x_655_ = 13787848793156543929ULL;
v_z_656_ = lean_uint64_mul(v___x_654_, v___x_655_);
v___x_657_ = 27ULL;
v___x_658_ = lean_uint64_shift_right(v_z_656_, v___x_657_);
v___x_659_ = lean_uint64_xor(v_z_656_, v___x_658_);
v___x_660_ = 10723151780598845931ULL;
v_z_661_ = lean_uint64_mul(v___x_659_, v___x_660_);
v___x_662_ = 31ULL;
v___x_663_ = lean_uint64_shift_right(v_z_661_, v___x_662_);
v___x_664_ = lean_uint64_xor(v_z_661_, v___x_663_);
return v___x_664_;
}
}
LEAN_EXPORT lean_object* lp_model_AboutConferenceCarousel_splitMix___boxed(lean_object* v_i_665_){
_start:
{
uint64_t v_res_666_; lean_object* v_r_667_; 
v_res_666_ = lp_model_AboutConferenceCarousel_splitMix(v_i_665_);
lean_dec(v_i_665_);
v_r_667_ = lean_box_uint64(v_res_666_);
return v_r_667_;
}
}
LEAN_EXPORT lean_object* lp_model_AboutConferenceCarousel_draw(lean_object* v_bits_668_, lean_object* v_i_669_){
_start:
{
uint64_t v___x_670_; lean_object* v_a_671_; lean_object* v___x_672_; lean_object* v___x_673_; lean_object* v_length_674_; lean_object* v___x_675_; lean_object* v___x_676_; lean_object* v___x_677_; lean_object* v___x_678_; uint8_t v___x_679_; 
v___x_670_ = lp_model_AboutConferenceCarousel_splitMix(v_i_669_);
v_a_671_ = lean_uint64_to_nat(v___x_670_);
v___x_672_ = lean_unsigned_to_nat(1u);
v___x_673_ = lean_nat_add(v_bits_668_, v___x_672_);
v_length_674_ = lean_nat_mod(v_a_671_, v___x_673_);
v___x_675_ = lean_nat_div(v_a_671_, v___x_673_);
lean_dec(v___x_673_);
lean_dec(v_a_671_);
v___x_676_ = lean_unsigned_to_nat(8u);
v___x_677_ = lean_nat_mod(v___x_675_, v___x_676_);
lean_dec(v___x_675_);
v___x_678_ = lean_unsigned_to_nat(0u);
v___x_679_ = lean_nat_dec_eq(v___x_677_, v___x_678_);
lean_dec(v___x_677_);
if (v___x_679_ == 0)
{
lean_object* v___x_680_; uint64_t v___x_681_; lean_object* v___x_682_; lean_object* v___x_683_; lean_object* v___x_684_; lean_object* v___x_685_; 
v___x_680_ = lean_nat_add(v_i_669_, v___x_672_);
v___x_681_ = lp_model_AboutConferenceCarousel_splitMix(v___x_680_);
lean_dec(v___x_680_);
v___x_682_ = lean_uint64_to_nat(v___x_681_);
v___x_683_ = lean_unsigned_to_nat(2u);
v___x_684_ = lean_nat_pow(v___x_683_, v_length_674_);
lean_dec(v_length_674_);
v___x_685_ = lean_nat_mod(v___x_682_, v___x_684_);
lean_dec(v___x_684_);
lean_dec(v___x_682_);
return v___x_685_;
}
else
{
lean_object* v___x_686_; lean_object* v___x_687_; lean_object* v___x_688_; 
v___x_686_ = lean_unsigned_to_nat(2u);
v___x_687_ = lean_nat_pow(v___x_686_, v_length_674_);
lean_dec(v_length_674_);
v___x_688_ = lean_nat_sub(v___x_687_, v___x_672_);
lean_dec(v___x_687_);
return v___x_688_;
}
}
}
LEAN_EXPORT lean_object* lp_model_AboutConferenceCarousel_draw___boxed(lean_object* v_bits_689_, lean_object* v_i_690_){
_start:
{
lean_object* v_res_691_; 
v_res_691_ = lp_model_AboutConferenceCarousel_draw(v_bits_689_, v_i_690_);
lean_dec(v_i_690_);
lean_dec(v_bits_689_);
return v_res_691_;
}
}
LEAN_EXPORT lean_object* lp_model_List_mapTR_loop___at___00AboutConferenceCarousel_generated_spec__0(lean_object* v_a_692_, lean_object* v_a_693_){
_start:
{
if (lean_obj_tag(v_a_692_) == 0)
{
lean_object* v___x_694_; 
v___x_694_ = l_List_reverse___redArg(v_a_693_);
return v___x_694_;
}
else
{
lean_object* v_head_695_; lean_object* v_tail_696_; lean_object* v___x_698_; uint8_t v_isShared_699_; uint8_t v_isSharedCheck_732_; 
v_head_695_ = lean_ctor_get(v_a_692_, 0);
v_tail_696_ = lean_ctor_get(v_a_692_, 1);
v_isSharedCheck_732_ = !lean_is_exclusive(v_a_692_);
if (v_isSharedCheck_732_ == 0)
{
v___x_698_ = v_a_692_;
v_isShared_699_ = v_isSharedCheck_732_;
goto v_resetjp_697_;
}
else
{
lean_inc(v_tail_696_);
lean_inc(v_head_695_);
lean_dec(v_a_692_);
v___x_698_ = lean_box(0);
v_isShared_699_ = v_isSharedCheck_732_;
goto v_resetjp_697_;
}
v_resetjp_697_:
{
lean_object* v___x_700_; lean_object* v___x_701_; lean_object* v___x_702_; lean_object* v___x_703_; lean_object* v___x_704_; lean_object* v___x_705_; lean_object* v___x_706_; lean_object* v_count_707_; lean_object* v___x_708_; lean_object* v___x_709_; lean_object* v_active_710_; lean_object* v___x_711_; lean_object* v___x_712_; lean_object* v___x_713_; lean_object* v_index_714_; lean_object* v___y_716_; lean_object* v___x_724_; lean_object* v___x_725_; lean_object* v___x_726_; lean_object* v___x_727_; lean_object* v___x_728_; uint8_t v___x_729_; 
v___x_700_ = lean_unsigned_to_nat(1u);
v___x_701_ = lean_unsigned_to_nat(16u);
v___x_702_ = lean_unsigned_to_nat(4u);
v___x_703_ = lean_nat_mul(v___x_702_, v_head_695_);
lean_dec(v_head_695_);
v___x_704_ = lp_model_AboutConferenceCarousel_draw(v___x_701_, v___x_703_);
v___x_705_ = lean_unsigned_to_nat(24u);
v___x_706_ = lean_nat_mod(v___x_704_, v___x_705_);
lean_dec(v___x_704_);
v_count_707_ = lean_nat_add(v___x_700_, v___x_706_);
lean_dec(v___x_706_);
v___x_708_ = lean_nat_add(v___x_703_, v___x_700_);
v___x_709_ = lp_model_AboutConferenceCarousel_draw(v___x_701_, v___x_708_);
lean_dec(v___x_708_);
v_active_710_ = lean_nat_mod(v___x_709_, v_count_707_);
lean_dec(v___x_709_);
v___x_711_ = lean_unsigned_to_nat(2u);
v___x_712_ = lean_nat_add(v___x_703_, v___x_711_);
v___x_713_ = lp_model_AboutConferenceCarousel_draw(v___x_701_, v___x_712_);
lean_dec(v___x_712_);
v_index_714_ = lean_nat_mod(v___x_713_, v_count_707_);
lean_dec(v___x_713_);
v___x_724_ = lean_unsigned_to_nat(3u);
v___x_725_ = lean_nat_add(v___x_703_, v___x_724_);
lean_dec(v___x_703_);
v___x_726_ = lp_model_AboutConferenceCarousel_draw(v___x_701_, v___x_725_);
lean_dec(v___x_725_);
v___x_727_ = lean_nat_mod(v___x_726_, v___x_711_);
lean_dec(v___x_726_);
v___x_728_ = lean_unsigned_to_nat(0u);
v___x_729_ = lean_nat_dec_eq(v___x_727_, v___x_728_);
lean_dec(v___x_727_);
if (v___x_729_ == 0)
{
lean_object* v___x_730_; 
v___x_730_ = lean_obj_once(&lp_model_AboutConferenceCarousel_directions___closed__1, &lp_model_AboutConferenceCarousel_directions___closed__1_once, _init_lp_model_AboutConferenceCarousel_directions___closed__1);
v___y_716_ = v___x_730_;
goto v___jp_715_;
}
else
{
lean_object* v___x_731_; 
v___x_731_ = lean_obj_once(&lp_model_AboutConferenceCarousel_directions___closed__0, &lp_model_AboutConferenceCarousel_directions___closed__0_once, _init_lp_model_AboutConferenceCarousel_directions___closed__0);
v___y_716_ = v___x_731_;
goto v___jp_715_;
}
v___jp_715_:
{
lean_object* v___x_717_; lean_object* v___x_718_; lean_object* v___x_719_; lean_object* v___x_721_; 
lean_inc(v___y_716_);
v___x_717_ = lean_alloc_ctor(0, 2, 0);
lean_ctor_set(v___x_717_, 0, v_index_714_);
lean_ctor_set(v___x_717_, 1, v___y_716_);
v___x_718_ = lean_alloc_ctor(0, 2, 0);
lean_ctor_set(v___x_718_, 0, v_active_710_);
lean_ctor_set(v___x_718_, 1, v___x_717_);
v___x_719_ = lean_alloc_ctor(0, 2, 0);
lean_ctor_set(v___x_719_, 0, v_count_707_);
lean_ctor_set(v___x_719_, 1, v___x_718_);
if (v_isShared_699_ == 0)
{
lean_ctor_set(v___x_698_, 1, v_a_693_);
lean_ctor_set(v___x_698_, 0, v___x_719_);
v___x_721_ = v___x_698_;
goto v_reusejp_720_;
}
else
{
lean_object* v_reuseFailAlloc_723_; 
v_reuseFailAlloc_723_ = lean_alloc_ctor(1, 2, 0);
lean_ctor_set(v_reuseFailAlloc_723_, 0, v___x_719_);
lean_ctor_set(v_reuseFailAlloc_723_, 1, v_a_693_);
v___x_721_ = v_reuseFailAlloc_723_;
goto v_reusejp_720_;
}
v_reusejp_720_:
{
v_a_692_ = v_tail_696_;
v_a_693_ = v___x_721_;
goto _start;
}
}
}
}
}
}
static lean_object* _init_lp_model_AboutConferenceCarousel_generated___closed__0(void){
_start:
{
lean_object* v___x_733_; lean_object* v___x_734_; 
v___x_733_ = lean_unsigned_to_nat(1000u);
v___x_734_ = l_List_range(v___x_733_);
return v___x_734_;
}
}
static lean_object* _init_lp_model_AboutConferenceCarousel_generated___closed__1(void){
_start:
{
lean_object* v___x_735_; lean_object* v___x_736_; lean_object* v___x_737_; 
v___x_735_ = lean_box(0);
v___x_736_ = lean_obj_once(&lp_model_AboutConferenceCarousel_generated___closed__0, &lp_model_AboutConferenceCarousel_generated___closed__0_once, _init_lp_model_AboutConferenceCarousel_generated___closed__0);
v___x_737_ = lp_model_List_mapTR_loop___at___00AboutConferenceCarousel_generated_spec__0(v___x_736_, v___x_735_);
return v___x_737_;
}
}
static lean_object* _init_lp_model_AboutConferenceCarousel_generated(void){
_start:
{
lean_object* v___x_738_; 
v___x_738_ = lean_obj_once(&lp_model_AboutConferenceCarousel_generated___closed__1, &lp_model_AboutConferenceCarousel_generated___closed__1_once, _init_lp_model_AboutConferenceCarousel_generated___closed__1);
return v___x_738_;
}
}
LEAN_EXPORT lean_object* lp_model_IO_print___at___00IO_println___at___00AboutConferenceCarousel_printVectors_spec__0_spec__0(lean_object* v_s_739_){
_start:
{
lean_object* v___x_741_; lean_object* v_putStr_742_; lean_object* v___x_743_; 
v___x_741_ = lean_get_stdout();
v_putStr_742_ = lean_ctor_get(v___x_741_, 4);
lean_inc_ref(v_putStr_742_);
lean_dec_ref(v___x_741_);
v___x_743_ = lean_apply_2(v_putStr_742_, v_s_739_, lean_box(0));
return v___x_743_;
}
}
LEAN_EXPORT lean_object* lp_model_IO_print___at___00IO_println___at___00AboutConferenceCarousel_printVectors_spec__0_spec__0___boxed(lean_object* v_s_744_, lean_object* v_a_745_){
_start:
{
lean_object* v_res_746_; 
v_res_746_ = lp_model_IO_print___at___00IO_println___at___00AboutConferenceCarousel_printVectors_spec__0_spec__0(v_s_744_);
return v_res_746_;
}
}
LEAN_EXPORT lean_object* lp_model_IO_println___at___00AboutConferenceCarousel_printVectors_spec__0(lean_object* v_s_747_){
_start:
{
uint32_t v___x_749_; lean_object* v___x_750_; lean_object* v___x_751_; 
v___x_749_ = 10;
v___x_750_ = lean_string_push(v_s_747_, v___x_749_);
v___x_751_ = lp_model_IO_print___at___00IO_println___at___00AboutConferenceCarousel_printVectors_spec__0_spec__0(v___x_750_);
return v___x_751_;
}
}
LEAN_EXPORT lean_object* lp_model_IO_println___at___00AboutConferenceCarousel_printVectors_spec__0___boxed(lean_object* v_s_752_, lean_object* v_a_753_){
_start:
{
lean_object* v_res_754_; 
v_res_754_ = lp_model_IO_println___at___00AboutConferenceCarousel_printVectors_spec__0(v_s_752_);
return v_res_754_;
}
}
LEAN_EXPORT lean_object* lp_model_List_forIn_x27_loop___at___00AboutConferenceCarousel_printVectors_spec__1___redArg(lean_object* v_as_x27_766_, lean_object* v_b_767_){
_start:
{
if (lean_obj_tag(v_as_x27_766_) == 0)
{
lean_object* v___x_769_; 
v___x_769_ = lean_alloc_ctor(0, 1, 0);
lean_ctor_set(v___x_769_, 0, v_b_767_);
return v___x_769_;
}
else
{
lean_object* v_head_770_; lean_object* v_snd_771_; lean_object* v_snd_772_; lean_object* v_tail_773_; lean_object* v_fst_774_; lean_object* v_fst_775_; lean_object* v_fst_776_; lean_object* v_snd_777_; lean_object* v___x_778_; lean_object* v___x_779_; lean_object* v_activeIndex_780_; lean_object* v___x_781_; lean_object* v___x_782_; lean_object* v___x_783_; lean_object* v___x_784_; lean_object* v___x_785_; lean_object* v___x_786_; lean_object* v___x_787_; lean_object* v___x_788_; lean_object* v___x_789_; lean_object* v___x_790_; lean_object* v___x_791_; lean_object* v___x_792_; lean_object* v___x_793_; lean_object* v___x_794_; lean_object* v___x_795_; lean_object* v___x_796_; lean_object* v___x_797_; lean_object* v___x_798_; lean_object* v___x_799_; lean_object* v___x_800_; lean_object* v___x_801_; lean_object* v___x_802_; lean_object* v___x_803_; lean_object* v___x_804_; lean_object* v___x_805_; lean_object* v___x_806_; lean_object* v___x_807_; lean_object* v___x_808_; lean_object* v___x_809_; lean_object* v___x_810_; lean_object* v___x_811_; lean_object* v___x_812_; lean_object* v___y_814_; uint8_t v___x_823_; 
v_head_770_ = lean_ctor_get(v_as_x27_766_, 0);
v_snd_771_ = lean_ctor_get(v_head_770_, 1);
v_snd_772_ = lean_ctor_get(v_snd_771_, 1);
v_tail_773_ = lean_ctor_get(v_as_x27_766_, 1);
v_fst_774_ = lean_ctor_get(v_head_770_, 0);
v_fst_775_ = lean_ctor_get(v_snd_771_, 0);
v_fst_776_ = lean_ctor_get(v_snd_772_, 0);
v_snd_777_ = lean_ctor_get(v_snd_772_, 1);
lean_inc_n(v_fst_774_, 2);
lean_inc_n(v_fst_775_, 2);
v___x_778_ = lean_alloc_ctor(0, 2, 0);
lean_ctor_set(v___x_778_, 0, v_fst_775_);
lean_ctor_set(v___x_778_, 1, v_fst_774_);
lean_inc_ref_n(v___x_778_, 3);
v___x_779_ = lp_model_AboutConferenceCarousel_move(v___x_778_, v_snd_777_);
v_activeIndex_780_ = lean_ctor_get(v___x_779_, 0);
lean_inc(v_activeIndex_780_);
lean_dec_ref(v___x_779_);
v___x_781_ = lean_box(0);
v___x_782_ = ((lean_object*)(lp_model_List_forIn_x27_loop___at___00AboutConferenceCarousel_printVectors_spec__1___redArg___closed__0));
v___x_783_ = l_Nat_reprFast(v_fst_774_);
v___x_784_ = lean_string_append(v___x_782_, v___x_783_);
lean_dec_ref(v___x_783_);
v___x_785_ = ((lean_object*)(lp_model_List_forIn_x27_loop___at___00AboutConferenceCarousel_printVectors_spec__1___redArg___closed__1));
v___x_786_ = lean_string_append(v___x_784_, v___x_785_);
v___x_787_ = l_Nat_reprFast(v_fst_775_);
v___x_788_ = lean_string_append(v___x_786_, v___x_787_);
lean_dec_ref(v___x_787_);
v___x_789_ = ((lean_object*)(lp_model_List_forIn_x27_loop___at___00AboutConferenceCarousel_printVectors_spec__1___redArg___closed__2));
v___x_790_ = lean_string_append(v___x_788_, v___x_789_);
lean_inc(v_fst_776_);
v___x_791_ = l_Nat_reprFast(v_fst_776_);
v___x_792_ = lean_string_append(v___x_790_, v___x_791_);
lean_dec_ref(v___x_791_);
v___x_793_ = ((lean_object*)(lp_model_List_forIn_x27_loop___at___00AboutConferenceCarousel_printVectors_spec__1___redArg___closed__3));
v___x_794_ = lean_string_append(v___x_792_, v___x_793_);
v___x_795_ = l_Int_repr(v_snd_777_);
v___x_796_ = lean_string_append(v___x_794_, v___x_795_);
lean_dec_ref(v___x_795_);
v___x_797_ = ((lean_object*)(lp_model_List_forIn_x27_loop___at___00AboutConferenceCarousel_printVectors_spec__1___redArg___closed__4));
v___x_798_ = lean_string_append(v___x_796_, v___x_797_);
v___x_799_ = l_Nat_reprFast(v_activeIndex_780_);
v___x_800_ = lean_string_append(v___x_798_, v___x_799_);
lean_dec_ref(v___x_799_);
v___x_801_ = ((lean_object*)(lp_model_List_forIn_x27_loop___at___00AboutConferenceCarousel_printVectors_spec__1___redArg___closed__5));
v___x_802_ = lean_string_append(v___x_800_, v___x_801_);
v___x_803_ = lp_model_AboutConferenceCarousel_distance(v___x_778_, v_fst_776_);
v___x_804_ = l_Nat_reprFast(v___x_803_);
v___x_805_ = lean_string_append(v___x_802_, v___x_804_);
lean_dec_ref(v___x_804_);
v___x_806_ = ((lean_object*)(lp_model_List_forIn_x27_loop___at___00AboutConferenceCarousel_printVectors_spec__1___redArg___closed__6));
v___x_807_ = lean_string_append(v___x_805_, v___x_806_);
v___x_808_ = lp_model_AboutConferenceCarousel_offset(v___x_778_, v_fst_776_);
v___x_809_ = l_Int_repr(v___x_808_);
lean_dec(v___x_808_);
v___x_810_ = lean_string_append(v___x_807_, v___x_809_);
lean_dec_ref(v___x_809_);
v___x_811_ = ((lean_object*)(lp_model_List_forIn_x27_loop___at___00AboutConferenceCarousel_printVectors_spec__1___redArg___closed__7));
v___x_812_ = lean_string_append(v___x_810_, v___x_811_);
v___x_823_ = lp_model_AboutConferenceCarousel_isActive(v___x_778_, v_fst_776_);
if (v___x_823_ == 0)
{
lean_object* v___x_824_; 
v___x_824_ = ((lean_object*)(lp_model_List_forIn_x27_loop___at___00AboutConferenceCarousel_printVectors_spec__1___redArg___closed__9));
v___y_814_ = v___x_824_;
goto v___jp_813_;
}
else
{
lean_object* v___x_825_; 
v___x_825_ = ((lean_object*)(lp_model_List_forIn_x27_loop___at___00AboutConferenceCarousel_printVectors_spec__1___redArg___closed__10));
v___y_814_ = v___x_825_;
goto v___jp_813_;
}
v___jp_813_:
{
lean_object* v___x_815_; lean_object* v___x_816_; lean_object* v___x_817_; lean_object* v___x_818_; lean_object* v___x_819_; lean_object* v___x_820_; lean_object* v___x_821_; 
v___x_815_ = lean_string_append(v___x_812_, v___y_814_);
v___x_816_ = ((lean_object*)(lp_model_List_forIn_x27_loop___at___00AboutConferenceCarousel_printVectors_spec__1___redArg___closed__8));
v___x_817_ = lean_string_append(v___x_815_, v___x_816_);
v___x_818_ = lp_model_AboutConferenceCarousel_x(v___x_778_, v_fst_776_);
v___x_819_ = l_Int_repr(v___x_818_);
lean_dec(v___x_818_);
v___x_820_ = lean_string_append(v___x_817_, v___x_819_);
lean_dec_ref(v___x_819_);
v___x_821_ = lp_model_IO_println___at___00AboutConferenceCarousel_printVectors_spec__0(v___x_820_);
if (lean_obj_tag(v___x_821_) == 0)
{
lean_dec_ref_known(v___x_821_, 1);
v_as_x27_766_ = v_tail_773_;
v_b_767_ = v___x_781_;
goto _start;
}
else
{
return v___x_821_;
}
}
}
}
}
LEAN_EXPORT lean_object* lp_model_List_forIn_x27_loop___at___00AboutConferenceCarousel_printVectors_spec__1___redArg___boxed(lean_object* v_as_x27_826_, lean_object* v_b_827_, lean_object* v___y_828_){
_start:
{
lean_object* v_res_829_; 
v_res_829_ = lp_model_List_forIn_x27_loop___at___00AboutConferenceCarousel_printVectors_spec__1___redArg(v_as_x27_826_, v_b_827_);
lean_dec(v_as_x27_826_);
return v_res_829_;
}
}
LEAN_EXPORT lean_object* lp_model_AboutConferenceCarousel_printVectors(lean_object* v_inputs_830_){
_start:
{
lean_object* v___x_832_; lean_object* v___x_833_; 
v___x_832_ = lean_box(0);
v___x_833_ = lp_model_List_forIn_x27_loop___at___00AboutConferenceCarousel_printVectors_spec__1___redArg(v_inputs_830_, v___x_832_);
if (lean_obj_tag(v___x_833_) == 0)
{
lean_object* v___x_835_; uint8_t v_isShared_836_; uint8_t v_isSharedCheck_840_; 
v_isSharedCheck_840_ = !lean_is_exclusive(v___x_833_);
if (v_isSharedCheck_840_ == 0)
{
lean_object* v_unused_841_; 
v_unused_841_ = lean_ctor_get(v___x_833_, 0);
lean_dec(v_unused_841_);
v___x_835_ = v___x_833_;
v_isShared_836_ = v_isSharedCheck_840_;
goto v_resetjp_834_;
}
else
{
lean_dec(v___x_833_);
v___x_835_ = lean_box(0);
v_isShared_836_ = v_isSharedCheck_840_;
goto v_resetjp_834_;
}
v_resetjp_834_:
{
lean_object* v___x_838_; 
if (v_isShared_836_ == 0)
{
lean_ctor_set(v___x_835_, 0, v___x_832_);
v___x_838_ = v___x_835_;
goto v_reusejp_837_;
}
else
{
lean_object* v_reuseFailAlloc_839_; 
v_reuseFailAlloc_839_ = lean_alloc_ctor(0, 1, 0);
lean_ctor_set(v_reuseFailAlloc_839_, 0, v___x_832_);
v___x_838_ = v_reuseFailAlloc_839_;
goto v_reusejp_837_;
}
v_reusejp_837_:
{
return v___x_838_;
}
}
}
else
{
return v___x_833_;
}
}
}
LEAN_EXPORT lean_object* lp_model_AboutConferenceCarousel_printVectors___boxed(lean_object* v_inputs_842_, lean_object* v_a_843_){
_start:
{
lean_object* v_res_844_; 
v_res_844_ = lp_model_AboutConferenceCarousel_printVectors(v_inputs_842_);
lean_dec(v_inputs_842_);
return v_res_844_;
}
}
LEAN_EXPORT lean_object* lp_model_List_forIn_x27_loop___at___00AboutConferenceCarousel_printVectors_spec__1(lean_object* v_as_845_, lean_object* v_as_x27_846_, lean_object* v_b_847_, lean_object* v_a_848_){
_start:
{
lean_object* v___x_850_; 
v___x_850_ = lp_model_List_forIn_x27_loop___at___00AboutConferenceCarousel_printVectors_spec__1___redArg(v_as_x27_846_, v_b_847_);
return v___x_850_;
}
}
LEAN_EXPORT lean_object* lp_model_List_forIn_x27_loop___at___00AboutConferenceCarousel_printVectors_spec__1___boxed(lean_object* v_as_851_, lean_object* v_as_x27_852_, lean_object* v_b_853_, lean_object* v_a_854_, lean_object* v___y_855_){
_start:
{
lean_object* v_res_856_; 
v_res_856_ = lp_model_List_forIn_x27_loop___at___00AboutConferenceCarousel_printVectors_spec__1(v_as_851_, v_as_x27_852_, v_b_853_, v_a_854_);
lean_dec(v_as_x27_852_);
lean_dec(v_as_851_);
return v_res_856_;
}
}
lean_object* initialize_Init(uint8_t builtin);
lean_object* initialize_Init(uint8_t builtin);
void lean_initialize_runtime_module();
static bool _G_initialized = false;
LEAN_EXPORT lean_object* initialize_model_Model_AboutConferenceCarousel(uint8_t builtin) {
lean_object * res;
if (_G_initialized) return lean_io_result_mk_ok(lean_box(0));
_G_initialized = true;
lean_initialize_runtime_module();
res = initialize_Init(builtin);
if (lean_io_result_is_error(res)) return res;
lean_dec_ref(res);
res = initialize_Init(builtin);
if (lean_io_result_is_error(res)) return res;
lean_dec_ref(res);
lp_model_AboutConferenceCarousel_directions = _init_lp_model_AboutConferenceCarousel_directions();
lean_mark_persistent(lp_model_AboutConferenceCarousel_directions);
lp_model_AboutConferenceCarousel_vectors = _init_lp_model_AboutConferenceCarousel_vectors();
lean_mark_persistent(lp_model_AboutConferenceCarousel_vectors);
lp_model_AboutConferenceCarousel_generated = _init_lp_model_AboutConferenceCarousel_generated();
lean_mark_persistent(lp_model_AboutConferenceCarousel_generated);
return lean_io_result_mk_ok(lean_box(0));
}
#ifdef __cplusplus
}
#endif
