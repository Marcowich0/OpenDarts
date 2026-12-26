# 4-camera ring

Four slim arms that flow into one light ring, with a camera in the tip of each arm. The
base hides completely behind a normal dartboard surround, and the effect light shines
out of the gap at the wall.

You build the whole frame on the ground, where the parts line themselves up. It then hangs on **four wall screws**, plus your dartboard bracket.

![Render](renders/hero.png)

**Status:** CAD and slicing only. Nothing has been printed yet. Print the
[test parts](#print-these-first) before the full set.

## How it fits together

![Exploded view](renders/exploded-view.png)

Open [assembly.html](assembly.html) in a browser to turn the model, pull it apart, follow each
cable, and go through the assembly in eight steps. It works offline.

The same exploded view is part of the CAD model. Open `opendarts-camera-ring-4.sc` in SolidCraft and
run the command **Show Exploded View** with the view "Exploded view". Run it again without a view to
put the model back together. The named views "Exploded, angle", "Exploded, side" and "Assembled" set the camera.
The parts are grouped by assembly step, with all screws and heat inserts included.

## Files

- [assembly.html](assembly.html): interactive exploded view with wiring and assembly steps.
- `opendarts-camera-ring-4.sc`: editable SolidCraft design. The parameter
  `bracket_depth` (default 12 mm) sets the pedestal height to match your dartboard
  bracket. The 180 and 240 mm arms are hidden in the group "Other arm heights".
- `opendarts-camera-ring-4.step`: all printed parts, without cables and reference parts.
- [camera-position.html](camera-position.html): interactive page that shows what the camera
  sees at each height, with the calculations. Download it and open it in a browser.
- `stl/`: one file per part, in print orientation. The suffix `_x4` is the quantity
  to print.

## You also need

- A steel-tip dartboard, 451 mm diameter and 38 mm thick.
- A one-piece dartboard surround, up to 683 mm outer diameter. It is drawn as
  680 mm wide and 33 mm thick. It has to pass through the light ring and between the
  legs, so a wider one will not fit.

The surround grips the board as usual and rests on 16 small posts that are part of the base ring. With 6 mm
posts and a 33 mm surround, its front sits 5 mm behind the board face. Change the
`surround_gap` parameter in the design file if your surround is thicker or thinner.

## Main dimensions

| Item | Value |
| --- | --- |
| On the wall | 680 mm, the surround itself, plus four 37 mm wide legs reaching 725 mm |
| Widest point | about 800 mm, corner to corner across the camera arms |
| Base ring | 679 mm outer diameter, 36 mm deep, hidden behind the surround |
| Dartboard | back face 37 mm from the wall, front face 75 mm |
| Light ring | 684 mm inner, 724 mm outer, front face 167 mm from the wall |
| Lens position | 350 mm from the centre of the board |
| Camera tilt | 34, 37 and 40 degrees on the 180, 210 and 240 mm arms |
| Light ring depth | 21 mm, with a 17.6 mm diffuser |
| Board light strip | 2.21 m, up to 10 mm wide |
| Effect strip | 2.08 m, up to 10 mm wide |
| Largest part | plain light ring segment, 219 mm square when turned diagonally. Every part fits a Bambu Lab P1S |

Measure the throw line from the board face, not from the wall.

## Camera height

Swap the whole camera arm to change the height. Two M3 screws on the outside hold each
arm. The arm sits on the leg's tenon and clamps the light ring in place.

| Arm | Lens above board face |
| --- | --- |
| `camera-arm-180` | 180 mm |
| `camera-arm-210` | 210 mm (start here) |
| `camera-arm-240` | 240 mm |

The tip of the arm is 282, 312 or 342 mm from the wall.

### Why the cameras sit where they do

Calculated for the [HBVCAM IMX179 camera](../../docs/CAMERA.md) at 1920 x 1080, with the
field of view from a first rough ruler test (about 80 degrees wide):

| Arm | Picture used | Worst detail, one camera | Worst detail, four cameras |
| --- | --- | --- | --- |
| 180 mm | 89% | 1.35 mm per pixel | 0.22 mm per pixel |
| 210 mm | 88% | 1.20 mm per pixel | 0.22 mm per pixel |
| 240 mm | 89% | 1.09 mm per pixel | 0.23 mm per pixel |

"Picture used" is how far the board and dart barrels reach towards the edge of the picture.
The rest is margin. The heights match existing systems: the depth of Target Omni, Winmau
Autodarts X and Scolia Home allows at most about 205 to 250 mm, and two home-built guides
use about 260 mm.

The full calculation, the comparison with other systems, the reason for four cameras and a ruler test for your own camera are
in [camera-position.html](camera-position.html). The lit ring on the opposite side is
visible at the top of the picture, so use a fixed exposure or crop that part.

The blue shape is what one camera sees, drawn from the ruler test. It is also in the design file
as the hidden body `REF camera view`.

![What one camera sees](renders/camera-view.png)

### Camera head

The camera screws onto the back of the face plate. The plate then slides into the head of the arm,
and one small screw on each side locks it. To take a camera out, remove those two screws.

![Camera head](renders/camera-head.png)

### Light ring joints

There are only two kinds of segments. The four at the camera arms have pockets that are open at the back. The four
between them have wedge-shaped tongues that drop into the pockets from behind, in any order. One screw from behind
clamps each joint. From the front and the sides you only see a thin line.

![Light ring joint from behind, pulled apart](renders/ring-joint.png)

![The same joint from the front](renders/ring-front.png)

These are the designs we compared, with the bending strength of the tongue where it leaves the segment:

| Design | Seen from the front | Strength in and out / up and down | Why or why not |
| --- | --- | --- | --- |
| Tongue slides in, screw from the side | slot, 20 mm long | 61 / 235 mm³ | visible, and the screw does little against bending |
| Hidden tongue slides in, screw from behind | thin line | 62 / 210 mm³ | the tongue needs support when printed, and the ring must be joined in two halves |
| **Wedge drops in from behind, screw from behind** | thin line | **77 / 278 mm³** | chosen: strongest, prints without support, and the screw is only pulled along its length |

The joints sit halfway between a camera arm and the middle of the gap, where the ring bends least when it is pushed.

### Base plate and legs

Each leg is one solid piece, from the base plate to the pin that carries the camera arm. Pegs on the foot fit into
two quarters of the base plate, and the base ring fits over all four feet. The parts can only go together at
the right angles, so there is nothing to measure or adjust.

![Base plate, leg and base ring](renders/base-plate.png)

![Side view](renders/side.png)

## LED strips

There are two strips, each in its own channel behind clip-on diffusers. In this picture
some diffusers are removed, and the LEDs are only drawn for illustration.

![LED strips](renders/led-strips.png)

- **Board light (white):** goes all the way round the inside of the light ring, in front
  of the surround, and shines inwards on the board. Its wire goes through a hole in the
  ring into a slot in the top of the upper left leg. Use a 24 V tunable white COB strip, 10 mm wide, with three
  wires so warm and cold can be lit together. The diffuser sits 3 to 6 mm in front of it.
- **Effects (colour):** goes all the way round the base ring, behind the edge of the
  surround, and shines outwards through the gap at the wall. It passes inside the four
  legs without a break. Its wire goes in through a small hole at the bottom outlet and round to
  the LED controller.

## Camera

Made for the HBVCAM IMX179 8MP camera with the 100 degree lens. See
[CAMERA.md](../../docs/CAMERA.md) for its specifications. Remove the outer rim first, so
the board is 32 x 32 mm with holes 28 mm apart. The lens is assumed to reach 17 mm in
front of the board, so measure yours before printing. The camera screws onto the face
plate, which is screwed into the arm. The cable runs inside the arm, and the leg.

## Electronics

The electronics sit behind the dartboard and surround, on the base plate. Everything is held with cable ties, so you
can use other converters, another controller or another computer without new brackets:

- There is room for a tie up to 5 mm wide under the middle of every bar. Use two ties for each component.
- Thread the ties before you hang the frame. It is much easier while you can reach both sides.
- The plate also has a 2.6 mm hole every 20 mm. An M3 screw should reach at most 3 mm into it, or it touches the wall.

![Electronics](renders/electronics-bay.png)

There is 37 mm between the wall and the board. **Components on the base plate can be up to 32 mm thick.**

| Position | Component | Size used for the fit check |
| --- | --- | --- |
| Left | QuinLED An-Penta-Plus in its aluminium case, held by two long cable ties | 132 x 120 x 29 mm, plus 30 mm at each end for plugs |
| Top | Raspberry Pi 5 with cooler, on a printed tray, all held with cable ties | 85 x 56 x 18 mm |
| Right | Buck converter for the effect strip, if the strip needs another voltage | drawn as 64 x 57 x 22 mm; other sizes fit too |
| Below the centre | 5 V buck converter for the Pi | drawn as 64 x 57 x 22 mm; other sizes fit too |
| Bottom | Mean Well UHP-200-24 power supply, in two housings that slot in under the lower legs | 194 x 55 x 26 mm |

### Wiring

![Wiring](renders/wiring.png)

| Cable | Colour in the picture | From and to | Wires |
| --- | --- | --- | --- |
| Mains | dark grey | bottom outlet to the power supply | 3 x 0.75 mm², sheathed, with earth |
| 24 V main | red | power supply to the power input of the LED controller | 2 x 1.5 mm² |
| 24 V for the Pi | orange | power supply to the 5 V converter | 2 x 0.5 mm², 3 A fuse at the power supply |
| 5 V for the Pi | yellow | 5 V converter to USB-C on the Pi | 2 x 1 mm², short |
| Board light | brown | LED controller through the upper left leg | 3 x 0.5 mm²: 24 V, L1 cold white, L2 warm white |
| Effect strip | purple | blue socket on the LED controller to the bottom of the base ring | 3 x 0.5 mm²: power, data, ground |
| Effect strip converter | green | orange socket on the LED controller to the converter and back | 4 x 0.5 mm² |
| 4 cameras | blue | arm and leg to the USB ports on the Pi | the camera's own cable, about 4 mm thick |

- The cables have room everywhere in the model at these thicknesses. The wire sizes are our
  suggestions, so check them against your own power use.
- Each camera needs 0.55 to 0.9 m of cable from the camera to the Pi. The lower left one is longest.
- Pull the camera cables through with the small camera plug first. The channel is 8 x 13 mm, which
  is too narrow for most USB plugs.
- The LED controller has its power input at one end and both strips and the converter at the other.
  The order of the sockets along each end is a guess.
- The orange socket is switched by a relay. Set it up in the software, or the effect strip gets no
  power. See the [QuinLED guide](https://quinled.info/quinled-an-penta-plus-buck-converter-terminal/).

### LED controller

The [QuinLED An-Penta-Plus](https://quinled.info/quinled-an-penta-plus/) can run both strips, so
no second controller is needed:

- **Board light:** connect the warm and cold channels to two of the five dimmed outputs.
- **Effect strip:** connect it to the blue data output. That output gets its power through the
  orange "Buck In / Buck Out" connector.

Keep the case. The circuit board has no mounting holes of its own. The case size comes from the
[manufacturer's drawing](https://quinled.info/quinled-an-penta-plus-dimensions/); the space for
plugs is an estimate. Only 3 mm is left between the case and the board, so check that your board
has nothing sticking out at the back. Metal around the case weakens Wi-Fi, so use the Ethernet
port or place the antenna outside the case.

### Which computer

- **Raspberry Pi 5 with four cameras** is what the tray is made for. Give each camera its
  own USB port and do not use a hub. Start with 1080p at 10 to 15 frames per second.
- **The 5 V converter must deliver 5 A.** The Pi limits its USB ports to 600 mA in total
  unless it detects a 5 A USB-C supply, and four cameras can draw about 800 mA. With a
  converter it will not detect one, so set `usb_max_current_enable=1` in `config.txt`. Do this
  only if the converter and its wiring can really deliver 5 A.
- **ASUS NUC** also runs four cameras, and is the better choice for five. It is about 36 mm
  tall, so it still does not fit behind the board. Place it outside and bring the four USB cables
  through the bottom outlet (32 mm wide, 10 mm deep).
- **Raspberry Pi 4** is not recommended, because all its USB ports share one connection.

This comes from data sheets and other people's reports. It has not been tested with these
cameras.

### Power supply

![Power supply and converters](renders/power-supply.png)

The space fits a **Mean Well UHP-200-24**: 24 V, 200 W, no fan, 26 mm tall. The UHP-350 and
UHP-500 are 31 mm tall and do not fit these housings.

> **Mains voltage.** The supply has open screw terminals. Let someone qualified connect it, and
> follow your local rules. Always connect the earth wire to the supply, use a fused plug, and
> never switch it on without the two printed covers. Unplug it before you take the board down.

- Two printed end housings hold the supply and cover the terminals. A bar on each one slots in under a leg
  and is held by a cable tie. The covers have screws on purpose, so nobody opens them without a tool.
  They fit a supply of 194 x 55 x 26 mm. For another length, change the housings or place the supply outside
  the ring. The mains cable goes in on one side and 24 V comes out on the other.
- Print the end housings and covers in a flame-retardant material, not PLA.
- Aim for at most about 120 W in continuous use. Mean Well's figures assume free air and a metal
  plate behind the supply, and this space has neither. Check the temperature after an hour with
  all the lights on. If it gets hot, place the supply outside the ring.
- Tie each cable down with a cable tie through the two slots in the housing, so it cannot be pulled out
  of the terminals.
- If you use an external 24 V adapter instead, leave the housings out and bring its cable in through
  the bottom outlet.

### Buck converters

Fasten each converter anywhere on the base plate with two cable ties. A 24 V to 5 V model rated for 10 A, such as the
[ATO WG-1224S0510](https://www.ato.com/Content/doc/dc-dc-converter-12v-24v-to-5v/ATOWG-1224S0510.pdf)
(64 x 57 x 22 mm), fits. We have not tested it with a Raspberry Pi 5.

### Cooling

The base ring has more than 50 small air slots close to the wall. Check the temperature of the
power supply, Pi, controller and converters in use.

## Hardware

| Part | Quantity | Used for |
| --- | --- | --- |
| M3 heat-set insert, 5.7 mm long (4 mm hole) | 8 | two in the top of each leg |
| M3 x 10, head up to 6 mm wide | 8 | camera arms to legs |
| M3 x 8 | 8 | 4 base ring to legs, 4 power supply covers |
| M3 x 10 countersunk | 8 | base plate to legs, from behind |
| M3 x 16 countersunk | 8 | light ring joints, from behind |
| M2 x 8 | 8 | two for each camera |
| M2 x 8 countersunk | 8 | camera heads, one on each side |
| Cable tie, 3.6 mm wide, 200 mm long | 10 | 4 converters, 2 Pi tray, 2 supply housings, 2 supply cables |
| Cable tie, up to 4.8 mm wide, 370 mm long | 2 | LED controller |
| Cable tie, 2.5 mm wide, 100 mm long | 2 | Raspberry Pi to its tray, through its mounting holes |
| 5 x 60 mm pan head wall screw, with a plug that suits your wall | 4 | one through the foot of each leg |
| Dartboard bracket screws, 25 mm longer than usual | as bracket | through the pedestal |

**Only eight heat inserts.** They sit where the camera arms are screwed on, because arms are what you
take off again to change the height. All other small screws cut their own thread in the plastic. Turn them in
slowly and stop when they are snug. If you take one out, find the old thread before you tighten it again.

### Strength

Calculated with the measured cross-sections of the parts, for a push of 50 N (about 5 kg):

| Push | Movement | Highest stress |
| --- | --- | --- |
| Tip of a camera arm, inwards or outwards | 6 mm | 13 MPa in the foot of the leg |
| Tip of a camera arm, sideways | 3 mm | 3 MPa |
| Light ring between two arms | 2 to 5 mm | 7 MPa |

Printed PLA usually breaks at 40 MPa or more along the layers and about 20 MPa across them. This is a simplified
calculation and has not been tested on a printed part. It leaves out the play in the joints. The same push on an
arm can pull a wall screw with up to 600 N, so in plasterboard use metal hollow-wall anchors or screw into a stud.

## Printing

The STL files are already turned the right way. All parts fit the Bambu Lab P1S one at a time,
clear of the corner that the printer blocks at the front left.

- Camera arms lie on their side, so the layers follow the curve. Legs lie on their
  side too, so the layers run along the whole beam. Print the legs with 4 walls. Six thin ribs under the pin are part
  of the leg file and hold it up during printing. Break them off afterwards.
- Print **without supports**. The widest bridge is the 33 mm roof of the camera pocket.
  A little sag there is hidden and does not touch the camera. Turn on support for that
  pocket only if your printer bridges badly.
- Diffusers: translucent white or natural PETG. Everything else: matt PLA or PETG,
  dark enough to block light.

Sliced in Bambu Studio for a P1S (0.4 mm nozzle) with matt PLA, 0.2 mm layers, 2 walls and
12% gyroid infill, with the 210 mm arms:

| Parts | Weight |
| --- | --- |
| 8 base ring segments | 288 g |
| 8 light ring segments | 306 g |
| 4 legs, camera arms and face plates | 537 g |
| 4 base plate quarters, pedestal and Pi tray | 252 g |
| 2 power supply housings with covers | 65 g |
| 16 diffusers | 164 g |
| **Total** | **about 1.6 kg** (more with the recommended 4 walls in the legs) |

That is 54 printed pieces.

### Print these first

1. One leg, one camera arm and one face plate, to check the joint, the camera fit and
   the pocket bridge.
2. One `ring-segment-arm`, one `ring-segment` and one ring diffuser, to check the wedge joint, the snap
   fit and how the ring sits on the leg. The tongue should need a firm push by hand. If it is too tight or too
   loose, adjust the XY contour compensation in the slicer.
3. One `base-segment-arm` and one `base-segment`, to check the sliding joint of the base ring.
4. One `grid-quarter` with the leg, to check the pegs.

## Assembly

[assembly.html](assembly.html) shows each of these steps.

1. **Base plate and legs:** work on a table or the floor. Pull a camera cable through each leg, and the board light
   wire through the upper left one. Lay the four quarters together and set the legs on them with the pegs in the
   holes. Turn it over so it stands on its legs. Lay the cables in the slots, and fasten each leg from behind with
   two countersunk screws. Slot the two supply housings in under the lower legs and tie them on.
2. **Base ring:** turn the frame back. Slide the segments together into two halves, then slide the halves together.
   Lower the ring over the legs and fasten it with one screw per leg. Fit the effect strip, starting and ending
   at the bottom, pull its wire through the hole and clip on the diffusers.
3. **Electronics:** tie the components to the base plate. Lay the power supply in its housings. Connect the cables,
   tie them down in the housings and fit the covers.
4. **Light ring:** lay the four `ring-segment-arm` parts face down and drop the other four in between them, in any
   order. Clamp the joints with the eight countersunk screws. Turn the ring over, fit the strip and snap in the
   diffusers. Lower it over the four legs, so its wire drops into the slot in the upper left leg, and connect it.
5. **Hang it on the wall:** lift the finished frame up, hold it level, mark the four holes, drill and screw it on.
   This is easiest with two people.
6. **Bracket:** drill the pedestal to match your bracket and screw both to the wall together, in the middle of the
   base plate.
7. **Board and surround:** hang the board and press the surround on. Do this before the
   cameras: the surround is 680 mm wide and the camera heads leave only about 656 mm between them, so
   it does not go straight in afterwards.
8. **Cameras:** pull the cable through the arm. Screw the camera to the back of the face plate and
   connect it. Slide the plate into the arm and lock it with one screw on each side. Push the arm onto
   the pin of the leg, which lines it up, and tighten its two screws from the outside.

To replace the surround later, take two neighbouring camera arms off first. The board itself
can come off with the arms in place.

## Credit

The arm shape and general layout are inspired by the
[OMMO Dartboard ring](https://makerworld.com/en/models/1124401-ommo-dartboard-ring-for-autodarts).
All geometry here was drawn from scratch.
