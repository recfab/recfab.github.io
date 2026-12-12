---
date: 2023-07-15
---
# Functor

Represents a mapping between categories

## Functions

```haskell
class Functor f where
    fmap :: (a -> b) -> f a -> f b
    (<$) :: a -> f b -> f a
```

### Operators

- `<$>` - infix form of `fmap`

## Laws

```haskell
fmap id = id
fmap (f . g) = fmap f . fmap g
```

## External Links

- [Functor](https://wiki.haskell.org/Functor) on the HaskellWiki
- [The functor design pattern](https://www.haskellforall.com/2012/09/the-functor-design-pattern.html) on Haskell for All
