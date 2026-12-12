---
date: 2023-07-15
---
# Monad

- subclass of Applicative

## Functions

```haskell
class Monad m where
(>>=)  :: m a -> (  a -> m b) -> m b
(>>)   :: m a ->  m b         -> m b
return ::   a                 -> m a
```

### Operators

- `(>>=)` is infix form of `bind`

## Laws

```haskell
return a >>= k                  =  k a
m        >>= return             =  m
m        >>= (\x -> k x >>= h)  =  (m >>= k) >>= h
```

## References

- [Monad](https://wiki.haskell.org/Monad) on the HaskellWiki.
