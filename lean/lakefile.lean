import Lake
open Lake DSL

package model

@[default_target]
lean_lib Model where
  globs := #[.submodules `Model]
