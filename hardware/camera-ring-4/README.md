# 4-camera ring

Four slim arms that flow into one light ring, with a camera in the tip of each arm. The
base hides completely behind a normal dartboard surround, and the effect light shines
out of the gap at the wall.

You build the whole frame on the ground, where the parts line themselves up. It then hangs on **two to four wall screws**,
which also carry the dartboard. You do not need a separate bracket. The electronics are tied straight to the base, and every
screw that joins two printed parts goes into a heat insert.
Every part prints without support.

![Render](renders/hero.png)

**Status:** CAD and slicing only. Nothing has been printed yet. Print the
[test parts](#print-these-first) before the full set.

## How it fits together

![Exploded view](renders/exploded-view.png)

Open [assembly.html](assembly.html) in a browser to turn the model, pull it apart, follow each
cable, and go through the assembly in seven steps. It works offline.

The same exploded view is part of the CAD model. Open `opendarts-camera-ring-4.sc` in SolidCraft and
run the command **Show Exploded View** with the view "Exploded view". Run it again without a view to
put the model back together. The named views "Exploded, angle", "Exploded, side" and "Assembled" set the camera.
The parts are grouped by assembly step, with all screws and heat inserts included.

## Files

- [assembly.html](assembly.html): interactive exploded view with wiring and assembly steps.
- `opendarts-camera-ring-4.sc`: editable SolidCraft design. The parameters `psu_width` and `psu_height`
  fit the terminal cover to your power supply. The 180 and 240 mm arms are hidden in the group "Other arm heights".
- `opendarts-camera-ring-4.step`: all printed parts, without cables and reference parts.
- [camera-position.html](camera-position.html): interactive page that shows what the camera
  sees at each height, with the calculations. Download it and open it in a browser.
- `source/`: the scripts that build the model, export the STL files and check them for overhangs.
- `stl/`: one file per part, in print orientation. The suffix `_x4` is the quantity
  to print.

## You also need

- A steel-tip dartboard, 451 mm diameter and 38 mm thick, with a flat back that takes wood screws.
- A one-piece dartboard surround, up to 683 mm outer diameter. It is drawn as
  680 mm wide and 33 mm thick. It has to pass through the light ring and between the
  legs, so a wider one will not fit.

The surround grips the board as usual and rests on 16 small posts that are part of the base ring. With 6 mm
posts and a 33 mm surround, its front sits 5 mm behind the board face. Change the
`surround_gap` parameter in the design file if your surround is thicker or thinner.

## Main dimensions

| Item | Value |
| --- | --- |
| On the wall | 680 mm, the surround itself, plus four 37 mm wide legs reaching 740 mm |
| Widest point | about 800 mm, corner to corner across the camera arms |
| Base ring | 679 mm outer diameter, 36 mm deep, hidden behind the surround |
| Dartboard | back face 37 mm from the wall, front face 75 mm |
| Light ring | 684 mm inner, 724 mm outer, front face 167 mm from the wall |
| Lens position | 350 mm from the centre of the board |
| Camera tilt | 34, 37 and 40 degrees on the 180, 210 and 240 mm arms |
| Light ring depth | 21 mm, with a 17.6 mm diffuser |
| Board light strip | 2.21 m, up to 10 mm wide |
| Effect strip | 2.08 m, up to 10 mm wide |
| Largest parts | centre plate, 248 mm square, and corner plate, 249 mm square and 186 mm high. Every part fits a Bambu Lab P1S |

Measure the throw line from the board face, not from the wall.

## Camera height

Swap the whole camera arm to change the height. One M3 screw on the outside holds each
arm. The arm sits on a pin that comes up through the light ring, and clamps the ring in place.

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

The camera sits in a cap that closes the head of the arm. Two screws from behind go through the arm and the mounting holes of
the camera into heat inserts in the cap, so they hold the camera and the cap at once.

![Camera head](renders/camera-head.png)

### Light ring joints

The camera arms come up through the ring. Each leg ends in a pin that goes through a socket in the ring and into the camera arm.
The arm's screw is angled, so it pulls the arm down and clamps the ring between the arm and the leg.

![Camera arm lifted off the pin that comes up through the ring](renders/ring-leg.png)

There are only two kinds of segments. The four B segments go around the legs. The four A segments between them have a wedge-shaped tongue
at both ends, which drops into a pocket from behind. One screw from behind clamps each joint into a heat insert. From the front you only
see a thin line.

![Light ring joint from behind, pulled apart](renders/ring-joint.png)

![The same joint from the front](renders/ring-front.png)

The joints sit halfway between a camera arm and the middle of the gap, where the ring bends least when it is pushed.

### Base

The base is nine tiles that lock each other in place. There are only three different ones:

| Tile | Quantity | What it does |
| --- | --- | --- |
| Centre plate | 1 | Carries everything. The only part that is screwed to the wall |
| Side plate | 4, identical | Mounting plate for electronics and a piece of the base ring in one |
| Corner plate | 4, identical | Leg for the camera arm, cable channel and a piece of the base ring in one |

Push the side plates onto the centre plate, then slide the corner plates in along the diagonal. Each corner plate runs 48 mm deep on a rail
inside the centre plate and locks the side plates beside it. One screw keeps it there. The side plates need no
screws at all.

![Base with one corner plate and one side plate pulled out](renders/base.png)

### Dartboard mount

A round mount is screwed to the back of the dartboard. It drops into a cradle in the middle of the centre plate.

- The edge is sloped, so the weight of the board pulls it against four pads around the cradle. The board cannot come
  straight off the wall. To remove it, lift it about 35 mm.
- You can turn the board to spread the wear: lift it, turn it and lower it again.
- The wall screws sit 80 mm from the middle, close behind the board.

![Dartboard mount above its cradle](renders/board-mount.png)

![Side view](renders/side.png)

## LED strips

There are two strips, each in its own channel behind clip-on diffusers. In this picture
some diffusers are removed, and the LEDs are only drawn for illustration.

![LED strips](renders/led-strips.png)

- **Board light (white):** goes all the way round the inside of the light ring, in front
  of the surround, and shines inwards on the board. Its wire goes through a hole in the
  ring, into the top of the upper left leg. Use a 24 V tunable white COB strip, 10 mm wide, with three
  wires so warm and cold can be lit together. The diffuser sits 3 to 6 mm in front of it.
- **Effects (colour):** goes all the way round the base ring, behind the edge of the
  surround, and shines outwards through the gap at the wall. It passes inside the four
  legs without a break. Its wire goes in through a small hole at the bottom outlet and round to
  the LED controller.

## Camera

Made for the HBVCAM IMX179 8MP camera with the 100 degree lens. See
[CAMERA.md](../../docs/CAMERA.md) for its specifications. Remove the outer rim first, so
the board is 32 x 32 mm with holes 28 mm apart. The lens is assumed to reach 17 mm in
front of the board, so measure yours before printing. The cable runs inside the arm and the leg.

## Electronics

The electronics sit behind the dartboard and surround, tied straight to the side plates. There are no separate panels or trays.

Everything is held with cable ties, so you can use another power supply, controller, converter or computer without new
brackets:

- There is room for a tie up to 5 mm wide under the middle of every bar. Use two ties for each component.
- Thread the ties before you hang the frame. It is much easier while you can reach both sides.
- Tie down each cable close to where it is connected, so it cannot be pulled out.

![Electronics](renders/electronics-bay.png)

There is 37 mm between the wall and the board. **Components can be up to 32 mm thick.**

| Position | Component | Size used for the fit check |
| --- | --- | --- |
| Left | QuinLED An-Penta-Plus in its aluminium case, held by two long cable ties | 132 x 120 x 29 mm, plus 30 mm at each end for plugs |
| Top | Raspberry Pi 5 with cooler, held by two thin cable ties through its mounting holes | 85 x 56 x 18 mm |
| Right, upper | Buck converter for the effect strip, if the strip needs another voltage | drawn as 64 x 57 x 22 mm; other sizes fit too |
| Right, lower | 5 V buck converter for the Pi | drawn as 64 x 57 x 22 mm; other sizes fit too |
| Bottom | Any 24 V power supply, held by two long cable ties | drawn as 215 x 115 x 30 mm |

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
- Each camera needs 0.5 to 1.2 m of cable from the camera to the Pi. The lower right one is longest.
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

- **Raspberry Pi 5 with four cameras** is what the space at the top is made for. Give each camera its
  own USB port and do not use a hub. Start with 1080p at 10 to 15 frames per second.
- **The 5 V converter must deliver 5 A.** The Pi limits its USB ports to 600 mA in total
  unless it detects a 5 A USB-C supply, and four cameras can draw about 800 mA. With a
  converter it will not detect one, so set `usb_max_current_enable=1` in `config.txt`. Do this
  only if the converter and its wiring can really deliver 5 A.
- **ASUS NUC** also runs four cameras, and is the better choice for five. It is about 36 mm
  tall, so it still does not fit behind the board. Place it outside and bring the four USB cables
  through the bottom outlet (18 mm wide, 11 mm high).
- **Raspberry Pi 4** is not recommended, because all its USB ports share one connection.

This comes from data sheets and other people's reports. It has not been tested with these
cameras.

### Power supply

![Power supply and converters](renders/power-supply.png)

Use any 24 V supply **up to 215 x 115 x 32 mm**. Two cable ties hold it on the lower side plate, and nothing in the design depends on
the model. The picture shows a box the size of a common 200 W supply in a metal case.

| Type | What to do |
| --- | --- |
| Closed 24 V adapter with its own plug and cable | Easiest and safest. Tie it to the side plate if it is thin enough, or leave it outside and bring the 24 V cable in through the bottom outlet |
| Metal-case supply with screw terminals | Print the terminal cover. Set `psu_width` and `psu_height` in the design file to the size of your supply |

> **Mains voltage.** Supplies with screw terminals have bare mains contacts. Let someone qualified connect them, and
> follow your local rules. Always connect the earth wire, use a fused plug, and never switch it on
> without the terminal cover. Unplug it before you take the board down.

- The terminal cover slides over the end of the supply and is held by one of the two cable ties. It has openings at the
  sides for the cables. Check that nothing metal can be touched when it is on. Print it in a flame-retardant material, not PLA.
- Tie the mains cable and the 24 V cables to the side plate next to the cover.
- Pick a supply without a fan and leave room in its rating: about 120 W in continuous use is a good limit for a 200 W model. The space behind the
  board has little air flow. Check the temperature after an hour with all the lights on. If it gets hot, place the supply
  outside the ring.

### Buck converters

Fasten each converter anywhere on the base with two cable ties. A 24 V to 5 V model rated for 10 A, such as the
[ATO WG-1224S0510](https://www.ato.com/Content/doc/dc-dc-converter-12v-24v-to-5v/ATOWG-1224S0510.pdf)
(64 x 57 x 22 mm), fits. We have not tested it with a Raspberry Pi 5.

### Cooling

The base ring has more than 90 small air slots close to the wall. Check the temperature of the
power supply, Pi, controller and converters in use.

## Hardware

| Part | Quantity | Used for |
| --- | --- | --- |
| M3 heat-set insert, 5.7 mm long (4 mm hole) | 16 | 4 corner plates, 8 light ring, 4 camera arms |
| M2 heat-set insert, 4 mm long (3.2 mm hole) | 8 | two in each camera cap |
| M3 x 16 countersunk | 12 | 4 corner plates and 8 light ring joints |
| M3 x 10, head up to 6 mm wide | 4 | camera arms |
| M2 x 16 countersunk | 8 | cameras and caps, from behind the heads |
| 4 x 25 mm countersunk wood screw | 3 | dartboard mount to the back of the board |
| 5 x 60 mm pan head wall screw, with a plug that suits your wall | 2 to 4 | centre plate to the wall |
| Cable tie, 3.6 mm wide, 200 mm long | 8 | 4 converters, 4 spare for cables |
| Cable tie, up to 4.8 mm wide, 370 mm long | 4 | 2 LED controller, 2 power supply |
| Cable tie, 2.5 mm wide, 100 mm long | 2 | Raspberry Pi, through its mounting holes |

**24 screws hold the printed parts together, and each has its own heat insert.**
The only screws without an insert are the ones in the wall and the three in the wooden back of the dartboard.

### Two or four wall screws

The centre plate has four holes, 113 mm apart.

- **Solid wall or wooden stud:** the upper two are enough.
- **Plasterboard:** use all four, with metal hollow-wall anchors.

| Load | Pull on the most loaded wall screw |
| --- | --- |
| 50 N (about 5 kg) on the tip of a camera arm | about 210 N |
| 200 N (about 20 kg) pull on the edge of the scoring area | about 190 N with two screws |

### Strength

Calculated for a push of 50 N (about 5 kg), hanging on two wall screws:

| Push | Movement | Highest stress |
| --- | --- | --- |
| Tip of a camera arm, inwards or outwards | 6 to 11 mm | 10 MPa in the pin at the top of the leg |
| Tip of a camera arm, sideways | 7 mm | 9 MPa in the light ring |
| Tip of a camera arm, away from the wall | 5 to 9 mm | 6 MPa in the light ring |
| Light ring between two arms | 5 to 6 mm | 9 MPa in the light ring |

The corner plates print standing up, so a push on an arm pulls the layers of the leg apart. That is the weakest direction: printed PLA often
breaks at about 20 MPa across the layers, and at 40 MPa or more along them. The 10 MPa for the leg already counts only 4 walls and thin
infill. The other values treat the parts as solid, so the real stress and movement are somewhat higher.
This is a simplified calculation without play in the joints, and has not been tested on a printed part.

The dartboard mount: a 5.5 kg board weighs 54 N. If you pull with 200 N at the edge of the scoring area, the cradle
holds back about 530 N, which is about 1 MPa in the plastic.

## Printing

The STL files are already turned the right way. All parts fit the Bambu Lab P1S one at a time,
clear of the corner that the printer blocks at the front left.

- **No part needs support**, so leave it switched off. We checked every file layer by layer: nothing starts in the
  air, and the few flat roofs are short bridges between two sides. The longest is 18 mm, in the
  camera arms. Automatic support would fill these, but does not help.
- The camera arms lie on their side, so the layers follow the length of the part. The corner plates stand up, because the leg is part of them.
- Print the centre plate and the corner plates with **4 walls and 15% infill**. They carry the load.
- Fit the heat inserts before you assemble anything.
- Diffusers: translucent white or natural PETG. Everything else: matt PLA or PETG,
  dark enough to block light.

Sliced in Bambu Studio for a P1S (0.4 mm nozzle) with matt PLA, 0.2 mm layers and gyroid infill: 4 walls and 15%
for the centre and corner plates, 2 walls and 12% for the rest, with the 210 mm arms:

| Parts | Weight |
| --- | --- |
| Centre plate | 335 g |
| 4 corner plates | 975 g |
| 4 side plates | 412 g |
| 8 light ring segments | 315 g |
| 4 camera arms and caps | 199 g |
| Dartboard mount and terminal cover | 38 g |
| 16 diffusers | 158 g |
| **Total** | **about 2.4 kg** |

That is 43 printed pieces. The centre plate takes about 8 hours and each corner plate about 5.6 hours.

### Print these first

1. One `corner-plate`, one camera arm and one camera cap, to check the arm joint, the heat inserts and the camera fit.
2. One `ring-segment-a`, one `ring-segment-b` and one ring diffuser, to check the wedge joint, the snap
   fit and how the ring sits on the leg. The tongue should need a firm push by hand. If it is too tight or too
   loose, adjust the XY contour compensation in the slicer.
3. The `centre-plate` and one `side-plate`, to check the rail, the groove and the lock.
4. The `board-mount`, screwed to your board, to check the cradle.

## Assembly

[assembly.html](assembly.html) shows each of these steps.

1. **Base:** press in all heat inserts. Work on a table or the floor. Pull a camera cable through each leg, with the small
   camera plug first. Push the four side plates onto the centre plate. Slide the
   four corner plates in along the diagonals and fasten each with one countersunk screw from the front. Fit the effect strip, starting and ending at the bottom, pull its wire
   through the hole and clip on the diffusers.
2. **Electronics:** tie the components to the side plates and connect the cables. Slide the terminal cover over the end of the
   power supply before you tighten its cable tie.
3. **Light ring:** lay the four `ring-segment-b` parts face down and drop the four `ring-segment-a` parts in between them, in any
   order. Clamp the joints with the eight countersunk screws. Turn the ring over, fit the strip and snap in the diffusers. Lower the ring over
   the pins of the four legs. Feed the wire of the strip down the upper left leg and connect it.
4. **Hang it on the wall:** lift the finished frame up, hold it level, mark the upper two holes (or all four), drill and screw it on.
   This is easiest with two people.
5. **Dartboard:** find the middle of the back of the board and screw the mount to it with three wood screws. The narrow side goes against the board. The
   screws reach about 17 mm into it. Hold the board about 35 mm too high, flat against the pads, and lower it into the cradle.
6. **Surround:** press it on around the board. Do this before the
   cameras: the surround is 680 mm wide and the camera heads leave only about 656 mm between them, so
   it does not go straight in afterwards.
7. **Cameras:** pull the cable through the arm and connect the camera. Lay the camera in the cap, close the head of the arm with it, and
   fasten both with two screws from behind. Push the arm onto the pin that comes up through the ring and tighten its screw. The arm now also clamps the light ring.

To replace the surround later, take two neighbouring camera arms off first. The board itself
can come off with the arms in place.

## Credit

The arm shape and general layout are inspired by the
[OMMO Dartboard ring](https://makerworld.com/en/models/1124401-ommo-dartboard-ring-for-autodarts).
All geometry here was drawn from scratch.
