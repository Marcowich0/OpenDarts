# OpenDarts vision

This document records what OpenDarts is meant to achieve. It holds goals only.
Stack, architecture and detection method are decided later and are listed under
[Not decided yet](#not-decided-yet).

## Goal

An open source automatic scoring system for steel-tip darts. Cameras around a
normal dartboard detect each dart as it lands, and the software scores the game
without any manual input.

## Principles

1. **Free and open for everyone.** Software, 3D models and the parts list are
   public, so anyone can build the system themselves.
2. **Modern and visually appealing.** The interface should look and feel like a
   current product, not a hobby tool.
3. **Agent-first.** The code is written mainly by coding agents. Language,
   project structure and code style are chosen for how well agents can read,
   change and verify them.

## Hardware

| Part | Requirement |
| --- | --- |
| Dartboard | A normal steel-tip board, unmodified. |
| Cameras | Several, mounted around the board. |
| Board light | White light ring that illuminates the board. Colour temperature adjustable from warm to cold. PWM frequency high enough that the cameras see no flicker. |
| Effect light | Addressable LED strip around the board, for effects. |
| Structure | 3D printed. Holds the cameras and both light rings. |
| Controller | Drives both light rings: either one controller for both, or one each. |
| Power supply | Powers the lights and the controller. |
| Board computer | A small computer at the board, for example a Raspberry Pi. |

**Build tiers:** the project will offer two or three tiers of parts at different
price levels. There is no target price yet. The first build is the premium tier,
with no fixed budget.

## Software

- **First game mode:** 501. More modes come later.
- **Automatic detection:** darts are detected and scored as the player throws.
- **Accuracy:** at least 99% of darts scored correctly, on par with Autodarts
  and other premium systems.
- **Local play first:** all players throw at the same board.
- **Display on any device:** the score can be shown on a phone or tablet beside
  the player, on a screen next to the board, or on a computer. The display is
  modular, so a setup can use any of them.
- **Player statistics:** the system keeps statistics for every player.
- **Effect light:** reacts to the game, for example when a player hits a high
  score, and shows whose turn it is.
- **Two parts:** software on the board computer, and a backend. The backend runs
  either on a separate server or on the board computer itself.

## Not decided yet

These are settled in the design session that follows this document:

- How darts are detected (method, number and type of cameras).
- How work is split between the board computer and the backend, and where the
  backend runs.
- Languages, frameworks and the rest of the stack.
- One light controller or two, and which hardware.
- How the display works across phone, tablet, screen and computer.
- How players, accounts and statistics are stored.
- Which parts go in each build tier.
- The exact effects of the effect light.
- Licence for the software and for the hardware files.

## Open questions about the goals

- **Corrections:** how does a player correct a wrongly scored dart?
- **Online play:** is play between boards a later goal, or out of scope?
- **Builder skill:** how much skill should building one require (soldering,
  3D printing, calibration)?
