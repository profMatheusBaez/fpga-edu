# Tang Primer 20K Dock — Blink

Open blink.gprj in GOWIN FPGA Designer. The design toggles the LED on L14 every 0.5 s using the 27 MHz clock on H11.

Run Synthesize and Place & Route. In Programmer choose USB Debugger A with ftd2xx enabled, scan, then configure SRAM Program with the generated .fs from impl/pnr. SRAM programming is temporary and is cleared on power loss.

Pin reference: https://wiki.sipeed.com/hardware/en/tang/tang-primer-20k/examples/led.html
