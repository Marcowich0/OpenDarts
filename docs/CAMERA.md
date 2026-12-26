# Camera

The camera chosen for OpenDarts: **HBVCAM 8MP, Sony IMX179, 100 degree lens**.

- Board label in the seller's picture: `HBVCAM-8M1822 V33`
- Sold on AliExpress as "HBVCAM 8MP 100 Degree Camera Module IMX179 for Autodarts
  Scoring System 30fps with 2m Cable", in the variant "38MM 3pcs 2M Cable"
- One set has 3 cameras. The four-camera ring needs 4.
- Recorded 2026-12-25

## Specifications

| Item | Value | How sure |
| --- | --- | --- |
| Sensor | Sony IMX179, 1/3.2", rolling shutter | Published |
| Largest picture | 3264 x 2448, 4:3 | Published |
| Pixel size | 1.4 um | Published |
| Sensor area used | 4.57 x 3.43 mm | Calculated |
| Video modes, MJPEG | 1920 x 1080, 1600 x 1200 and 1280 x 720 at 30 fps; 2592 x 1944 at 20 fps; 3264 x 2448 at 15 fps | Published for the V22 autofocus version of this board |
| Connection | USB 2.0, 5 V, up to 1 W | Published for the V22 |
| Visible width at 300 mm | roughly 500 mm, left to right | **Measured** 2026-12-25, video mode not noted |
| Lens angle | sold as 100 degrees, about 92 degrees corner to corner | Calculated from the measurement |
| Focal length | about 2.7 mm | Calculated from the measurement |
| Field of view, 4:3 | about 80 x 64 degrees | Calculated from the measurement |
| Field of view, 16:9 | about 80 x 50 degrees if the whole sensor width is used | Calculated, **not confirmed** |
| Board | 38 x 38 mm with a snap-off rim, about 32 x 32 mm without it | Seller, and measured in the picture |
| Mounting holes | 28 mm apart | Measured in the picture |
| Height with lens | not found | Measure it |

## Still to check

1. **Field of view in 1920 x 1080.** The first ruler test gave roughly 500 mm at 300 mm, so
   the board fits. The video mode was not noted. Repeat the test in 1920 x 1080: about 500 mm
   is fine, about 295 mm means that mode uses only the centre of the sensor and the board
   does not fit. See [camera-position.html](../hardware/camera-ring-4/camera-position.html).
2. **Total height** from the back of the board to the front of the lens. The camera arms
   assume 17 mm from the front of the board to the front of the lens.
3. **The rim.** The camera arms fit the 32 mm board. Removing the rim can damage the
   board and may affect the warranty, so do it carefully.
4. **Reserved USB bandwidth.** Run `lsusb -v` with one camera connected. A camera that
   reserves most of a USB 2.0 port cannot share it, so plan one port per camera.

## Computer

Plan for a Raspberry Pi 5 with four cameras, one per USB port, or an ASUS NUC for more
margin or a fifth camera. The reasons are in
[camera-position.html](../hardware/camera-ring-4/camera-position.html).

## Sources

- [Commonlands: IMX179](https://commonlands.com/pages/image-sensors/imx179)
- [HBVCAM: 8M1822 V22](https://www.hbvcamera.com/8megapixel-usb-cameras/hbvcam-8mp-high-definition-usb-camera-module.html)
- [Softech Supply: 8M1822](https://softechsupply.com/shop/item/hbvcam-8m1822-8mp-usb-camera)
- [Robbel3D: camera comparison](https://robbel3d.com/blogs/informationen-blogs/welche-autodarts-kamera-ist-die-beste-ov9732-ov2710-imx179-im-vergleich)
