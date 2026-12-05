#!/bin/bash
# Conta palavras do corpo dos posts (sem frontmatter, imports, componentes e tabelas de markup)
for f in "$@"; do
  n=$(sed '1,/^---$/{/^---$/!d}' "$f" | sed '1,/^---$/d' | grep -v '^import \|^<[A-Z]' | wc -w)
  printf "%5s %s\n" "$n" "$(basename "$f")"
done
