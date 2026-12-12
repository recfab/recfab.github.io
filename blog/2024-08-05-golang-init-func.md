---
created: 2024-08-05T12:51:00-07:00
up: "[[Golang]]"
title: Golang's init() function
aliases:
tags:
  - Golang
---
# Golang's `init()` function

- automatically called once per package, the first time it's imported
- cannot rely on order of exec when importing multiple packages that have `init()` functions

## References

- [The Go Init function](https://tutorialedge.net/golang/the-go-init-function/) on _Tutorial Edge_