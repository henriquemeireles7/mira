#!/usr/bin/env python3
import sys
T='''## Objective\n\n## Why this matters now\n\n## Read first\n- projects/<project>/plan.md\n- projects/<project>/AGENTS.md\n\n## Constraints\n\n## Deliverable\n\n## Acceptance criteria\n- \n\n## Handoff\n'''
if len(sys.argv) > 1:
    open(sys.argv[1],'w').write(T)
    print(sys.argv[1])
else:
    print(T)
