module blink (
    input wire clk,
    output reg led
);
    // 27 MHz clock. Toggle every 13,500,000 cycles.
    reg [23:0] counter = 24'd0;
    initial led = 1'b0;

    always @(posedge clk) begin
        if (counter == 24'd13499999) begin
            counter <= 24'd0;
            led <= ~led;
        end else begin
            counter <= counter + 1'b1;
        end
    end
endmodule
