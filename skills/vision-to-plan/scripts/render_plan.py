#!/usr/bin/env python3
import sys
from pathlib import Path

TEMPLATE = """# PLAN.md

## Goal

## Product scope

## Non-goals

## Users and primary jobs

## Success criteria

## Architecture decisions

## System components

## Data model / persistent state

## External services and providers

## Security / reliability requirements

## Delivery phases

## Milestone checklist

## Risks and open questions

## Task seeding notes
"""

if len(sys.argv) != 3:
    raise SystemExit('usage: render_plan.py <vision-file> <output-file>')
output = Path(sys.argv[2])
output.write_text(TEMPLATE)
print(str(output))
