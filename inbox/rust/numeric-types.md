# Numeric types

Numeric types in rust follow a common naming convention: `<kind><size>`.

- `<kind>` means whether it is a signed integer, unsigned integer, float, etc.
  - `u` = unsigned integers
  - `i` = signed integers
  - `f` = float
- `<size>` means how how many bits are used
  - `8` = 8 bits, etc.
  - `16`
  - `32`
  - `64`
  - `128`
  - `size` = the default size on the target architecture

| kind             | size    | 8 bit | 16 bit | 32 bit | 64 bit | 128 bit |
| ---------------- | ------- | ----- | ------ | ------ | ------ | ------- |
| unsigned integer | `usize` | `u8`  | `u16`  | `u32`  | `u64`  | `u128`  |
| signed integer   | `isize` | `i8`  | `i16`  | `i32`  | `i64`  | `i128`  |
| float integer    | `fsize` | `f8`  | `f16`  | `f32`  | `f64`  | `f128`  |

## References

- [Numeric types](https://doc.rust-lang.org/reference/types/numeric.html) in _The Rust Reference_
