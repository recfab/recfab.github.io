---
tags: []
created: 2025-10-03T09:40:01-0700
title: The 'transient' keyword in Java
---

- `transient` on a field means it won't be serialized
	- those fields will have their default values when deserialized
- use cases
	- derived or calculated fields
	- non-serializable references
	- fields that do not represent the state of the object
	- sensitive data you don't want to send over the network
- when paired with the `final` keyword and newing-up (neither _baeldung_ nor _geeksforgeeks_ suggests a use-case for pairing these keywords)
	- if right hand side is a literal, value will be that literal
	- if a e.g. `new String(...)`, value will be null

## References

- [transient keyword in Java - GeeksforGeeks](https://www.geeksforgeeks.org/transient-keyword-java/)
- [The transient Keyword in Java \| Baeldung](https://www.baeldung.com/java-transient-keyword)

